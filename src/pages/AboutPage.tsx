import React from 'react';
import {ArrowRight} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {ABOUT_SECTIONS, CORE_PRINCIPLES} from '../data/kavenridgeData';
import {ResilientImage} from '../components/ResilientImage';
import {SeoHead} from '../components/SeoHead';

export const AboutPage: React.FC = () => {
  const {navigate} = useApp();

  return (
    <>
      <SeoHead
        title="About Us"
        description="Corporate overview, vision, mission, philosophy, core principles, and strategic direction of KAVENRIDGE GROUP OF INDUSTRIES."
        path="/about"
      />

      {/* Page Header */}
      <section className="bg-[#071321] text-white py-20 lg:py-24 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
            About Us
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl leading-tight">
            Engineering-Led Foundation for Durable Industrial Growth
          </h1>
          <p className="text-base sm:text-lg text-[#C4CBD3] max-w-2xl leading-relaxed">
            KAVENRIDGE GROUP OF INDUSTRIES is an emerging industrial organization building
            disciplined capabilities across electrical power, clean energy, automation, and
            infrastructure.
          </p>
        </div>
      </section>

      {/* Architectural Visual Band */}
      <section className="bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 aspect-[16/9] lg:aspect-auto lg:min-h-[360px]">
              <ResilientImage
                src="/src/assets/images/sector_industrial_infrastructure_1797605792914.jpg"
                alt="Modern industrial engineering architecture crafted in dark steel and concrete"
                className="w-full h-full border border-[#DCE2E8] dark:border-[#C4CBD3]/15"
                label="KAVENRIDGE Corporate Architecture"
              />
            </div>
            <div className="lg:col-span-5 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#525F6E] dark:text-[#8995A3]">
                  Corporate Identity
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#0B1B2B] dark:text-white">
                  Clarity Before Scale
                </h2>
                <p className="text-sm leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
                  We intentionally avoid inflated historical narratives or premature operational
                  claims. Our focus is on assembling verifiable engineering frameworks, aligned
                  leadership, and principled industrial partnerships.
                </p>
              </div>
              <div className="pt-4 border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15">
                <a
                  href="/sectors"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/sectors');
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B2B] dark:text-white hover:opacity-75 kr-transition"
                >
                  <span>Explore Business Sectors</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nine Structured Corporate Sections */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 divide-y divide-[#DCE2E8] dark:divide-[#C4CBD3]/15">
          {ABOUT_SECTIONS.map((section) => (
            <div
              key={section.index}
              className="py-12 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-4 flex items-baseline gap-4">
                <span className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">
                  {section.index}
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#0B1B2B] dark:text-white">
                  {section.title}
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-4">
                {section.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.title === 'Core Principles' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                    {CORE_PRINCIPLES.map((p) => (
                      <div
                        key={p.index}
                        className="p-5 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-1.5"
                      >
                        <h3 className="font-display text-sm font-semibold text-[#0B1B2B] dark:text-white">
                          {p.index}. {p.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                          {p.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Engagement CTA */}
      <section className="py-16 lg:py-20 bg-[#F4F6F8] dark:bg-[#0B1B2B]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1B2B] dark:text-white">
              Connect with Our Corporate Office
            </h2>
            <p className="text-sm text-[#525F6E] dark:text-[#8995A3]">
              Discuss strategic partnerships, engineering collaborations, or corporate development.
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
            <span>Contact KAVENRIDGE</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
};
