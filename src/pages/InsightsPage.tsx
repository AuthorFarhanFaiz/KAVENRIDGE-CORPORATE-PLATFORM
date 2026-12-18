import React, {useMemo, useState} from 'react';
import {ArrowRight, Search} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {INSIGHT_CATEGORIES, InsightCategory} from '../data/kavenridgeData';
import {ResilientImage} from '../components/ResilientImage';
import {SeoHead} from '../components/SeoHead';

export const InsightsPage: React.FC = () => {
  const {navigate, insights, insightsLoading} = useApp();
  const [activeCategory, setActiveCategory] = useState<'All' | InsightCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return insights.filter((article) => {
      const catMatch = activeCategory === 'All' || article.category === activeCategory;
      const textMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [insights, activeCategory, query]);

  return (
    <>
      <SeoHead
        title="Insights & Industry Knowledge"
        description="Technical perspectives and engineering briefings on power systems, renewable energy, industrial automation, infrastructure, and industrial technologies."
        path="/insights"
      />

      <section className="bg-[#071321] text-white py-20 lg:py-24 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
            Editorial & Technical Perspectives
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl leading-tight">
            Insights & Industry Knowledge
          </h1>
          <p className="text-base sm:text-lg text-[#C4CBD3] max-w-2xl leading-relaxed">
            Engineering briefings, sector perspectives, and technical architecture analyses from
            the KAVENRIDGE research and engineering desks.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-white dark:bg-[#071321]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-10">
          {/* Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap border kr-transition ${
                  activeCategory === 'All'
                    ? 'bg-[#0B1B2B] text-white border-[#0B1B2B] dark:bg-white dark:text-[#071321] dark:border-white'
                    : 'text-[#525F6E] dark:text-[#8995A3] border-[#DCE2E8] dark:border-[#C4CBD3]/20 hover:text-[#0B1B2B] dark:hover:text-white'
                }`}
              >
                All Categories
              </button>
              {INSIGHT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap border kr-transition ${
                    activeCategory === cat
                      ? 'bg-[#0B1B2B] text-white border-[#0B1B2B] dark:bg-white dark:text-[#071321] dark:border-white'
                      : 'text-[#525F6E] dark:text-[#8995A3] border-[#DCE2E8] dark:border-[#C4CBD3]/20 hover:text-[#0B1B2B] dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#525F6E] dark:text-[#8995A3]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search briefings..."
                aria-label="Search insights briefings"
                className="w-full h-10 pl-10 pr-4 text-sm bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white placeholder:text-[#525F6E] dark:placeholder:text-[#8995A3] focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
              />
            </div>
          </div>

          {insightsLoading && insights.length === 0 ? (
            <div className="py-16 text-center text-sm text-[#525F6E] dark:text-[#8995A3]">
              Loading engineering briefings...
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-16 text-center border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-3">
              <p className="font-display text-lg font-semibold text-[#0B1B2B] dark:text-white">
                No briefings match your current filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setQuery('');
                }}
                className="px-4 py-2 text-xs font-semibold border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white hover:bg-[#F4F6F8] dark:hover:bg-[#1C2632]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((article) => (
                <article
                  key={article.slug}
                  className="group bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 flex flex-col justify-between kr-transition hover:border-[#0B1B2B]/40 dark:hover:border-[#C4CBD3]/40"
                >
                  <div>
                    <a
                      href={`/insights/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/insights/${article.slug}`);
                      }}
                      className="block aspect-[4/3] overflow-hidden"
                    >
                      <ResilientImage
                        src={article.image}
                        alt={article.imageAlt}
                        className="w-full h-full"
                        imgClassName="object-cover object-center group-hover:scale-[1.03] kr-transition"
                        label={article.category}
                      />
                    </a>
                    <div className="p-7 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#525F6E] dark:text-[#8995A3]">
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.publishedAt}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h2 className="font-display text-xl font-semibold leading-snug text-[#0B1B2B] dark:text-white">
                        <a
                          href={`/insights/${article.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`/insights/${article.slug}`);
                          }}
                          className="hover:underline"
                        >
                          {article.title}
                        </a>
                      </h2>
                      <p className="text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-7 pb-7 pt-2">
                    <a
                      href={`/insights/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/insights/${article.slug}`);
                      }}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-[#C4CBD3] group-hover:text-[#0B1B2B] dark:group-hover:text-white"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
