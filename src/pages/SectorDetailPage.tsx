import React from 'react';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {BUSINESS_SECTORS, BusinessSector} from '../data/kavenridgeData';
import {ResilientImage} from '../components/ResilientImage';
import {SeoHead} from '../components/SeoHead';

interface SectorDetailPageProps {
  sector: BusinessSector;
}

export const SectorDetailPage: React.FC<SectorDetailPageProps> = ({sector}) => {
  const {navigate} = useApp();

  const handleNav = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    navigate(target);
  };

  const otherSectors = BUSINESS_SECTORS.filter((s) => s.id !== sector.id);

  return (
    <>
      <SeoHead
        title={sector.title}
        description={sector.summary}
        path={`/sectors/${sector.slug}`}
      />

      <section className="bg-[#071321] text-white py-16 lg:py-24 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-6">
          <a
            href="/sectors"
            onClick={(e) => handleNav(e, '/sectors')}
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#8995A3] hover:text-white kr-transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All Business Sectors</span>
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono-tech text-xs text-[#8995A3]">
                Division {sector.index}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
                {sector.title}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#C4CBD3]">
                {sector.introduction}
              </p>
            </div>
            <div className="lg:col-span-5 aspect-[4/3] border border-[#C4CBD3]/20">
              <ResilientImage
                src={sector.image}
                alt={sector.imageAlt}
                loading="eager"
                className="w-full h-full"
                imgClassName={`object-cover ${sector.imagePosition || 'object-center'}`}
                label={sector.shortTitle}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="p-6 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15">
            <p className="text-sm text-[#1C2632] dark:text-[#C4CBD3]">
              <strong className="font-semibold text-[#0B1B2B] dark:text-white">
                Development Stage:
              </strong>{' '}
              {sector.capabilityStatus}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-7 border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-4">
              <h2 className="font-display text-lg font-semibold text-[#0B1B2B] dark:text-white">
                Strategic Objectives
              </h2>
              <ul className="space-y-3 text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                {sector.strategicObjectives.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="p-7 border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-4">
              <h2 className="font-display text-lg font-semibold text-[#0B1B2B] dark:text-white">
                Relevant Technologies
              </h2>
              <ul className="space-y-3 text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                {sector.relevantTechnologies.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="p-7 border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-4">
              <h2 className="font-display text-lg font-semibold text-[#0B1B2B] dark:text-white">
                Planned Services & Applications
              </h2>
              <ul className="space-y-3 text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                {sector.plannedServices.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 items-center border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15">
            <div className="lg:col-span-8 space-y-3 pt-6">
              <h2 className="font-display text-xl font-semibold text-[#0B1B2B] dark:text-white">
                Industry Relevance
              </h2>
              <p className="text-base leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
                {sector.industryRelevance}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right pt-6">
              <a
                href="/contact"
                onClick={(e) => handleNav(e, '/contact')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold whitespace-nowrap bg-[#0B1B2B] text-white hover:bg-[#1C2632] dark:bg-white dark:text-[#071321] dark:hover:bg-[#C4CBD3] kr-transition"
              >
                <span>Discuss Sector Opportunities</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Other Sectors Cross-Navigation */}
      <section className="py-16 bg-[#F4F6F8] dark:bg-[#0B1B2B]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-8">
          <h2 className="font-display text-xl font-semibold text-[#0B1B2B] dark:text-white">
            Other Business Sectors
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherSectors.map((item) => (
              <a
                key={item.id}
                href={`/sectors/${item.slug}`}
                onClick={(e) => handleNav(e, `/sectors/${item.slug}`)}
                className="p-6 bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 hover:border-[#0B1B2B]/40 dark:hover:border-[#C4CBD3]/40 kr-transition space-y-2"
              >
                <span className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">
                  {item.index}
                </span>
                <h3 className="font-display text-base font-semibold text-[#0B1B2B] dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                  {item.summary}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
