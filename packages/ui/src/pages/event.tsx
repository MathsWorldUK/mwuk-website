import {formatDate, markdown} from '@repo/data/utilities';
import {getEvent, getEvents} from '@repo/data/datocms';
import {DetailPage} from './tiles';
import CalendarIcon from '../icons/events.svg';
import AudienceIcon from '../icons/audience.svg';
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
    <DetailPage
      back={{href: '/events', label: 'All Events'}}
      title={event.title}
      image={event.image}>
      <title>{`${event.title} – ${SITES[site].name}`}</title>
      <div className="mb-4 border-b-2 border-black/20 pb-2 *:mb-2 [&_svg]:mr-1.5 [&_svg]:-mb-1 [&_svg]:inline">
        <div>
          <CalendarIcon />
          <time dateTime={event.date}>{formatDate(event)}</time>
        </div>
        {event.audience && (
          <div>
            <AudienceIcon />
            {event.audience}
          </div>
        )}
      </div>
      <div className={'md'} dangerouslySetInnerHTML={{__html: markdown(event.description)}} />
      {event.tickets && (
        <a
          className="block w-fit rounded-full bg-p1 px-4.5 py-2 font-bold text-white transition hover:bg-[color-mix(in_srgb,var(--p1),black_40%)] focus:bg-[color-mix(in_srgb,var(--p1),black_40%)]"
          href={event.tickets}
          target={'_blank'}>
          <TicketIcon className="mr-1 -mb-1 inline fill-white" /> Get Tickets
        </a>
      )}
    </DetailPage>
  );
}
