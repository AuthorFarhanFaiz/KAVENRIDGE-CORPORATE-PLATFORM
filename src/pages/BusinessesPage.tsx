import React from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {BUSINESS_DIVISIONS} from '../data/kavenridgeData';
import {ResilientImage} from '../components/ResilientImage';
import {SeoHead} from '../components/SeoHead';

export const BusinessesPage: React.FC = () => {
  const {navigate} = useApp();

  const handleNav = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    navigate(target);
  };

  return (
    <>
      <SeoHead
        title="Our Businesses"
        description="Explore the five business divisions of KAVENRIDGE GROUP OF INDUSTRIES across electrical engineering, renewable energy, automation, infrastructure, and energy management."
        path="/businesses"
      />

      {/* Page Header */}
      <section className="bg-[#071321] text-white py-20 lg:py-28 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
            Strategic Architecture
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-4xl leading-tight">
            Five Integrated Industrial &amp; Engineering Divisions
          </h1>
          <p className="text-base sm:text-lg text-[#C4CBD3] max-w-3xl leading-relaxed">
            Each division addresses a distinct domain of modern industrial infrastructure while
            explicitly separating current foundational activity from planned capabilities and
            long-term expansion.
          </p>
        </div>
      </section>

      {/* Divisions Detailed Showcase */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#071321]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-12">
          {BUSINESS_DIVISIONS.map((division) => (
            <article
              key={division.id}
              className="grid grid-cols-1 lg:grid-cols-12 border border-[#DCE2E8] dark:border-[#C4CBD3]/15 bg-[#F4F6F8] dark:bg-[#0B1B2B]"
            >
              <a
                href={`/businesses/${division.slug}`}
                onClick={(e) => handleNav(e, `/businesses/${division.slug}`)}
                className="lg:col-span-5 block aspect-[16/10] lg:aspect-auto lg:min-h-[340px] overflow-hidden"
              >
                <ResilientImage
                  src={division.image}
                  alt={division.imageAlt}
                  className="w-full h-full"
                  imgClassName="object-cover object-center hover:scale-[1.03] kr-transition"
                  label={division.shortTitle}
                />
              </a>

              <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-between space-y-6 bg-white dark:bg-[#071321]">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">
                      Division {division.index}
                    </span>
                    <span className="text-xs text-[#525F6E] dark:text-[#8995A3]">
                      {division.shortTitle}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1B2B] dark:text-white leading-snug">
                    <a
                      href={`/businesses/${division.slug}`}
                      onClick={(e) => handleNav(e, `/businesses/${division.slug}`)}
                      className="hover:underline"
                    >
                      {division.title}
                    </a>
                  </h2>

                  <p className="text-sm sm:text-base leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
                    {division.overview}
                  </p>

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15">
                    <div className="space-y-2">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white">
                        Core Focus Areas
                      </h3>
                      <ul className="space-y-1.5 text-xs text-[#525F6E] dark:text-[#8995A3]">
                        {division.focusAreas.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white">
                        Current Stage Activities
                      </h3>
                      <ul className="space-y-1.5 text-xs text-[#525F6E] dark:text-[#8995A3]">
                        {division.currentCapabilities.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={`/businesses/${division.slug}`}
                    onClick={(e) => handleNav(e, `/businesses/${division.slug}`)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white hover:opacity-75 kr-transition"
                  >
                    <span>View Division Scope &amp; Roadmap</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={`/contact?type=${encodeURIComponent('Engineering Collaboration')}&subject=${encodeURIComponent(
                      division.title
                    )}`}
                    onClick={(e) =>
                      handleNav(
                        e,
                        `/contact?type=${encodeURIComponent(
                          'Engineering Collaboration'
                        )}&subject=${encodeURIComponent(division.title)}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525F6E] dark:text-[#8995A3] hover:text-[#0B1B2B] dark:hover:text-white"
                  >
                    <span>Discuss Division</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};
