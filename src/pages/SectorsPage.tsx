import React from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {BUSINESS_SECTORS} from '../data/kavenridgeData';
import {ResilientImage} from '../components/ResilientImage';
import {SeoHead} from '../components/SeoHead';

export const SectorsPage: React.FC = () => {
  const {navigate} = useApp();

  const handleNav = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    navigate(target);
  };

  return (
    <>
      <SeoHead
        title="Business Sectors"
        description="Explore KAVENRIDGE GROUP OF INDUSTRIES across six strategic sectors: Electrical Engineering & Power Solutions, Energy & Renewables, Industrial Automation, Infrastructure, Industrial Technologies, and Energy Management."
        path="/sectors"
      />

      {/* Page Header */}
      <section className="bg-[#071321] text-white py-20 lg:py-24 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
            Business Sectors
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl leading-tight">
            Six Interconnected Industrial Divisions
          </h1>
          <p className="text-base sm:text-lg text-[#C4CBD3] max-w-2xl leading-relaxed">
            KAVENRIDGE’s corporate structure focuses on six complementary domains spanning power
            generation, electrical distribution, clean energy, automation, industrial
            technologies, and infrastructure engineering.
          </p>
        </div>
      </section>

      {/* Capability Disclosure Notice */}
      <section className="bg-[#F4F6F8] dark:bg-[#0B1B2B] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-6">
          <p className="text-sm leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
            <strong className="font-semibold text-[#0B1B2B] dark:text-white">
              Capability Transparency:
            </strong>{' '}
            As an emerging engineering and industrial group, KAVENRIDGE distinguishes clearly
            between our current foundational corporate formation—focused on technical planning,
            partner qualification, and advisory dialogue—and the commercial service capabilities
            we are structuring for phased deployment.
          </p>
        </div>
      </section>

      {/* Detailed Sector Sections */}
      <section className="bg-white dark:bg-[#071321] divide-y divide-[#DCE2E8] dark:divide-[#C4CBD3]/15">
        {BUSINESS_SECTORS.map((sector, idx) => (
          <article
            key={sector.id}
            id={sector.id}
            className="py-16 lg:py-24 max-w-[1360px] mx-auto px-5 sm:px-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Image Column */}
              <div
                className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
              >
                <a
                  href={`/sectors/${sector.slug}`}
                  onClick={(e) => handleNav(e, `/sectors/${sector.slug}`)}
                  className="block aspect-[4/3] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 overflow-hidden group"
                >
                  <ResilientImage
                    src={sector.image}
                    alt={sector.imageAlt}
                    className="w-full h-full"
                    imgClassName={`object-cover ${sector.imagePosition || 'object-center'} group-hover:scale-[1.03] kr-transition`}
                    label={sector.shortTitle}
                  />
                </a>
                <p className="mt-4 text-xs leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                  {sector.capabilityStatus}
                </p>
              </div>

              {/* Detail Column */}
              <div className={`lg:col-span-7 space-y-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="space-y-2">
                  <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">
                    Sector {sector.index}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1B2B] dark:text-white">
                    {sector.title}
                  </h2>
                </div>

                <p className="text-base leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
                  {sector.introduction}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2.5">
                    <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white">
                      Strategic Objectives
                    </h3>
                    <ul className="space-y-2 text-sm text-[#525F6E] dark:text-[#8995A3]">
                      {sector.strategicObjectives.map((obj, i) => (
                        <li key={i} className="leading-relaxed">
                          • {obj}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-2.5">
                    <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white">
                      Planned Services & Applications
                    </h3>
                    <ul className="space-y-2 text-sm text-[#525F6E] dark:text-[#8995A3]">
                      {sector.plannedServices.map((srv, i) => (
                        <li key={i} className="leading-relaxed">
                          • {srv}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href={`/sectors/${sector.slug}`}
                    onClick={(e) => handleNav(e, `/sectors/${sector.slug}`)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] bg-[#0B1B2B] text-white hover:bg-[#1C2632] dark:bg-white dark:text-[#071321] dark:hover:bg-[#C4CBD3] kr-transition"
                  >
                    <span>Sector Technical Profile</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/contact"
                    onClick={(e) => handleNav(e, '/contact')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] border border-[#DCE2E8] dark:border-[#C4CBD3]/25 text-[#0B1B2B] dark:text-white hover:bg-[#F4F6F8] dark:hover:bg-[#1C2632] kr-transition"
                  >
                    <span>Partnership Enquiry</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
};
