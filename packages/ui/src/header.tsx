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
  visit: <VisitIcon />,
  events: <EventsIcon />,
  tickets: <TicketsIcon />,
  exhibits: <ExhibitsIcon />,
  donate: <DonateIcon />,
  gallery: <GalleryIcon />,
  about: <AboutIcon />,
  news: <NewsIcon />,
};

interface HeaderProps {
  logo: string;
  logoAlt: string;
  links: readonly {url: string; title: string; icon: keyof typeof ICONS; special?: boolean}[];
}

export function Header(props: HeaderProps) {
  return (
    <header className="mx-auto flex max-w-[860px] items-center justify-between p-5 max-[750px]:block">
      <Link
        className="block w-[340px] max-[750px]:mx-auto max-[750px]:mb-5 max-[750px]:w-[280px]"
        href="/">
        <Image
          src={props.logo}
          width={340}
          height={100}
          alt={props.logoAlt}
          className="block max-[750px]:h-[82px] max-[750px]:w-[280px]"
        />
      </Link>
      <nav className="flex gap-2.5 font-bold text-nav max-[750px]:justify-center">
        {props.links.map((link, i) => (
          <Link
            href={link.url}
            key={i}
            className={
              'relative w-16 rounded-md py-2.5 text-center text-[13px] leading-[18px] transition-[background,color] duration-200 hover:bg-nav hover:text-white focus:bg-nav focus:text-white [&_svg]:mx-auto [&_svg]:block [&_svg]:size-[26px] [&_svg]:fill-current ' +
              (link.special
                ? 'bg-[linear-gradient(60deg,var(--nav-color)_0,var(--p3)_200%)] text-white'
                : 'bg-[rgba(255,255,255,0.4)]')
            }
            target={link.special ? '_blank' : undefined}>
            {ICONS[link.icon]}
            <span>{link.title}</span>
          </Link>
        ))}
      </nav>
    </header>
  );
}
