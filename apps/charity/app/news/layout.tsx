import Image from 'next/image';
import {getAllNews} from '@repo/data/datocms';
import {SidebarLayout, SidebarLink} from '@repo/ui/sidebar';

export default async function NewsLayout({children}: {children: React.ReactNode}) {
  const news = await getAllNews();

  return (
    <div>
      <title>MathsWorld News</title>
      <Image
        src={'/images/banners/puzzles.jpg'}
        className={'hero'}
        alt={''}
        width={820}
        height={200}
      />
      <h1 className={'fill'}>News</h1>

      <SidebarLayout
        nav={news.map((news) => (
          <SidebarLink key={news.slug} href={`/news/${news.slug}`}>
            {news.title}
          </SidebarLink>
        ))}>
        {children}
      </SidebarLayout>
    </div>
  );
}
