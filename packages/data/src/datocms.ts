import 'server-only';

import {
  DatoEvent,
  DatoExhibit,
  DatoVisit,
  DatoTrustee,
  DatoNews,
  DatoAmbassador,
  Site,
} from './interfaces';
import {
  GET_ALL_EVENTS,
  GET_ALL_EXHIBITS,
  GET_EVENT_BY_ID,
  GET_EXHIBIT_BY_ID,
  GET_VISIT_LONDON,
  GET_LEEDS_VISIT,
  GET_ALL_TRUSTEES,
  GET_ALL_STAFF,
  GET_ALL_NEWS,
  GET_NEWS_BY_SLUG,
  GET_AMBASSADOR,
} from './queries';
import {structuredTextToHtml} from './utilities';

const DATOCMS_ENDPOINT = 'https://graphql.datocms.com/';

/** How long a single request may take before it is aborted and retried. */
const REQUEST_TIMEOUT_MS = 10_000;
/** Total attempts per query (1 initial + retries). */
const MAX_ATTEMPTS = 4;
/** Upper bound for any single wait between retries. */
const MAX_RETRY_DELAY_MS = 10_000;
/** How long successful responses stay fresh in the Next.js data cache. */
const CACHE_REVALIDATE_SECONDS = 300;

/**
 * Last successful response per query, kept for the lifetime of the server
 * process. If DatoCMS is slow or failing we serve this instead of nothing.
 */
const lastGoodResponses = new Map<string, unknown>();

class DatoRequestError extends Error {
  readonly retryable: boolean;
  readonly retryAfterMs?: number;

  constructor(message: string, retryable: boolean, retryAfterMs?: number) {
    super(message);
    this.name = 'DatoRequestError';
    this.retryable = retryable;
    this.retryAfterMs = retryAfterMs;
  }
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const isBuildPhase = () => process.env.NEXT_PHASE === 'phase-production-build';

/** Reads DatoCMS's rate-limit headers (seconds) and returns a delay in ms. */
function getRetryAfterMs(response: Response): number | undefined {
  const header = response.headers.get('x-ratelimit-reset') ?? response.headers.get('retry-after');
  const seconds = header ? Number(header) : NaN;
  return Number.isFinite(seconds) && seconds >= 0 ? seconds * 1000 : undefined;
}

async function fetchOnce<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  let response: Response;
  try {
    response = await fetch(DATOCMS_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.DATOCMS_API_TOKEN}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({query, variables}),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      // Share successful responses between requests and server instances.
      // Next.js only stores 200 responses, and keeps serving the previous
      // entry if a background revalidation fails.
      next: {revalidate: CACHE_REVALIDATE_SECONDS, tags: ['datocms']},
    });
  } catch (error) {
    // Network failure or timeout.
    throw new DatoRequestError(`Request failed: ${String(error)}`, true);
  }

  if (!response.ok) {
    const retryable = response.status === 429 || response.status >= 500;
    throw new DatoRequestError(
      `HTTP ${response.status} ${response.statusText}`,
      retryable,
      getRetryAfterMs(response)
    );
  }

  const json = (await response.json()) as {data?: T; errors?: {message: string}[]};
  if (json.errors?.length) {
    throw new DatoRequestError(json.errors.map((e) => e.message).join('; '), false);
  }
  if (!json.data) {
    throw new DatoRequestError('Response contained no data', true);
  }
  return json.data;
}

/**
 * Runs a GraphQL query against DatoCMS with a timeout, retries (honouring
 * rate limits) and a fallback to the last successful response. Throws only if
 * every attempt failed and there is no earlier response to fall back on, so
 * that Next.js does not cache an empty page and keeps serving the old one.
 */
