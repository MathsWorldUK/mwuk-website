import Link from 'next/link';
import {formatDate} from '@repo/data/utilities';
import {getEvents} from '@repo/data/datocms';
import {CARD, CARD_CONTENT, CARD_IMAGE, CARD_META} from './tiles';
import {SITES, Site} from '../sites';

export async function EventsPage({site}: {site: Site}) {
  const limit = Date.now() - 1000 * 60 * 60 * 24;
  const events = (await getEvents())
    .filter((event) => {
      const date = new Date(event.endDate || event.date);
      return +date >= limit;
    })
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));

  return (
    <div>
      <title>{`${SITES[site].name} – Upcoming Events`}</title>
      <h1>Upcoming Events</h1>

      {events.length === 0 ? (
        <p>No upcoming events at the moment. Check back soon!</p>
      ) : (
        <div className={'row'}>
          {events.map((event) => (
            <Link key={event.slug} href={`/events/${event.slug}`} className={CARD}>
              <div
                className={CARD_IMAGE}
                style={{backgroundImage: event.image ? `url(${event.image.url})` : ''}}></div>
              <div className={CARD_CONTENT}>
                <h2>{event.title}</h2>
                <p className={CARD_META}>{formatDate(event)}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
