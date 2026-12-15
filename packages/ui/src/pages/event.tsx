import Image from 'next/image';
import Link from 'next/link';
import {formatDate, markdown} from '@repo/data/utilities';
import {getEvent, getEvents} from '@repo/data/datocms';
import {BACK_LINK, BUTTON, LEFT_THUMB, PROPERTIES} from './tiles';
import CalendarIcon from '../icons/events.svg';
import AudienceIcon from '../icons/audience.svg';
import BackIcon from '../icons/back.svg';
import TicketIcon from '../icons/tickets.svg';
import {SITES, Site} from '../sites';

interface EventPageProps {
  site: Site;
  params: Promise<{id: string}>;
}

export async function eventStaticParams() {
  try {
    return (await getEvents()).map((event) => ({id: event.slug}));
  } catch (error) {
    console.error('Error fetching events for static params:', error);
    return [];
  }
}

export async function EventPage({site, params}: EventPageProps) {
  const {id} = await params;
  const event = await getEvent(id);
  if (!event) return <div></div>;

  return (
    <div>
      <title>{`${event.title} – ${SITES[site].name}`}</title>
      <Link href="/events" className={BACK_LINK}>
        <BackIcon /> All Events
      </Link>
      <h1>{event.title}</h1>

      <div className={'row'}>
        <div style={{width: '240px'}}>
          <Image
            className={LEFT_THUMB}
            src={event.image?.url || ''}
            alt={event.image?.alt || event.title}
            width="240"
            height="240"
            priority
          />
        </div>
        <div className={'grow'}>
          <div className={PROPERTIES}>
            <div>
              <CalendarIcon />
              <time dateTime={event.date}>{formatDate(event)}</time>
            </div>
            {event.audience ? (
              <div>
                <AudienceIcon />
                {event.audience}
              </div>
            ) : (
              <></>
            )}
          </div>
          <div dangerouslySetInnerHTML={{__html: markdown(event.description)}} />
          {event.tickets ? (
            <a className={BUTTON} href={event.tickets} target={'_blank'}>
              <TicketIcon /> Get Tickets
            </a>
          ) : (
            <></>
          )}
        </div>
      </div>
    </div>
  );
}
