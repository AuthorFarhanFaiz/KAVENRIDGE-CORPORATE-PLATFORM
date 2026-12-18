import React from 'react';
import {ArrowRight, Mail} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {OFFICIAL_CORPORATE} from '../data/kavenridgeData';
import {SeoHead} from '../components/SeoHead';

const EXECUTIVE_MANDATE = [
  {
    index: '01',
    title: 'Corporate Strategy & Group Architecture',
    description:
      'Setting the multi-division direction for KAVENRIDGE GROUP OF INDUSTRIES across power systems, renewable energy, industrial automation, infrastructure, and energy management.',
  },
  {
    index: '02',
    title: 'Strategic Partnerships & Alliances',
    description:
      'Leading executive-level outreach with international equipment OEMs, engineering firms, EPC contractors, institutional investors, and industrial counterparts.',
  },
  {
    index: '03',
    title: 'Governance & Transparent Representation',
    description:
      'Ensuring that every corporate communication, technical framework, and partner engagement upholds factual integrity, discipline, and long-term accountability.',
  },
];

export const LeadershipPage: React.FC = () => {
  const {navigate} = useApp();

  const handleNav = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    navigate(target);
  };

  return (
    <>
      <SeoHead
        title="Leadership"
        description={`Executive leadership and governance at KAVENRIDGE GROUP OF INDUSTRIES, led by ${OFFICIAL_CORPORATE.founderName}, ${OFFICIAL_CORPORATE.founderDesignation}.`}
        path="/leadership"
      />

      {/* Page Header */}
      <section className="bg-[#071321] text-white py-20 lg:py-28 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
            Executive Governance
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl leading-tight">
            Leadership &amp; Institutional Stewardship
          </h1>
          <p className="text-base sm:text-lg text-[#C4CBD3] max-w-2xl leading-relaxed">
            KAVENRIDGE GROUP OF INDUSTRIES is led with a clear focus on disciplined foundational
            development, international standards of professionalism, and accountable corporate
            governance.
          </p>
        </div>
      </section>

      {/* Founder & CEO Profile */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start border border-[#DCE2E8] dark:border-[#C4CBD3]/15 bg-[#F4F6F8] dark:bg-[#0B1B2B] p-8 lg:p-12">
            {/* Identity Block */}
            <div className="lg:col-span-5 space-y-6">
              <div className="w-16 h-16 border border-[#0B1B2B]/30 dark:border-[#C4CBD3]/35 bg-white dark:bg-[#071321] flex items-center justify-center">
                <span className="font-display text-lg font-semibold tracking-[0.14em] text-[#0B1B2B] dark:text-white">
                  FF
                </span>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#525F6E] dark:text-[#8995A3]">
                  Executive Office
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1B2B] dark:text-white">
                  {OFFICIAL_CORPORATE.founderName}
                </h2>
                <p className="text-base font-medium text-[#1C2632] dark:text-[#C4CBD3]">
                  {OFFICIAL_CORPORATE.founderDesignation}
                </p>
                <p className="text-xs uppercase tracking-[0.14em] text-[#525F6E] dark:text-[#8995A3]">
                  {OFFICIAL_CORPORATE.companyName}
                </p>
              </div>

              <div className="pt-4 border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15">
                <a
                  href={`mailto:${OFFICIAL_CORPORATE.email}?subject=${encodeURIComponent(
                    'Executive Office Correspondence — KAVENRIDGE'
                  )}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#0B1B2B] dark:text-white hover:underline break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{OFFICIAL_CORPORATE.email}</span>
                </a>
              </div>
            </div>

            {/* Leadership Narrative & Mandate */}
            <div className="lg:col-span-7 space-y-6 text-base leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
              <h3 className="font-display text-xl font-semibold text-[#0B1B2B] dark:text-white">
                Executive Perspective
              </h3>
              <p>
                As Founder &amp; Chief Executive Officer of KAVENRIDGE GROUP OF INDUSTRIES,{' '}
                {OFFICIAL_CORPORATE.founderName} leads corporate direction, strategic positioning,
                and international partnership outreach as the group builds its foundational
                operating structure.
              </p>
              <p className="text-[#525F6E] dark:text-[#8995A3]">
                KAVENRIDGE is guided by a straightforward principle: an emerging industrial
                enterprise earns institutional trust by speaking candidly about where it stands
                today while executing with international-grade rigor toward tomorrow. Every
                conversation with engineering firms, OEMs, clients, and capital partners is
                approached with transparency, respect for technical detail, and long-term horizon.
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href="/partnerships"
                  onClick={(e) => handleNav(e, '/partnerships')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold bg-[#0B1B2B] text-white hover:bg-[#1C2632] dark:bg-white dark:text-[#071321] dark:hover:bg-[#C4CBD3] kr-transition"
                >
                  <span>Explore Strategic Partnerships</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/contact"
                  onClick={(e) => handleNav(e, '/contact')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold border border-[#DCE2E8] dark:border-[#C4CBD3]/25 text-[#0B1B2B] dark:text-white hover:bg-white dark:hover:bg-[#1C2632] kr-transition"
                >
                  <span>Contact Executive Desk</span>
                </a>
              </div>
            </div>
          </div>

          {/* Core Leadership Priorities */}
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#525F6E] dark:text-[#8995A3]">
                Governance Priorities
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1B2B] dark:text-white">
                How Executive Stewardship Guides Growth
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#DCE2E8] dark:border-[#C4CBD3]/15">
              {EXECUTIVE_MANDATE.map((item) => (
                <div
                  key={item.index}
                  className="p-8 border-r border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-3"
                >
                  <span className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3] block">
                    {item.index}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#0B1B2B] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Future Leadership & Technical Advisors */}
          <div className="p-8 lg:p-12 bg-[#0B1B2B] text-white border border-[#C4CBD3]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
                Organizational Growth
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Expanding Technical &amp; Advisory Capabilities
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#C4CBD3]">
                Additional executive, engineering leadership, and board appointments will be
                published here only as formal appointments take place. Senior electrical engineers,
                energy specialists, and industry advisors interested in future collaboration are
                welcome to connect directly.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a
                href={`/contact?type=${encodeURIComponent('General Business Enquiry')}&subject=${encodeURIComponent(
                  'Executive / Technical Collaboration Interest'
                )}`}
                onClick={(e) =>
                  handleNav(
                    e,
                    `/contact?type=${encodeURIComponent(
                      'General Business Enquiry'
                    )}&subject=${encodeURIComponent('Executive / Technical Collaboration Interest')}`
                  )
                }
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold whitespace-nowrap bg-white text-[#071321] hover:bg-[#C4CBD3] kr-transition"
              >
                <span>Submit Interest</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
