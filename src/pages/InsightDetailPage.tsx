import React from 'react';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {InsightArticle} from '../data/kavenridgeData';
import {ResilientImage} from '../components/ResilientImage';
import {SeoHead} from '../components/SeoHead';

interface InsightDetailPageProps {
  article: InsightArticle;
}

export const InsightDetailPage: React.FC<InsightDetailPageProps> = ({article}) => {
  const {navigate, insights} = useApp();

  const related = insights.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <>
      <SeoHead
        title={article.title}
        description={article.excerpt}
        path={`/insights/${article.slug}`}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          datePublished: article.publishedAt,
          author: {
            '@type': 'Organization',
            name: article.author,
          },
          publisher: {
            '@type': 'Organization',
            name: 'KAVENRIDGE GROUP OF INDUSTRIES',
          },
        }}
      />

      <article className="bg-white dark:bg-[#071321]">
        <header className="bg-[#071321] text-white py-16 lg:py-20 border-b border-[#C4CBD3]/15">
          <div className="max-w-[920px] mx-auto px-5 sm:px-8 space-y-6">
            <a
              href="/insights"
              onClick={(e) => {
                e.preventDefault();
                navigate('/insights');
              }}
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#8995A3] hover:text-white kr-transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Insights</span>
            </a>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#C4CBD3]">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{article.author}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#C4CBD3]">
              {article.excerpt}
            </p>
          </div>
        </header>

        <div className="max-w-[920px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-10">
          <div className="aspect-[16/9] border border-[#DCE2E8] dark:border-[#C4CBD3]/15">
            <ResilientImage
              src={article.image}
              alt={article.imageAlt}
              loading="eager"
              className="w-full h-full"
              label={article.category}
            />
          </div>

          <div className="space-y-6 text-base sm:text-[17px] leading-[1.75] text-[#1C2632] dark:text-[#C4CBD3]">
            {article.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-8 border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#525F6E] dark:text-[#8995A3]">
              Published by {article.author}
            </p>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B2B] dark:text-white hover:opacity-75"
            >
              <span>Discuss this technical topic</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-16 bg-[#F4F6F8] dark:bg-[#0B1B2B] border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15">
          <div className="max-w-[920px] mx-auto px-5 sm:px-8 space-y-6">
            <h2 className="font-display text-xl font-semibold text-[#0B1B2B] dark:text-white">
              Further Technical Briefings
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((item) => (
                <a
                  key={item.slug}
                  href={`/insights/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/insights/${item.slug}`);
                  }}
                  className="p-6 bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 hover:border-[#0B1B2B]/40 dark:hover:border-[#C4CBD3]/40 kr-transition space-y-2"
                >
                  <p className="text-xs text-[#525F6E] dark:text-[#8995A3]">
                    {item.category} · {item.readTime}
                  </p>
                  <h3 className="font-display text-base font-semibold text-[#0B1B2B] dark:text-white">
                    {item.title}
                  </h3>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
