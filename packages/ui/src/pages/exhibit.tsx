import {getExhibit, getExhibits} from '@repo/data/datocms';
import {DetailPage} from './tiles';
import {SITES, Site} from '../sites';
import ExhibitTabs from './exhibit-tabs';

interface ExhibitPageProps {
  site: Site;
  params: Promise<{id: string}>;
}

export async function exhibitStaticParams(site: Site) {
  try {
    return (await getExhibits())
      .filter((exhibit) => exhibit[site])
      .map((exhibit) => ({id: exhibit.slug}));
  } catch (error) {
    console.error('Error fetching exhibits for static params:', error);
    return [];
  }
}

export async function ExhibitPage({site, params}: ExhibitPageProps) {
  const {id} = await params;
  const exhibit = await getExhibit(id);
  if (!exhibit) return <div></div>;

  return (
    <DetailPage
      back={{href: '/exhibits', label: 'All Exhibits'}}
      title={exhibit.title}
      image={exhibit.images[0]}>
      <title>{`${exhibit.title} – ${SITES[site].name}`}</title>
      <ExhibitTabs exhibit={exhibit} />
    </DetailPage>
  );
}
