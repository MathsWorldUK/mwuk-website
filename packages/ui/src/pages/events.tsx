import {formatDate} from '@repo/data/utilities';
import {getEvents} from '@repo/data/datocms';
import {Card} from './tiles';
import {SITES, Site} from '../sites';

export async function EventsPage({site}: {site: Site}) {
  const limit = Date.now() - 1000 * 60 * 60 * 24;
  const events = (await getEvents())
    .filter((event) => {
      const date = new Date(event.endDate || event.date);
      return +date >= limit;
    })
    .sort((a, b) => +new Date(a.date) - +new Date(b.date));

  return (
    <div>
      <title>{`${SITES[site].name} – Upcoming Events`}</title>
      <h1>Upcoming Events</h1>

      {events.length === 0 ? (
        <p>No upcoming events at the moment. Check back soon!</p>
      ) : (
        <div className={'row'}>
          {events.map((event) => (
            <Card
              key={event.slug}
              href={`/events/${event.slug}`}
              image={event.image?.url}
              title={event.title}
              meta={formatDate(event)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
