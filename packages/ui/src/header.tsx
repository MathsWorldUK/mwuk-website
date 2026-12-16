import Link from 'next/link';
import Image from 'next/image';

import DonateIcon from './icons/donate.svg';
import EventsIcon from './icons/events.svg';
import TicketsIcon from './icons/tickets.svg';
import VisitIcon from './icons/visit.svg';
import ExhibitsIcon from './icons/exhibits.svg';
import GalleryIcon from './icons/gallery.svg';
import AboutIcon from './icons/about.svg';
import NewsIcon from './icons/news.svg';

const ICONS = {
  visit: VisitIcon,
  events: EventsIcon,
  tickets: TicketsIcon,
  exhibits: ExhibitsIcon,
  donate: DonateIcon,
  gallery: GalleryIcon,
  about: AboutIcon,
  news: NewsIcon,
};

interface HeaderProps {
  logo: string;
  logoAlt: string;
  links: readonly {url: string; title: string; icon: keyof typeof ICONS; special?: boolean}[];
}

export function Header(props: HeaderProps) {
  return (
    <header className="mx-auto flex max-w-page items-center justify-between p-5 max-md:block">
      <Link className="block w-85 max-md:mx-auto max-md:mb-5 max-md:w-70" href="/">
        <Image
          src={props.logo}
          width={340}
          height={100}
          alt={props.logoAlt}
          className="block max-md:h-auto max-md:w-70"
        />
      </Link>
      <nav className="flex gap-2.5 font-bold text-nav max-md:justify-center">
        {props.links.map((link, i) => {
          const Icon = ICONS[link.icon];
          return (
            <Link
              href={link.url}
              key={i}
              target={link.special ? '_blank' : undefined}
              className={`w-16 rounded-md py-2.5 text-center text-xs transition hover:bg-nav hover:text-white focus:bg-nav focus:text-white ${
                link.special
                  ? 'bg-linear-60/srgb from-nav from-0% to-p3 to-200% text-white'
                  : 'bg-white/40'
              }`}>
              <Icon className="mx-auto block size-6.5 fill-current" />
              {link.title}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
