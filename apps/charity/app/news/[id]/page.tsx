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

/** Styles for the rich-text body of a news post, which comes from the CMS. */
const CONTENT = [
  'text-[1.05rem] leading-[1.7] max-[769px]:text-[1rem]',
  '[&_p]:my-6',
  '[&_h3]:mt-8 [&_h3]:mb-4 [&_h3]:text-[1.5rem]',
  '[&_h4]:mt-6 [&_h4]:mb-3 [&_h4]:text-[1.25rem]',
  '[&_:is(ul,ol)]:mx-0 [&_:is(ul,ol)]:my-6 [&_:is(ul,ol)]:pl-8',
  '[&_li]:my-2',
  '[&_blockquote]:mx-0 [&_blockquote]:my-8 [&_blockquote]:border-l-4 [&_blockquote]:border-[#0066cc] [&_blockquote]:px-6 [&_blockquote]:py-4 [&_blockquote]:italic [&_blockquote]:[background:#f5f5f5]',
  '[&_img]:mx-0 [&_img]:my-8 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-[4px]',
  "[&_code]:rounded-[3px] [&_code]:bg-[#f5f5f5] [&_code]:px-[0.4rem] [&_code]:py-[0.2rem] [&_code]:font-['Monaco','Courier_New',monospace] [&_code]:text-[0.9em]",
  '[&_pre]:mx-0 [&_pre]:my-6 [&_pre]:overflow-x-auto [&_pre]:rounded-[4px] [&_pre]:bg-[#f5f5f5] [&_pre]:p-4',
  '[&_pre_code]:p-0 [&_pre_code]:[background:none]',
  '[&_a]:text-[#0066cc] [&_a]:no-underline [&_a:hover]:underline',
  '[&_hr]:mx-0 [&_hr]:my-8 [&_hr]:border-x-0 [&_hr]:border-t [&_hr]:border-b-0 [&_hr]:border-solid [&_hr]:border-[#e0e0e0]',
].join(' ');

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
    <article className="max-w-full">
      <header className="mb-8 border-b border-[#e0e0e0] pb-6 [&_h2]:mt-0 [&_h2]:mb-4 [&_h2]:text-[2rem] [&_h2]:leading-[1.3] max-[769px]:[&_h2]:text-[1.5rem]">
        <h2>{news.title}</h2>
        <div className="flex gap-4 text-[0.95rem] text-[#666] max-[769px]:flex-col max-[769px]:gap-2">
          <span className="font-medium">By {news.author}</span>
          <span className="before:mr-4 before:content-['•'] max-[769px]:before:mr-0 max-[769px]:before:content-['']">
            {formattedDate}
          </span>
        </div>
      </header>
      <div className={CONTENT} dangerouslySetInnerHTML={{__html: news.body}} />
    </article>
  );
}
