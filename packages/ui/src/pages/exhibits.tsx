import Link from 'next/link';
import {getExhibits} from '@repo/data/datocms';
import {CARD, CARD_CONTENT, CARD_IMAGE} from './tiles';
import {SITES, Site} from '../sites';

export async function ExhibitsPage({site}: {site: Site}) {
  const exhibits = (await getExhibits())
    .filter((exhibit) => exhibit[site])
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div>
      <title>{`${SITES[site].name} – Exhibits`}</title>
      <h1>Exhibits</h1>
      <div className={'row'}>
        {exhibits.map((exhibit) => (
          <Link key={exhibit.slug} href={`/exhibits/${exhibit.slug}`} className={CARD}>
            <div
              className={CARD_IMAGE}
              style={{
                backgroundImage: exhibit.images.length ? `url(${exhibit.images[0]?.url})` : '',
              }}></div>
            <div className={CARD_CONTENT}>
              <h2>{exhibit.title}</h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
