import React from 'react';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {BUSINESS_DIVISIONS, BusinessDivision} from '../data/kavenridgeData';
import {ResilientImage} from '../components/ResilientImage';
import {SeoHead} from '../components/SeoHead';

interface BusinessDetailPageProps {
  division: BusinessDivision;
}

export const BusinessDetailPage: React.FC<BusinessDetailPageProps> = ({division}) => {
  const {navigate} = useApp();
  const currentIndex = BUSINESS_DIVISIONS.findIndex((d) => d.id === division.id);
  const nextDivision = BUSINESS_DIVISIONS[(currentIndex + 1) % BUSINESS_DIVISIONS.length];

  const handleNav = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    navigate(target);
  };

  return (
    <>
      <SeoHead
        title={division.title}
        description={division.overview}
        path={`/businesses/${division.slug}`}
      />

      {/* Hero Header */}
      <section className="bg-[#071321] text-white py-16 lg:py-24 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-8">
          <a
            href="/businesses"
            onClick={(e) => handleNav(e, '/businesses')}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C4CBD3] hover:text-white kr-transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All Business Divisions</span>
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono-tech text-xs text-[#8995A3]">
                Division {division.index}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
                {division.title}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#C4CBD3]">
                {division.overview}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] border border-[#C4CBD3]/20 overflow-hidden">
                <ResilientImage
                  src={division.image}
                  alt={division.imageAlt}
                  loading="eager"
                  className="w-full h-full"
                  imgClassName="object-cover object-center"
                  label={division.shortTitle}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Phased Roadmap */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-12">
          {/* Focus Areas Strip */}
          <div className="p-8 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-4">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1B2B] dark:text-white">
              Focus Areas
            </h2>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#1C2632] dark:text-[#C4CBD3]">
              {division.focusAreas.map((area, idx) => (
                <React.Fragment key={area}>
                  <span>{area}</span>
                  {idx < division.focusAreas.length - 1 && (
                    <span className="text-[#8995A3]" aria-hidden="true">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* 3-Stage Transparent Capability Architecture */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="p-8 border border-[#DCE2E8] dark:border-[#C4CBD3]/15 bg-white dark:bg-[#071321] space-y-4">
              <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">
                Stage 01 — Current Foundation
              </p>
              <h2 className="font-display text-xl font-semibold text-[#0B1B2B] dark:text-white">
                Current Capabilities
              </h2>
              <ul className="space-y-3 text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                {division.currentCapabilities.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="p-8 border border-[#DCE2E8] dark:border-[#C4CBD3]/15 bg-white dark:bg-[#071321] space-y-4">
              <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">
                Stage 02 — Near-Term Development
              </p>
              <h2 className="font-display text-xl font-semibold text-[#0B1B2B] dark:text-white">
                Planned Business Activities
              </h2>
              <ul className="space-y-3 text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                {division.plannedActivities.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="p-8 border border-[#DCE2E8] dark:border-[#C4CBD3]/15 bg-white dark:bg-[#071321] space-y-4">
              <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">
                Stage 03 — Long-Term Horizon
              </p>
              <h2 className="font-display text-xl font-semibold text-[#0B1B2B] dark:text-white">
                Future Expansion Opportunities
              </h2>
              <ul className="space-y-3 text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                {division.futureExpansion.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Division CTA + Next Division Navigation */}
          <div className="p-8 lg:p-10 bg-[#0B1B2B] text-white border border-[#C4CBD3]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-2xl font-semibold">
                Collaborate on {division.shortTitle}
              </h2>
              <p className="text-sm text-[#C4CBD3]">
                OEMs, engineering firms, EPC contractors, and prospective clients are welcome to
                open a technical or strategic discussion regarding this division.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <a
                href={`/contact?type=${encodeURIComponent(
                  'Engineering Collaboration'
                )}&subject=${encodeURIComponent(division.title)}`}
                onClick={(e) =>
                  handleNav(
                    e,
                    `/contact?type=${encodeURIComponent(
                      'Engineering Collaboration'
                    )}&subject=${encodeURIComponent(division.title)}`
                  )
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-white text-[#071321] hover:bg-[#C4CBD3] kr-transition"
              >
                <span>Enquire About This Division</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`/businesses/${nextDivision.slug}`}
                onClick={(e) => handleNav(e, `/businesses/${nextDivision.slug}`)}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold border border-[#C4CBD3]/35 text-white hover:bg-white/10 kr-transition"
              >
                <span>Next: {nextDivision.shortTitle}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
