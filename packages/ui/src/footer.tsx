import Link from 'next/link';
import Image from 'next/image';
import {SITES} from './sites';

const SPONSORS = [
  {id: 'aitt', name: 'Association of Information Technology Trust', link: ''},
  // {id: 'ben-delo', name: 'Ben Delo Foundation', link: ''},
  {id: 'civa', name: 'CIVA', link: ''},
  {id: 'g-research2', name: 'G Research', link: 'https://www.gresearch.com'},
  // {id: 'mathigon', name: 'Mathigon', link: 'https://mathigon.org'},
  {id: 'open', name: 'The Open University', link: 'https://www.open.ac.uk'},
  {id: 'sias', name: 'Staple Inn Actuarial Society', link: 'https://sias.org.uk', wide: true},
  {id: 'qrt', name: 'Qube Research & Technologies', link: 'https://www.qube-rt.com'},
  {id: 'xtx', name: 'XTX Markets', link: 'https://www.xtxmarkets.com'},
];

type FooterProps = {
  showSponsorLogos?: boolean;
  socials?: {title: string; url: string}[];
};

export function Footer({showSponsorLogos = true, socials = SITES.london.socials}: FooterProps) {
  return (
    <footer className="mx-auto mt-20 max-w-page border-t-2 border-current/20 p-5 text-center text-base">
      <p>
        MathsWorldUK is registered in England and Wales as charity #1155010 and company #8370409.
        <br />
        <Link href="/terms" className="inline-block">
          Website Terms and Conditions
        </Link>
      </p>
      {showSponsorLogos && (
        <div className="my-4 flex flex-wrap justify-center gap-5">
          {SPONSORS.map((s) => (
            <a href={s.link} key={s.id} className={s.wide ? 'w-27' : 'w-18'}>
              <Image
                src={`/images/sponsors/${s.id}.png`}
                alt={s.name}
                width={s.wide ? 108 : 72}
                height={72}
                className="block h-auto max-w-full"
              />
            </a>
          ))}
        </div>
      )}
      <p>
        Follow us on{' '}
        {socials.map((s, i) => (
          <span key={s.url}>
            {i > 0 ? ' • ' : ''}
            <a href={s.url} target={'_blank'} className="inline-block">
              {s.title}
            </a>
          </span>
        ))}
      </p>
    </footer>
  );
}
