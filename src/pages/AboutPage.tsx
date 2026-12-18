import React from 'react';
import {ArrowRight} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {ABOUT_VALUES, OFFICIAL_CORPORATE} from '../data/kavenridgeData';
import {SeoHead} from '../components/SeoHead';

export const AboutPage: React.FC = () => {
  const {navigate} = useApp();

  const handleNav = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    navigate(target);
  };

  return (
    <>
      <SeoHead
        title="About Us"
        description="Learn about KAVENRIDGE GROUP OF INDUSTRIES — our corporate identity, vision, mission, values, operating philosophy, and long-term industrial direction."
        path="/about"
      />

      {/* Page Header */}
      <section className="bg-[#071321] text-white py-20 lg:py-28 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
            About {OFFICIAL_CORPORATE.shortName}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-4xl leading-tight">
            Disciplined Industrial Foundations for Long-Term Global Progress.
          </h1>
          <p className="text-base sm:text-lg text-[#C4CBD3] max-w-3xl leading-relaxed">
            KAVENRIDGE GROUP OF INDUSTRIES is an emerging engineering and industrial business group
            established to build credible, technically grounded capabilities across electrical
            engineering, power systems, renewable energy, industrial automation, and infrastructure.
          </p>
        </div>
      </section>

      {/* Section A: Company Overview */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-2">
            <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">Section A</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1B2B] dark:text-white">
              Company Overview
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5 text-base leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
            <p>
              KAVENRIDGE GROUP OF INDUSTRIES is organized around a clear institutional purpose:
              developing reliable engineering, energy, and industrial solutions that support
              sustainable economic modernization. Founded by {OFFICIAL_CORPORATE.founderName}, the
              group is intentionally structured to address interconnected domains where electrical
              power, clean energy generation, process automation, and physical infrastructure meet.
            </p>
            <p className="text-[#525F6E] dark:text-[#8995A3]">
              We represent our current stage with complete transparency. As an emerging group, our
              present focus is strategic architecture, partner qualification, technical planning, and
              building mutually aligned relationships with OEMs, EPC firms, engineering specialists,
              and strategic investors.
            </p>
          </div>
        </div>
      </section>

      {/* Section B & C: Vision & Mission */}
      <section className="py-16 lg:py-24 bg-[#F4F6F8] dark:bg-[#0B1B2B] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-8 lg:p-10 bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-4">
            <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">Section B</p>
            <h2 className="font-display text-2xl font-semibold text-[#0B1B2B] dark:text-white">
              Our Vision
            </h2>
            <p className="text-base leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
              To build a trusted and internationally recognized engineering and industrial group that
              delivers dependable power, clean energy, automation, and infrastructure solutions for
              global progress.
            </p>
          </div>

          <div className="p-8 lg:p-10 bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-4">
            <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">Section C</p>
            <h2 className="font-display text-2xl font-semibold text-[#0B1B2B] dark:text-white">
              Our Mission
            </h2>
            <p className="text-base leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
              To develop disciplined engineering capabilities, adopt proven industrial and clean
              energy technologies, and forge accountable partnerships that create lasting technical
              and commercial value.
            </p>
          </div>
        </div>
      </section>

      {/* Section D: Our Values (6 Core Values) */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">Section D</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1B2B] dark:text-white">
              Our Values
            </h2>
            <p className="text-sm sm:text-base text-[#525F6E] dark:text-[#8995A3]">
              Six foundational commitments governing how KAVENRIDGE conducts technical planning,
              partner engagement, and corporate leadership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#DCE2E8] dark:border-[#C4CBD3]/15">
            {ABOUT_VALUES.map((val) => (
              <div
                key={val.index}
                className="p-8 border-r border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-3"
              >
                <span className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3] block">
                  {val.index}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#0B1B2B] dark:text-white">
                  {val.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section E & F: Corporate Philosophy & Strategic Direction */}
      <section className="py-16 lg:py-24 bg-[#F4F6F8] dark:bg-[#0B1B2B] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">Section E</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1B2B] dark:text-white">
                Corporate Philosophy
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-4 text-base leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
              <p>
                We believe serious industrial enterprises are defined by precision rather than
                noise. Every technical claim must match verifiable capability; every partner
                discussion must respect engineering physics, commercial reality, and regulatory
                discipline.
              </p>
              <p className="text-[#525F6E] dark:text-[#8995A3]">
                By separating current foundational activities from planned operational milestones,
                KAVENRIDGE establishes trust with sophisticated counterparties from the earliest
                stage of collaboration.
              </p>
            </div>
          </div>

          <div className="pt-12 border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">Section F</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1B2B] dark:text-white">
                Strategic Direction
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-6 text-base leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
              <p>
                KAVENRIDGE is building momentum sequentially across five aligned business divisions—
                Electrical Engineering &amp; Power Systems, Renewable Energy &amp; Solar Solutions,
                Industrial Automation &amp; Control Systems, Industrial Infrastructure &amp;
                Engineering, and Energy Management &amp; Technical Services.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="/businesses"
                  onClick={(e) => handleNav(e, '/businesses')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#0B1B2B] text-white hover:bg-[#1C2632] dark:bg-white dark:text-[#071321] dark:hover:bg-[#C4CBD3] kr-transition"
                >
                  <span>Explore Our Businesses</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/leadership"
                  onClick={(e) => handleNav(e, '/leadership')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold border border-[#DCE2E8] dark:border-[#C4CBD3]/25 text-[#0B1B2B] dark:text-white hover:bg-white dark:hover:bg-[#1C2632] kr-transition"
                >
                  <span>Leadership &amp; Governance</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
