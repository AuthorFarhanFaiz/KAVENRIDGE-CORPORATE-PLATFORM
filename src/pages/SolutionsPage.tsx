import React, {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {SOLUTIONS_LIST} from '../data/kavenridgeData';
import {SeoHead} from '../components/SeoHead';

export const SolutionsPage: React.FC = () => {
  const {navigate} = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...SOLUTIONS_LIST.map((s) => s.category)];
  const filteredSolutions =
    selectedCategory === 'All'
      ? SOLUTIONS_LIST
      : SOLUTIONS_LIST.filter((s) => s.category === selectedCategory);

  const handleNav = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    navigate(target);
  };

  return (
    <>
      <SeoHead
        title="Solutions"
        description="Structured engineering, renewable energy, industrial automation, infrastructure, energy management, and lifecycle maintenance solutions from KAVENRIDGE GROUP OF INDUSTRIES."
        path="/solutions"
      />

      {/* Page Header */}
      <section className="bg-[#071321] text-white py-20 lg:py-28 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
            Customer-Centric Engineering
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-4xl leading-tight">
            Structured Solutions for Industrial &amp; Energy Requirements
          </h1>
          <p className="text-base sm:text-lg text-[#C4CBD3] max-w-3xl leading-relaxed">
            Every KAVENRIDGE solution framework is organized around real operational constraints—
            connecting customer requirements, engineering methodology, practical applications, and
            verifiable business value.
          </p>
        </div>
      </section>

      {/* Filter & Solutions Matrix */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#071321]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-12">
          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter solutions by engineering domain"
            className="flex flex-wrap gap-2 border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15 pb-6"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] border kr-transition ${
                    active
                      ? 'bg-[#0B1B2B] text-white border-[#0B1B2B] dark:bg-white dark:text-[#071321] dark:border-white'
                      : 'bg-transparent text-[#525F6E] dark:text-[#8995A3] border-[#DCE2E8] dark:border-[#C4CBD3]/20 hover:text-[#0B1B2B] dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Solution Cards */}
          <div className="space-y-10">
            {filteredSolutions.map((solution) => (
              <article
                key={solution.slug}
                className="border border-[#DCE2E8] dark:border-[#C4CBD3]/15 bg-[#F4F6F8] dark:bg-[#0B1B2B]"
              >
                {/* Header Band */}
                <div className="p-8 lg:px-10 lg:py-8 border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15 bg-white dark:bg-[#071321] flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-3 text-xs text-[#525F6E] dark:text-[#8995A3]">
                      <span className="font-mono-tech">{solution.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{solution.category}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1B2B] dark:text-white">
                      {solution.title}
                    </h2>
                  </div>

                  <a
                    href={`/contact?type=${encodeURIComponent(
                      'Project Discussion'
                    )}&subject=${encodeURIComponent(solution.title)}`}
                    onClick={(e) =>
                      handleNav(
                        e,
                        `/contact?type=${encodeURIComponent(
                          'Project Discussion'
                        )}&subject=${encodeURIComponent(solution.title)}`
                      )
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap bg-[#0B1B2B] text-white hover:bg-[#1C2632] dark:bg-white dark:text-[#071321] dark:hover:bg-[#C4CBD3] kr-transition shrink-0"
                  >
                    <span>{solution.discussionPrompt}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                {/* 4-Part Solution Architecture */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#DCE2E8] dark:divide-[#C4CBD3]/15">
                  <div className="p-7 space-y-2.5">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white">
                      Customer Requirement
                    </h3>
                    <p className="text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                      {solution.customerRequirement}
                    </p>
                  </div>

                  <div className="p-7 space-y-2.5">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white">
                      Engineering Approach
                    </h3>
                    <p className="text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                      {solution.engineeringApproach}
                    </p>
                  </div>

                  <div className="p-7 space-y-2.5">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white">
                      Potential Applications
                    </h3>
                    <ul className="space-y-1.5 text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                      {solution.potentialApplications.map((appItem) => (
                        <li key={appItem}>• {appItem}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-7 space-y-2.5">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white">
                      Expected Business Value
                    </h3>
                    <p className="text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                      {solution.expectedBusinessValue}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Strategic Partnership Callout */}
          <div className="p-8 lg:p-12 bg-[#0B1B2B] text-white border border-[#C4CBD3]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
                Partner-Backed Execution
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                Explore Technical &amp; Commercial Collaboration
              </h2>
              <p className="text-sm sm:text-base text-[#C4CBD3] leading-relaxed">
                As an emerging industrial group, KAVENRIDGE structures solution delivery alongside
                qualified OEMs, licensed engineering firms, and EPC contractors tailored to each
                project requirement.
              </p>
            </div>
            <div className="shrink-0">
              <a
                href="/partnerships"
                onClick={(e) => handleNav(e, '/partnerships')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold whitespace-nowrap bg-white text-[#071321] hover:bg-[#C4CBD3] kr-transition"
              >
                <span>View Partnership Tracks</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
