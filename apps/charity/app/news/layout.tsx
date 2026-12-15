import Image from 'next/image';
import Link from 'next/link';
import {getAllNews} from '@repo/data/datocms';
import {SECTIONS, SECTIONS_BODY, SECTIONS_LINK} from '@repo/ui/sections-styles';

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

      <div className={SECTIONS}>
        <nav>
          {news.map((news) => (
            <Link key={news.slug} href={`/news/${news.slug}`} className={SECTIONS_LINK}>
              {news.title}
            </Link>
          ))}
        </nav>
        <div className={SECTIONS_BODY}>{children}</div>
      </div>
    </div>
  );
}
