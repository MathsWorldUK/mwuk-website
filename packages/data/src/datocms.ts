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
import ky from 'ky';
import {structuredTextToHtml} from './utilities';

const DATOCMS_ENDPOINT = 'https://graphql.datocms.com/';

/** How long successful responses stay fresh in the Next.js data cache. */
const CACHE_REVALIDATE_SECONDS = 300;

const dato = ky.create({
  // Per-attempt timeout.
  timeout: 10_000,
  retry: {
    limit: 3,
    methods: ['post'],
    retryOnTimeout: true,
    // Honours Retry-After / X-RateLimit-Reset on 429 and 503.
    maxRetryAfter: 10_000,
    backoffLimit: 5_000,
    jitter: true,
  },
  hooks: {
    beforeRetry: [
      ({request, retryCount, error}) => {
        console.warn(`DatoCMS retry ${retryCount} for ${request.url}: ${String(error)}`);
      },
    ],
  },
});

/**
 * Last successful response per query, kept for the lifetime of the server
 * process, used if DatoCMS is slow or failing. Successful responses are also
 * stored in the Next.js data cache, which is shared between server instances
 * and keeps the old entry when a background refresh fails.
 */
const lastGoodResponses = new Map<string, unknown>();

/**
 * Runs a GraphQL query against DatoCMS with a timeout and retries. Never
 * throws: if every attempt fails it returns the last good response for this
 * query, or `fallback` if there is none, so pages render the best data we
 * have instead of an error.
 */
async function datoRequest<T>(
  name: string,
  fallback: T,
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  const token = process.env.DATOCMS_API_TOKEN;
  if (!token) {
    console.warn(`DATOCMS_API_TOKEN is not set, cannot load ${name} from DatoCMS.`);
    return fallback;
  }

  const cacheKey = JSON.stringify([query, variables ?? null]);

  try {
    const json = await dato
      .post(DATOCMS_ENDPOINT, {
        headers: {Authorization: `Bearer ${token}`},
        json: {query, variables},
        // Passed through to Next.js's fetch. Only 200 responses are cached.
        next: {revalidate: CACHE_REVALIDATE_SECONDS, tags: ['datocms']},
      } as Parameters<typeof dato.post>[1])
      .json<{data?: T; errors?: {message: string}[]}>();

    if (json.errors?.length) {
      throw new Error(json.errors.map((e) => e.message).join('; '));
    }
    if (!json.data) throw new Error('Response contained no data');

    lastGoodResponses.set(cacheKey, json.data);
    return json.data;
  } catch (error) {
    if (lastGoodResponses.has(cacheKey)) {
      console.error(`DatoCMS ${name} failed, serving last good response: ${String(error)}`);
      return lastGoodResponses.get(cacheKey) as T;
    }
    console.error(`DatoCMS ${name} failed with no cached response: ${String(error)}`);
    return fallback;
  }
}

function sortBySurname(people: DatoTrustee[]) {
  const surname = (p: DatoTrustee) => p.name.split(' ')[1] ?? p.name;
  return [...people].sort((a, b) => surname(a).localeCompare(surname(b)));
}

export async function getEvents(): Promise<DatoEvent[]> {
  const data = await datoRequest('events', {allEvents: [] as DatoEvent[]}, GET_ALL_EVENTS);
  return data.allEvents;
}

export async function getEvent(slug: string): Promise<DatoEvent | undefined> {
  const data = await datoRequest<{event: DatoEvent | null}>(
    `event ${slug}`,
    {event: null},
    GET_EVENT_BY_ID,
    {slug}
  );
  return data.event ?? undefined;
}

export async function getExhibits(): Promise<DatoExhibit[]> {
  const data = await datoRequest('exhibits', {allExhibits: [] as DatoExhibit[]}, GET_ALL_EXHIBITS);
  return data.allExhibits;
}

export async function getExhibit(slug: string): Promise<DatoExhibit | undefined> {
  const data = await datoRequest<{exhibit: DatoExhibit | null}>(
    `exhibit ${slug}`,
    {exhibit: null},
    GET_EXHIBIT_BY_ID,
    {slug}
  );
  return data.exhibit ?? undefined;
}

export async function getVisit(site: Site): Promise<DatoVisit | undefined> {
  if (site === 'leeds') {
    const data = await datoRequest<{leedsVisit: DatoVisit | null}>(
      'leeds visit',
      {leedsVisit: null},
      GET_LEEDS_VISIT
    );
    return data.leedsVisit ?? undefined;
  }
  const data = await datoRequest<{visit: DatoVisit | null}>(
    'london visit',
    {visit: null},
    GET_VISIT_LONDON
  );
  return data.visit ?? undefined;
}

export async function getTrustees(): Promise<DatoTrustee[]> {
  const data = await datoRequest('trustees', {allTrustees: [] as DatoTrustee[]}, GET_ALL_TRUSTEES);
  return sortBySurname(data.allTrustees);
}

export async function getStaff(): Promise<DatoTrustee[]> {
  const data = await datoRequest('staff', {allStaffs: [] as DatoTrustee[]}, GET_ALL_STAFF);
  return sortBySurname(data.allStaffs);
}

export async function getAllNews(): Promise<DatoNews[]> {
  const data = await datoRequest('news', {allNews: [] as DatoNews[]}, GET_ALL_NEWS);
  return data.allNews;
}

export async function getNews(slug: string): Promise<DatoNews | undefined> {
  const data = await datoRequest<{news: DatoNews | null}>(
    `news ${slug}`,
    {news: null},
    GET_NEWS_BY_SLUG,
    {slug}
  );
  return data.news ?? undefined;
}

export async function getAmbassador(): Promise<DatoAmbassador | undefined> {
  const data = await datoRequest<{ambassador?: {body?: {value?: unknown}} | null}>(
    'ambassador',
    {ambassador: null},
    GET_AMBASSADOR
  );
  if (!data.ambassador) return;
  return {bodyHtml: structuredTextToHtml(data.ambassador.body?.value)};
}
