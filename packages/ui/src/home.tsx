import Image from 'next/image';

export function HomePage({children}: {children: React.ReactNode}) {
  return (
    <div className="[&_:is(h1,h2)]:text-center [&_h1]:my-8 [&_h1]:text-[2.8rem] [&_h1]:leading-[0.9] [&_h1_span]:text-[1.8rem]">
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
        className="relative block after:absolute after:top-0 after:block after:size-full after:rounded-[20px] after:border-2 after:box-border after:border-[rgba(0,0,0,0.15)] after:content-['_']">
        <Image src={'/images/map.png'} className={'tile'} width={340} height={220} alt={'Map'} />
      </a>
      <p className="mt-1.5 text-center text-[1rem] text-[rgba(0,0,0,0.60)]">{address}</p>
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

const QUOTE =
  'w-[250px] rounded-lg px-1 py-2 text-center text-[1.2rem] transition-[background] duration-200 [&_:is(span,img)]:mx-auto [&_:is(span,img)]:mt-1 [&_:is(span,img)]:mb-0 [&_:is(span,img)]:block [&_:is(span,img)]:text-[1rem] [&_:is(span,img)]:text-[#aaa] [&_:is(span,img)]:italic';

export function Testimonials({items}: {items: Testimonial[]}) {
  return (
    <div className={'row'}>
      {items.map((t) => {
        const body = (
          <>
            “{t.quote}”
            {t.logo ? (
              <Image src={t.logo} alt={t.source} width={80} height={32} />
            ) : (
              <span>{t.source}</span>
            )}
          </>
        );
        return t.url ? (
          <a
            key={t.quote}
            href={t.url}
            target={'_blank'}
            rel={'noreferrer'}
            className={QUOTE + ' hover:bg-p1/40'}>
            {body}
          </a>
        ) : (
          <div key={t.quote} className={QUOTE}>
            {body}
          </div>
        );
      })}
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

const AWARD =
  'w-[250px] rounded-xl bg-white px-3 py-4 text-center text-inherit no-underline shadow-[0_2px_8px_rgba(0,0,0,0.1)] [&_h3]:mb-1 [&_h3]:text-[1.2rem] [&_img]:mx-auto [&_img]:mt-0 [&_img]:mb-2 [&_img]:block [&_p]:m-0 [&_p]:text-[1rem] [&_p]:text-[rgba(0,0,0,0.70)]';

export function Awards({items}: {items: Award[]}) {
  return (
    <div className="my-5 flex flex-wrap justify-center gap-5">
      {items.map((a) => {
        const body = (
          <>
            {a.logo ? <Image src={a.logo} alt={''} width={120} height={120} /> : null}
            <h3>{a.title}</h3>
            <p>{a.description}</p>
          </>
        );
        return a.url ? (
          <a key={a.title} href={a.url} target={'_blank'} rel={'noreferrer'} className={AWARD}>
            {body}
          </a>
        ) : (
          <div key={a.title} className={AWARD}>
            {body}
          </div>
        );
      })}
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
