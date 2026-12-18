import React from 'react';
import {ArrowRight} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {APPROACH_STAGES} from '../data/kavenridgeData';
import {SeoHead} from '../components/SeoHead';

export const ApproachPage: React.FC = () => {
  const {navigate} = useApp();

  return (
    <>
      <SeoHead
        title="Our Approach"
        description="KAVENRIDGE GROUP OF INDUSTRIES seven-stage intended engineering methodology from requirement analysis to continuous operational improvement."
        path="/approach"
      />

      <section className="bg-[#071321] text-white py-20 lg:py-24 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
            Intended Engineering Methodology
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl leading-tight">
            Disciplined Execution from Assessment to Lifecycle Stewardship
          </h1>
          <p className="text-base sm:text-lg text-[#C4CBD3] max-w-2xl leading-relaxed">
            Our seven-stage operational methodology defines how KAVENRIDGE intends to approach
            industrial, power, and infrastructure opportunities—prioritizing safety, technical
            clarity, and measurable reliability.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 divide-y divide-[#DCE2E8] dark:divide-[#C4CBD3]/15">
          {APPROACH_STAGES.map((stage) => (
            <div
              key={stage.index}
              className="py-10 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-4 flex items-baseline gap-4">
                <span className="font-mono-tech text-sm text-[#525F6E] dark:text-[#8995A3]">
                  {stage.index}
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#0B1B2B] dark:text-white">
                  {stage.title}
                </h2>
              </div>

              <div className="lg:col-span-5">
                <p className="text-base leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
                  {stage.summary}
                </p>
              </div>

              <div className="lg:col-span-3 p-5 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-2.5">
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white">
                  Planned Outputs
                </h3>
                <ul className="space-y-1.5 text-xs text-[#525F6E] dark:text-[#8995A3]">
                  {stage.deliverables.map((d, i) => (
                    <li key={i}>• {d}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-[#F4F6F8] dark:bg-[#0B1B2B]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl font-semibold text-[#0B1B2B] dark:text-white">
              Engage Our Engineering Desk
            </h2>
            <p className="text-sm text-[#525F6E] dark:text-[#8995A3]">
              Share early technical requirements or partnership proposals with KAVENRIDGE.
            </p>
          </div>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              navigate('/contact');
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold whitespace-nowrap bg-[#0B1B2B] text-white hover:bg-[#1C2632] dark:bg-white dark:text-[#071321] dark:hover:bg-[#C4CBD3] kr-transition"
          >
            <span>Initiate Technical Discussion</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
};
