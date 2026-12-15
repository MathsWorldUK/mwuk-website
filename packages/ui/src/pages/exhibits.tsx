import {getExhibits} from '@repo/data/datocms';
import {Card} from './tiles';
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
          <Card
            key={exhibit.slug}
            href={`/exhibits/${exhibit.slug}`}
            image={exhibit.images[0]?.url}
            title={exhibit.title}
          />
        ))}
      </div>
    </div>
  );
}