async function datoRequest<T>(
  name: string,
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  if (!process.env.DATOCMS_API_TOKEN) {
    const message = `DATOCMS_API_TOKEN is not set, cannot load ${name} from DatoCMS.`;
    // Let builds without a token (e.g. preview environments) finish with
    // empty content; pages are regenerated at runtime once ISR revalidates.
    if (isBuildPhase()) {
      console.warn(`${message} Building with empty content.`);
      return {} as T;
    }
    throw new Error(message);
  }

  const cacheKey = JSON.stringify([query, variables ?? null]);
  let lastError: unknown;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const data = await fetchOnce<T>(query, variables);
      lastGoodResponses.set(cacheKey, data);
      return data;
    } catch (error) {
      lastError = error;
      const retryable = !(error instanceof DatoRequestError) || error.retryable;
      if (!retryable || attempt === MAX_ATTEMPTS) break;

      const backoff = 500 * 2 ** (attempt - 1) + Math.random() * 250;
      const retryAfter = error instanceof DatoRequestError ? error.retryAfterMs : undefined;
      const delay = Math.min(retryAfter ?? backoff, MAX_RETRY_DELAY_MS);
      console.warn(
        `DatoCMS ${name} attempt ${attempt}/${MAX_ATTEMPTS} failed (${String(error)}), retrying in ${Math.round(delay)}ms`
      );
      await sleep(delay);
    }
  }

  if (lastGoodResponses.has(cacheKey)) {
    console.error(`DatoCMS ${name} failed, serving last good response:`, lastError);
    return lastGoodResponses.get(cacheKey) as T;
  }

  console.error(`DatoCMS ${name} failed with no cached response:`, lastError);
  throw lastError;
}

function sortBySurname(people: DatoTrustee[]) {
  const surname = (p: DatoTrustee) => p.name.split(' ')[1] ?? p.name;
  return [...people].sort((a, b) => surname(a).localeCompare(surname(b)));
}

export async function getEvents(): Promise<DatoEvent[]> {
  const data = await datoRequest<{allEvents: DatoEvent[]}>('events', GET_ALL_EVENTS);
  return data.allEvents ?? [];
}

export async function getEvent(slug: string): Promise<DatoEvent | undefined> {
  const data = await datoRequest<{event: DatoEvent | null}>(`event ${slug}`, GET_EVENT_BY_ID, {
    slug,
  });
  return data.event ?? undefined;
}

export async function getExhibits(): Promise<DatoExhibit[]> {
  const data = await datoRequest<{allExhibits: DatoExhibit[]}>('exhibits', GET_ALL_EXHIBITS);
  return data.allExhibits ?? [];
}

export async function getExhibit(slug: string): Promise<DatoExhibit | undefined> {
  const data = await datoRequest<{exhibit: DatoExhibit | null}>(
    `exhibit ${slug}`,
    GET_EXHIBIT_BY_ID,
    {slug}
  );
  return data.exhibit ?? undefined;
}

export async function getVisit(site: Site): Promise<DatoVisit | undefined> {
  if (site === 'leeds') {
    const data = await datoRequest<{leedsVisit: DatoVisit | null}>('leeds visit', GET_LEEDS_VISIT);
    return data.leedsVisit ?? undefined;
  }
  const data = await datoRequest<{visit: DatoVisit | null}>('london visit', GET_VISIT_LONDON);
  return data.visit ?? undefined;
}

export async function getTrustees(): Promise<DatoTrustee[]> {
  const data = await datoRequest<{allTrustees: DatoTrustee[]}>('trustees', GET_ALL_TRUSTEES);
  return sortBySurname(data.allTrustees ?? []);
}

export async function getStaff(): Promise<DatoTrustee[]> {
  const data = await datoRequest<{allStaffs: DatoTrustee[]}>('staff', GET_ALL_STAFF);
  return sortBySurname(data.allStaffs ?? []);
}

export async function getAllNews(): Promise<DatoNews[]> {
  const data = await datoRequest<{allNews: DatoNews[]}>('news', GET_ALL_NEWS);
  return data.allNews ?? [];
}

export async function getNews(slug: string): Promise<DatoNews | undefined> {
  const data = await datoRequest<{news: DatoNews | null}>(`news ${slug}`, GET_NEWS_BY_SLUG, {
    slug,
  });
  return data.news ?? undefined;
}

export async function getAmbassador(): Promise<DatoAmbassador | undefined> {
  const data = await datoRequest<{ambassador?: {body?: {value?: unknown}} | null}>(
    'ambassador',
    GET_AMBASSADOR
  );
  if (!data.ambassador) return;
  return {bodyHtml: structuredTextToHtml(data.ambassador.body?.value)};
}
