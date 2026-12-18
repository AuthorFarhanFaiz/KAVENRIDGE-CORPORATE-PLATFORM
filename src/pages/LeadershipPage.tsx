import React from 'react';
import {ArrowRight} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {VERIFIED_CONTACT} from '../data/kavenridgeData';
import {SeoHead} from '../components/SeoHead';

const LEADERSHIP_PILLARS = [
  {
    index: '01',
    role: 'Founder & Chief Executive Officer',
    unit: 'Executive Office',
    mandate:
      'Provides strategic leadership, corporate governance oversight, long-term capital allocation direction, and international institutional partnership development across KAVENRIDGE GROUP OF INDUSTRIES.',
    focusAreas: [
      'Corporate strategy and multi-sector group architecture',
      'International OEM and strategic alliance formation',
      'Institutional governance and disciplined growth standards',
    ],
  },
  {
    index: '02',
    role: 'Engineering Leadership',
    unit: 'Technical Governance & Systems',
    mandate:
      'Oversees technical standards, multidisciplinary feasibility evaluation, electrical safety frameworks, and engineering quality assurance across power, renewable, and automation initiatives.',
    focusAreas: [
      'Electrical power and substation architecture standards',
      'Safety-by-design and protection coordination oversight',
      'Technical vetting of manufacturing and integration partners',
    ],
  },
  {
    index: '03',
    role: 'Technical Professionals',
    unit: 'Multidisciplinary Specialists',
    mandate:
      'Dedicated engineering, controls, energy systems, and infrastructure specialists collaborating across scoping, technical documentation, automation design, and project coordination.',
    focusAreas: [
      'Power systems and energy management analysis',
      'Control panel and PLC/SCADA engineering frameworks',
      'Infrastructure interface and balance-of-plant planning',
    ],
  },
];

export const LeadershipPage: React.FC = () => {
  const {navigate} = useApp();

  return (
    <>
      <SeoHead
        title="Leadership & Team"
        description="Executive governance, engineering leadership structure, and future leadership opportunities at KAVENRIDGE GROUP OF INDUSTRIES."
        path="/leadership"
      />

      <section className="bg-[#071321] text-white py-20 lg:py-24 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
            Governance & Organization
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl leading-tight">
            Leadership & Technical Stewardship
          </h1>
          <p className="text-base sm:text-lg text-[#C4CBD3] max-w-2xl leading-relaxed">
            KAVENRIDGE is structured around disciplined corporate governance and technical
            accountability. Individual executive profiles and verified biographies are published
            only upon formal appointment and verification.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {LEADERSHIP_PILLARS.map((leader) => (
              <article
                key={leader.index}
                className="p-8 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 flex flex-col justify-between space-y-8"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-[#525F6E] dark:text-[#8995A3]">
                    <span className="font-mono-tech">{leader.index}</span>
                    <span>{leader.unit}</span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#0B1B2B] dark:text-white leading-snug">
                    {leader.role}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
                    {leader.mandate}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-2.5">
                  <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white">
                    Core Mandate
                  </h3>
                  <ul className="space-y-2 text-xs text-[#525F6E] dark:text-[#8995A3]">
                    {leader.focusAreas.map((area, idx) => (
                      <li key={idx}>• {area}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Future Leadership Opportunities */}
          <div className="p-8 lg:p-12 bg-[#0B1B2B] text-white border border-[#C4CBD3]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
                Careers & Senior Appointments
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Future Leadership & Engineering Opportunities
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#C4CBD3]">
                As KAVENRIDGE expands across electrical engineering, renewable energy systems,
                and industrial automation, we welcome expressions of interest from senior
                engineers, project directors, and technical advisors aligned with our standards
                of integrity and precision.
              </p>
              <p className="text-xs text-[#8995A3]">
                Direct leadership and career enquiries: {VERIFIED_CONTACT.email}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact');
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold whitespace-nowrap bg-white text-[#071321] hover:bg-[#C4CBD3] kr-transition"
              >
                <span>Submit Professional Interest</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
