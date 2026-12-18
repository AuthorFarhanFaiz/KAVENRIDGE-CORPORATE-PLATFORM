import React, {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {SOLUTION_AREAS} from '../data/kavenridgeData';
import {SeoHead} from '../components/SeoHead';

export const SolutionsPage: React.FC = () => {
  const {navigate} = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(SOLUTION_AREAS.map((s) => s.category)))];

  const visibleSolutions =
    selectedCategory === 'All'
      ? SOLUTION_AREAS
      : SOLUTION_AREAS.filter((s) => s.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Solutions"
        description="Industry-aligned engineering and industrial technology solution frameworks under development at KAVENRIDGE GROUP OF INDUSTRIES."
        path="/solutions"
      />

      <section className="bg-[#071321] text-white py-20 lg:py-24 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
            Industry Requirements
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl leading-tight">
            Structured Industrial Solution Frameworks
          </h1>
          <p className="text-base sm:text-lg text-[#C4CBD3] max-w-2xl leading-relaxed">
            Organized by industrial requirement, our solutions roadmap defines how KAVENRIDGE
            is preparing to support power systems, renewable integration, automation, and
            energy management.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white dark:bg-[#071321]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-10">
          {/* Interactive Filter Bar */}
          <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 border kr-transition ${
                  selectedCategory === cat
                    ? 'bg-[#0B1B2B] text-white border-[#0B1B2B] dark:bg-white dark:text-[#071321] dark:border-white'
                    : 'bg-transparent text-[#525F6E] dark:text-[#8995A3] border-[#DCE2E8] dark:border-[#C4CBD3]/20 hover:text-[#0B1B2B] dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {visibleSolutions.map((sol) => (
              <article
                key={sol.slug}
                className="p-8 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-xs text-[#525F6E] dark:text-[#8995A3]">
                    <span className="font-mono-tech">{sol.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sol.category}</span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#0B1B2B] dark:text-white">
                    {sol.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
                    {sol.summary}
                  </p>
                  <p className="text-xs italic text-[#525F6E] dark:text-[#8995A3]">
                    {sol.scopeNote}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3 border-t border-[#DCE2E8] dark:border-[#C4CBD3]/10">
                    <div className="space-y-2">
                      <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white">
                        Technical Focus
                      </h3>
                      <ul className="space-y-1.5 text-xs text-[#525F6E] dark:text-[#8995A3]">
                        {sol.technicalFocus.map((item, idx) => (
                          <li key={idx}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white">
                        Target Applications
                      </h3>
                      <ul className="space-y-1.5 text-xs text-[#525F6E] dark:text-[#8995A3]">
                        {sol.targetApplications.map((item, idx) => (
                          <li key={idx}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/contact');
                    }}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white hover:opacity-75 kr-transition"
                  >
                    <span>Discuss Requirement</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
