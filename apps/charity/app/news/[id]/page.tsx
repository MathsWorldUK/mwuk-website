import {getNews, getAllNews} from '@repo/data/datocms';

interface NewsPageProps {
  params: Promise<{id: string}>;
}

export const revalidate = 300; // 5 minutes

export async function generateStaticParams() {
  try {
    return (await getAllNews()).map((news) => ({id: news.slug}));
  } catch (error) {
    console.error('Error fetching news for static params:', error);
    return [];
  }
}

export default async function NewsPost({params}: NewsPageProps) {
  const {id} = await params;
  const news = await getNews(id);

  if (!news) {
    return (
      <div>
        <h2>News post not found</h2>
        <p>The news post you're looking for doesn't exist.</p>
      </div>
    );
  }

  const formattedDate = new Date(news.datePublished).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article>
      <header className="mb-8 border-b border-neutral-200 pb-6">
        <h2 className="mt-0 mb-4 text-3xl max-md:text-2xl">{news.title}</h2>
        <div className="flex gap-4 text-base text-neutral-500 max-md:flex-col max-md:gap-2">
          <span className="font-medium">By {news.author}</span>
          <span className="before:mr-4 before:content-['•'] max-md:before:hidden">
            {formattedDate}
          </span>
        </div>
      </header>
      <div className="news-body" dangerouslySetInnerHTML={{__html: news.body}} />
    </article>
  );
}
