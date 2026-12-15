import Image from 'next/image';

export function HomePage({children}: {children: React.ReactNode}) {
  return (
    <div className="[&_h1]:my-8 [&_h1]:leading-none [&_h1_span]:text-3xl/none [&_h2]:text-center">
      {children}
    </div>
  );
}

export function LocationMap({href, address}: {href: string; address: string}) {
  return (
    <div>
      <a
        href={href}
        target={'_blank'}
        rel={'noreferrer'}
        className="relative block after:absolute after:inset-0 after:rounded-[20px] after:border-2 after:border-black/15">
        <Image src={'/images/map.png'} className={'tile'} width={340} height={220} alt={'Map'} />
      </a>
      <p className="mt-1.5 text-center text-base text-black/60">{address}</p>
    </div>
  );
}

export interface Testimonial {
  quote: string;
  /** Name of the person or publication. */
  source: string;
  /** Optional logo of the publication, shown instead of the source name. */
  logo?: string;
  url?: string;
}

/** Press quotes and visitor reviews of MathsWorld London. */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'Huge new attraction',
    source: 'The Sun',
    logo: '/images/sun.png',
    url: 'https://www.thesun.co.uk/travel/36922051/uk-attraction-rivals-science-natural-history-museums/',
  },
  {
    quote: 'Wholesome new attraction for number-loving youngsters',
    source: 'Timeout London',
    logo: '/images/timeout.png',
    url: 'https://www.timeout.com/london/kids/mathsworld',
  },
  {
    quote: 'Exciting new discovery centre will challenge, intrigue, and delight',
    source: 'Secret London',
    url: 'https://secretldn.com/mathsworld-immersive-maths-museum-discovery-centre/',
  },
  {quote: 'Amazing new centre. Will definitely return', source: 'Wendy'},
  {
    quote: 'Absolutely wonderful space. [The kids] spent hours immersed in the activities',
    source: 'Nelly',
  },
];

function TestimonialCard({quote, source, logo, url}: Testimonial) {
  const Tag = url ? 'a' : 'div';
  const link = url ? {href: url, target: '_blank', rel: 'noreferrer'} : {};
  return (
    <Tag
      {...link}
      className={`w-60 rounded-lg px-1 py-2 text-center text-xl transition ${url ? 'hover:bg-p1/40' : ''}`}>
      “{quote}”
      {logo ? (
        <Image src={logo} alt={source} width={80} height={32} className="mx-auto mt-1 block" />
      ) : (
        <span className="mt-1 block text-base text-neutral-400 italic">{source}</span>
      )}
    </Tag>
  );
}

export function Testimonials({items}: {items: Testimonial[]}) {
  return (
    <div className={'row'}>
      {items.map((t) => (
        <TestimonialCard key={t.quote} {...t} />
      ))}
    </div>
  );
}

export interface Award {
  title: string;
  description: string;
  /** Optional badge image, e.g. '/images/awards/dowtk.png'. */
  logo?: string;
  url?: string;
}

function AwardCard({title, description, logo, url}: Award) {
  const Tag = url ? 'a' : 'div';
  const link = url ? {href: url, target: '_blank', rel: 'noreferrer'} : {};
  return (
    <Tag {...link} className="w-60 rounded-xl bg-white px-3 py-4 text-center shadow-md">
      {logo && (
        <Image src={logo} alt={''} width={120} height={120} className="mx-auto mb-2 block" />
      )}
      <h3 className="mb-1 text-xl">{title}</h3>
      <p className="m-0 text-base text-black/70">{description}</p>
    </Tag>
  );
}

export function Awards({items}: {items: Award[]}) {
  return (
    <div className="my-5 flex flex-wrap justify-center gap-5">
      {items.map((a) => (
        <AwardCard key={a.title} {...a} />
      ))}
    </div>
  );
}

export function MathsQuote({quote, author}: {quote: string; author: string}) {
  return (
    <>
      <Image
        src={'/images/banners/puzzles.jpg'}
        className={'hero'}
        alt={''}
        width={820}
        height={200}
      />
      <blockquote>
        <p>{quote}</p>
        <p>– {author}</p>
      </blockquote>
    </>
  );
}
