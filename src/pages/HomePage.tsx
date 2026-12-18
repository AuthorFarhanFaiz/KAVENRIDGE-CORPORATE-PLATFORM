import React from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {
  BUSINESS_SECTORS,
  CORE_PRINCIPLES,
  HERO_IMAGE,
  VERIFIED_CONTACT,
} from '../data/kavenridgeData';
import {ResilientImage} from '../components/ResilientImage';
import {SeoHead} from '../components/SeoHead';

export const HomePage: React.FC = () => {
  const {navigate, insights} = useApp();

  const handleNav = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    navigate(target);
  };

  return (
    <>
      <SeoHead
        title="KAVENRIDGE GROUP OF INDUSTRIES — Engineering Strength. Global Progress."
        description="KAVENRIDGE GROUP OF INDUSTRIES is an emerging engineering and industrial group focused on electrical engineering, power solutions, energy, automation, and infrastructure."
        path="/"
      />

      {/* B. Hero Section */}
      <section className="relative min-h-[78vh] lg:min-h-[84vh] flex items-end bg-[#071321] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            loading="eager"
            className="w-full h-full"
            imgClassName="object-cover object-center"
            label="KAVENRIDGE Power Infrastructure"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#071321] via-[#071321]/70 to-[#071321]/35"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#071321]/85 via-[#071321]/40 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto w-full px-5 sm:px-8 pt-28 pb-16 lg:pb-24">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C4CBD3]">
              {VERIFIED_CONTACT.positioning}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-semibold tracking-tight leading-[1.08] text-white">
              Engineering Strength. Global Progress.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#C4CBD3] max-w-2xl">
              KAVENRIDGE GROUP OF INDUSTRIES is an emerging engineering and industrial group
              focused on energy, power, infrastructure and industrial technologies. We aim to
              build meaningful industrial capabilities through engineering excellence, innovation
              and strategic partnerships.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="/sectors"
                onClick={(e) => handleNav(e, '/sectors')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold whitespace-nowrap bg-white text-[#071321] hover:bg-[#C4CBD3] kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore Our Business</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={(e) => handleNav(e, '/contact')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold whitespace-nowrap border border-[#C4CBD3]/45 text-white hover:bg-white/10 kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4CBD3]"
              >
                <span>Contact KAVENRIDGE</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* C. Corporate Introduction */}
      <section className="py-20 lg:py-28 bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#525F6E] dark:text-[#8995A3]">
                Corporate Mandate
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-[#0B1B2B] dark:text-white">
                Building the Foundations of Industrial Progress
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-6 text-base leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
              <p>
                Modern economies rely on dependable electrical grids, scalable clean energy
                systems, deterministic industrial automation, and resilient physical
                infrastructure. KAVENRIDGE GROUP OF INDUSTRIES is being established to address
                these foundational industrial priorities with discipline, technical candor,
                and an international outlook.
              </p>
              <p className="text-[#525F6E] dark:text-[#8995A3]">
                As an emerging industrial group, we focus on assembling the right engineering
                standards, technology alliances, and governance structures first—ensuring that
                every future project and capability rests on verifiable engineering rigor rather
                than overstated claims.
              </p>
              <div className="pt-2">
                <a
                  href="/about"
                  onClick={(e) => handleNav(e, '/about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B2B] dark:text-white border-b border-[#0B1B2B]/40 dark:border-[#C4CBD3]/40 pb-1 hover:border-[#0B1B2B] dark:hover:border-white kr-transition"
                >
                  <span>Read our corporate overview</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Business Sectors */}
      <section className="py-20 lg:py-28 bg-[#F4F6F8] dark:bg-[#0B1B2B] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#525F6E] dark:text-[#8995A3]">
                Strategic Architecture
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1B2B] dark:text-white">
                Six Core Business Sectors
              </h2>
            </div>
            <a
              href="/sectors"
              onClick={(e) => handleNav(e, '/sectors')}
              className="inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-[#0B1B2B] dark:text-white hover:opacity-75 kr-transition"
            >
              <span>View all sectors</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BUSINESS_SECTORS.map((sector) => (
              <article
                key={sector.id}
                className="group bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 flex flex-col justify-between kr-transition hover:border-[#0B1B2B]/40 dark:hover:border-[#C4CBD3]/40"
              >
                <div>
                  <a
                    href={`/sectors/${sector.slug}`}
                    onClick={(e) => handleNav(e, `/sectors/${sector.slug}`)}
                    className="block aspect-[4/3] overflow-hidden"
                  >
                    <ResilientImage
                      src={sector.image}
                      alt={sector.imageAlt}
                      className="w-full h-full"
                      imgClassName={`object-cover ${sector.imagePosition || 'object-center'} group-hover:scale-[1.03] kr-transition`}
                      label={sector.shortTitle}
                    />
                  </a>
                  <div className="p-7 space-y-3">
                    <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">
                      {sector.index}
                    </p>
                    <h3 className="font-display text-xl font-semibold leading-snug text-[#0B1B2B] dark:text-white">
                      <a
                        href={`/sectors/${sector.slug}`}
                        onClick={(e) => handleNav(e, `/sectors/${sector.slug}`)}
                        className="hover:underline"
                      >
                        {sector.title}
                      </a>
                    </h3>
                    <p className="text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                      {sector.summary}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7 pt-2">
                  <a
                    href={`/sectors/${sector.slug}`}
                    onClick={(e) => handleNav(e, `/sectors/${sector.slug}`)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-[#C4CBD3] group-hover:text-[#0B1B2B] dark:group-hover:text-white kr-transition"
                  >
                    <span>Explore Sector</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* E. Our Approach */}
      <section className="py-20 lg:py-28 bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#525F6E] dark:text-[#8995A3]">
                Operating Philosophy
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1B2B] dark:text-white">
                Our Approach
              </h2>
            </div>
            <a
              href="/approach"
              onClick={(e) => handleNav(e, '/approach')}
              className="inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-[#0B1B2B] dark:text-white hover:opacity-75 kr-transition"
            >
              <span>Explore methodology</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#DCE2E8] dark:border-[#C4CBD3]/15">
            {CORE_PRINCIPLES.map((item) => (
              <div
                key={item.index}
                className="p-8 border-r border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-4"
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
      </section>

      {/* F. Corporate Vision Section */}
      <section className="py-20 lg:py-28 bg-[#0B1B2B] text-white border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
                Long-Term Ambition
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-white">
                A Vision Built on Engineering Excellence
              </h2>
              <p className="text-base leading-relaxed text-[#C4CBD3]">
                KAVENRIDGE aspires to grow into a respected international industrial group where
                technical precision, safety discipline, and thoughtful capital stewardship define
                every endeavor.
              </p>
              <p className="text-base leading-relaxed text-[#8995A3]">
                By cultivating strong engineering talent and aligning with specialized global
                equipment and technology providers, we aim to bridge critical capability gaps in
                power infrastructure, industrial automation, and clean energy transitions.
              </p>
              <div className="pt-2">
                <a
                  href="/solutions"
                  onClick={(e) => handleNav(e, '/solutions')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b border-[#C4CBD3]/40 pb-1 hover:border-white kr-transition"
                >
                  <span>Review planned industry solutions</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 min-h-[320px]">
              <ResilientImage
                src="/src/assets/images/sector_industrial_infrastructure_1797605792914.jpg"
                alt="Minimalist architectural concrete and dark steel industrial engineering facility"
                className="w-full h-full min-h-[320px] lg:h-full border border-[#C4CBD3]/15"
                imgClassName="object-cover object-center"
                label="KAVENRIDGE Industrial Architecture"
              />
            </div>
          </div>
        </div>
      </section>

      {/* G. Strategic Partnership Section */}
      <section className="py-20 lg:py-28 bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#525F6E] dark:text-[#8995A3]">
                Collaboration & Alliances
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1B2B] dark:text-white">
                Building Stronger Industrial Partnerships
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <p className="text-base leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
                Durable industrial progress is rarely achieved in isolation. KAVENRIDGE welcomes
                constructive dialogue with equipment manufacturers, specialized engineering
                professionals, technology providers, institutional investors, and strategic
                partners who share our commitment to disciplined execution.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="p-6 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-2">
                  <h3 className="font-display text-base font-semibold text-[#0B1B2B] dark:text-white">
                    OEM & Technology Providers
                  </h3>
                  <p className="text-sm text-[#525F6E] dark:text-[#8995A3]">
                    Switchgear, power electronics, solar systems, instrumentation, and industrial
                    automation manufacturers.
                  </p>
                </div>
                <div className="p-6 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-2">
                  <h3 className="font-display text-base font-semibold text-[#0B1B2B] dark:text-white">
                    Engineering & Capital Partners
                  </h3>
                  <p className="text-sm text-[#525F6E] dark:text-[#8995A3]">
                    Senior technical advisors, multidisciplinary engineering practices, and
                    long-horizon industrial investors.
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <a
                  href="/contact"
                  onClick={(e) => handleNav(e, '/contact')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold whitespace-nowrap bg-[#0B1B2B] text-white hover:bg-[#1C2632] dark:bg-white dark:text-[#071321] dark:hover:bg-[#C4CBD3] kr-transition"
                >
                  <span>Discuss a Partnership</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Insights Preview */}
      <section className="py-20 lg:py-24 bg-[#F4F6F8] dark:bg-[#0B1B2B] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#525F6E] dark:text-[#8995A3]">
                Technical Perspectives
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B1B2B] dark:text-white">
                Insights & Industry Knowledge
              </h2>
            </div>
            <a
              href="/insights"
              onClick={(e) => handleNav(e, '/insights')}
              className="inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-[#0B1B2B] dark:text-white hover:opacity-75 kr-transition"
            >
              <span>All insights</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {insights.slice(0, 3).map((article) => (
              <article
                key={article.slug}
                className="bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 p-7 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#525F6E] dark:text-[#8995A3]">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug text-[#0B1B2B] dark:text-white">
                    <a
                      href={`/insights/${article.slug}`}
                      onClick={(e) => handleNav(e, `/insights/${article.slug}`)}
                      className="hover:underline"
                    >
                      {article.title}
                    </a>
                  </h3>
                  <p className="text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                    {article.excerpt}
                  </p>
                </div>
                <a
                  href={`/insights/${article.slug}`}
                  onClick={(e) => handleNav(e, `/insights/${article.slug}`)}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-[#C4CBD3] hover:text-[#0B1B2B] dark:hover:text-white"
                >
                  <span>Read Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* H. Final Homepage CTA */}
      <section className="relative py-24 lg:py-32 bg-[#071321] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <ResilientImage
            src="/src/assets/images/sector_electrical_power_1797605793131.jpg"
            alt="Substation power transformers at dusk"
            className="w-full h-full"
            imgClassName="object-cover object-center"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071321] via-[#071321]/90 to-[#071321]/75"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
              Engage with KAVENRIDGE
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight text-white">
              Let&apos;s Build the Future of Industry Together.
            </h2>
          </div>
          <div className="shrink-0">
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="inline-flex items-center gap-2.5 px-7 py-4 text-sm font-semibold whitespace-nowrap bg-white text-[#071321] hover:bg-[#C4CBD3] kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
