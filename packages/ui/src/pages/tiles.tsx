import Image from 'next/image';
import Link from 'next/link';
import BackIcon from '../icons/back.svg';

const PLACEHOLDER = 'bg-[#aaa] bg-linear-to-br/srgb from-[#445] to-[#001]';

/** A link to an event or exhibit, with an image and a title. */
export function Card(props: {href: string; image?: string; title: string; meta?: string}) {
  return (
    <Link
      href={props.href}
      className="w-60 rounded-lg bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg">
      <div
        className={`h-45 rounded-t-lg bg-cover bg-center ${PLACEHOLDER}`}
        style={{backgroundImage: props.image ? `url(${props.image})` : undefined}}
      />
      <div className="px-4 py-2.5">
        <h2 className="m-0 text-xl text-neutral-700">{props.title}</h2>
        {props.meta && <p className="mt-1 mb-0 text-sm text-neutral-500">{props.meta}</p>}
      </div>
    </Link>
  );
}

interface DetailPageProps {
  back: {href: string; label: string};
  title: string;
  image?: {url: string; alt?: string};
  children: React.ReactNode;
}

/** Layout for a single event or exhibit: a sticky thumbnail next to the content. */
export function DetailPage({back, title, image, children}: DetailPageProps) {
  return (
    <div>
      <Link
        href={back.href}
        className="mx-auto mt-8 -mb-11 block w-fit rounded-full px-3 py-0.5 text-xl opacity-60 transition hover:bg-black/15 hover:opacity-100 focus:bg-black/15 focus:opacity-100">
        <BackIcon className="mr-1 -mb-1 inline" /> {back.label}
      </Link>
      <h1>{title}</h1>
      <div className={'row'}>
        <div className="w-60 max-w-full">
          <Image
            className={`sticky top-5 rounded-xl ${PLACEHOLDER}`}
            src={image?.url || ''}
            alt={image?.alt || title}
            width="240"
            height="240"
            priority
          />
        </div>
        <div className={'grow'}>{children}</div>
      </div>
    </div>
  );
}
