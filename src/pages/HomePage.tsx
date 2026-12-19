import React from 'react';
import {ArrowRight, ArrowUpRight, Globe} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {
  BUSINESS_DIVISIONS,
  HERO_VISUAL,
  HOME_APPROACH_PRINCIPLES,
  OFFICIAL_CORPORATE,
  VISION_VISUAL,
} from '../data/kavenridgeData';
import {BrandMark} from '../components/BrandMark';
import {XLogoIcon, YouTubeLogoIcon} from '../components/PlatformIcons';
import {ResilientImage} from '../components/ResilientImage';
import {SeoHead} from '../components/SeoHead';

export const HomePage: React.FC = () => {
  const {navigate} = useApp();

  const handleNav = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    navigate(target);
  };

  const leadDivision = BUSINESS_DIVISIONS[0];
  const remainingDivisions = BUSINESS_DIVISIONS.slice(1);

  return (
    <>
      <SeoHead
        title="KAVENRIDGE GROUP OF INDUSTRIES — Engineering Strength. Global Progress."
        description="KAVENRIDGE GROUP OF INDUSTRIES is an emerging industrial and engineering group focused on electrical engineering, power systems, renewable energy, industrial automation, and infrastructure."
        path="/"
      />

      {/* Section 1: Hero Section */}
      <section className="relative min-h-[82vh] flex items-end bg-[#071321] text-white overflow-hidden border-b border-[#C4CBD3]/15">
        <div className="absolute inset-0">
          <ResilientImage
            src={HERO_VISUAL.src}
            alt={HERO_VISUAL.alt}
            loading="eager"
            className="w-full h-full"
            imgClassName="object-cover object-center"
            label="KAVENRIDGE Power Infrastructure"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#071321] via-[#071321]/72 to-[#071321]/35"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#071321]/90 via-[#071321]/45 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto w-full px-5 sm:px-8 pt-28 pb-16 lg:pb-24">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C4CBD3]">
              {OFFICIAL_CORPORATE.companyName}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-tight leading-[1.06] text-white">
              Engineering Strength.
              <br />
              Global Progress.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#C4CBD3] max-w-2xl">
              An emerging industrial and engineering group building long-term capabilities across
              electrical engineering, power systems, renewable energy, industrial automation, and
              foundational infrastructure.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="/businesses"
                onClick={(e) => handleNav(e, '/businesses')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold whitespace-nowrap bg-white text-[#071321] hover:bg-[#C4CBD3] kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore Our Businesses</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/partnerships"
                onClick={(e) => handleNav(e, '/partnerships')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold whitespace-nowrap border border-[#C4CBD3]/45 text-white hover:bg-white/10 kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4CBD3]"
              >
                <span>Become a Strategic Partner</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Corporate Introduction */}
      <section className="py-20 lg:py-28 bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#525F6E] dark:text-[#8995A3]">
                Corporate Overview
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-[#0B1B2B] dark:text-white">
                Engineering a Better Industrial Future
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-6 text-base leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
              <p>
                Reliable power distribution, scalable clean energy generation, disciplined plant
                automation, and well-coordinated infrastructure form the backbone of modern
                industry. KAVENRIDGE GROUP OF INDUSTRIES is being established to address these
                foundational needs with technical rigor, transparent governance, and an
                international business outlook.
              </p>
              <p className="text-[#525F6E] dark:text-[#8995A3]">
                As an emerging industrial group, we believe enduring credibility is earned through
                honest representation of current stage, careful engineering planning, and durable
                collaboration with equipment manufacturers, EPC contractors, engineering
                specialists, and strategic capital partners.
              </p>
              <div className="pt-2">
                <a
                  href="/about"
                  onClick={(e) => handleNav(e, '/about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B2B] dark:text-white border-b border-[#0B1B2B]/40 dark:border-[#C4CBD3]/40 pb-1 hover:border-[#0B1B2B] dark:hover:border-white kr-transition"
                >
                  <span>Explore About Us</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2B: Our Official Corporate Film */}
      <section className="py-20 lg:py-28 bg-[#071321] text-white border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-6">
              <BrandMark size="md" showSubword />

              <div className="space-y-3 pt-1">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
                  Official Brand Presentation
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-white">
                  Our Official Corporate Film
                </h2>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#C4CBD3]">
                  {OFFICIAL_CORPORATE.companyName} · {OFFICIAL_CORPORATE.tagline}
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#C4CBD3]">
                An executive introduction to our strategic outlook across electrical power systems,
                renewable energy, industrial automation, and infrastructure planning.
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <a
                  href={OFFICIAL_CORPORATE.youtubeShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-3 text-sm font-semibold bg-white text-[#071321] hover:bg-[#C4CBD3] kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="inline-flex items-center gap-3 whitespace-nowrap">
                    <YouTubeLogoIcon className="w-4 h-4 shrink-0" />
                    <span>Watch on YouTube</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={OFFICIAL_CORPORATE.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-3 text-sm font-semibold border border-[#C4CBD3]/35 text-white hover:bg-white/10 kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4CBD3]"
                >
                  <span className="inline-flex items-center gap-3 whitespace-nowrap">
                    <XLogoIcon className="w-4 h-4 shrink-0" />
                    <span>Follow on X</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={OFFICIAL_CORPORATE.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-3 text-sm font-medium border border-[#C4CBD3]/20 text-[#C4CBD3] hover:text-white hover:border-[#C4CBD3]/45 kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4CBD3]"
                >
                  <span className="inline-flex items-center gap-3 whitespace-nowrap">
                    <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Visit Official Website</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-1">
                <a
                  href="/corporate-film"
                  onClick={(e) => handleNav(e, '/corporate-film')}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C4CBD3] border-b border-[#C4CBD3]/35 pb-1 hover:text-white hover:border-white kr-transition"
                >
                  <span>Explore Official Media Page</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#0B1B2B] border border-[#C4CBD3]/20 p-2 sm:p-3">
                <div className="aspect-video w-full bg-black overflow-hidden">
                  <iframe
                    src={`https://www.youtube.com/embed/${OFFICIAL_CORPORATE.youtubeVideoId}?rel=0`}
                    title="KAVENRIDGE GROUP OF INDUSTRIES — Our Official Corporate Film"
                    className="w-full h-full border-0"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                <div className="px-2 pt-3 pb-1 flex flex-wrap items-center justify-between gap-3 text-xs text-[#8995A3]">
                  <span>{OFFICIAL_CORPORATE.companyName}</span>
                  <span>{OFFICIAL_CORPORATE.tagline}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Business Divisions (5 Divisions in Asymmetric Editorial Grid) */}
      <section className="py-20 lg:py-28 bg-[#F4F6F8] dark:bg-[#0B1B2B] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#525F6E] dark:text-[#8995A3]">
                Five Strategic Pillars
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1B2B] dark:text-white">
                Our Business Divisions
              </h2>
            </div>
            <a
              href="/businesses"
              onClick={(e) => handleNav(e, '/businesses')}
              className="inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-[#0B1B2B] dark:text-white hover:opacity-75 kr-transition"
            >
              <span>View all five divisions</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Lead Featured Division */}
          <article className="group bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 grid grid-cols-1 lg:grid-cols-12 kr-transition hover:border-[#0B1B2B]/40 dark:hover:border-[#C4CBD3]/40">
            <a
              href={`/businesses/${leadDivision.slug}`}
              onClick={(e) => handleNav(e, `/businesses/${leadDivision.slug}`)}
              className="lg:col-span-6 block aspect-[16/10] lg:aspect-auto lg:min-h-[340px] overflow-hidden"
            >
              <ResilientImage
                src={leadDivision.image}
                alt={leadDivision.imageAlt}
                className="w-full h-full"
                imgClassName="object-cover object-center group-hover:scale-[1.03] kr-transition"
                label={leadDivision.shortTitle}
              />
            </a>
            <div className="lg:col-span-6 p-8 lg:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">
                  Division {leadDivision.index}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-snug text-[#0B1B2B] dark:text-white">
                  <a
                    href={`/businesses/${leadDivision.slug}`}
                    onClick={(e) => handleNav(e, `/businesses/${leadDivision.slug}`)}
                    className="hover:underline"
                  >
                    {leadDivision.title}
                  </a>
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                  {leadDivision.overview}
                </p>
                <p className="text-xs text-[#525F6E] dark:text-[#8995A3] pt-1">
                  {leadDivision.focusAreas.slice(0, 4).join(' · ')}
                </p>
              </div>
              <div>
                <a
                  href={`/businesses/${leadDivision.slug}`}
                  onClick={(e) => handleNav(e, `/businesses/${leadDivision.slug}`)}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-[#C4CBD3] group-hover:text-[#0B1B2B] dark:group-hover:text-white kr-transition"
                >
                  <span>Explore Division</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* Remaining Four Divisions in Balanced 2x2 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {remainingDivisions.map((division) => (
              <article
                key={division.id}
                className="group bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 flex flex-col justify-between kr-transition hover:border-[#0B1B2B]/40 dark:hover:border-[#C4CBD3]/40"
              >
                <div>
                  <a
                    href={`/businesses/${division.slug}`}
                    onClick={(e) => handleNav(e, `/businesses/${division.slug}`)}
                    className="block aspect-[16/10] overflow-hidden"
                  >
                    <ResilientImage
                      src={division.image}
                      alt={division.imageAlt}
                      className="w-full h-full"
                      imgClassName="object-cover object-center group-hover:scale-[1.03] kr-transition"
                      label={division.shortTitle}
                    />
                  </a>
                  <div className="p-7 space-y-3">
                    <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">
                      Division {division.index}
                    </p>
                    <h3 className="font-display text-xl font-semibold leading-snug text-[#0B1B2B] dark:text-white">
                      <a
                        href={`/businesses/${division.slug}`}
                        onClick={(e) => handleNav(e, `/businesses/${division.slug}`)}
                        className="hover:underline"
                      >
                        {division.title}
                      </a>
                    </h3>
                    <p className="text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                      {division.summary}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7 pt-2">
                  <a
                    href={`/businesses/${division.slug}`}
                    onClick={(e) => handleNav(e, `/businesses/${division.slug}`)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-[#C4CBD3] group-hover:text-[#0B1B2B] dark:group-hover:text-white kr-transition"
                  >
                    <span>Explore Division</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Our Approach (4 Engineering Principles) */}
      <section className="py-20 lg:py-28 bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#525F6E] dark:text-[#8995A3]">
                Our Approach
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1B2B] dark:text-white">
                Built Around Engineering Excellence
              </h2>
            </div>
            <a
              href="/solutions"
              onClick={(e) => handleNav(e, '/solutions')}
              className="inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-[#0B1B2B] dark:text-white hover:opacity-75 kr-transition"
            >
              <span>Review industry solutions</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#DCE2E8] dark:border-[#C4CBD3]/15">
            {HOME_APPROACH_PRINCIPLES.map((item) => (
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

      {/* Section 5: Strategic Vision */}
      <section className="py-20 lg:py-28 bg-[#0B1B2B] text-white border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
                Strategic Vision
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-white">
                Building for Long-Term Progress
              </h2>
              <p className="text-base leading-relaxed text-[#C4CBD3]">
                Our ambition is to grow KAVENRIDGE GROUP OF INDUSTRIES into a trusted,
                internationally competitive industrial and engineering enterprise contributing to
                resilient power infrastructure, cleaner energy generation, and modern automated
                operations.
              </p>
              <p className="text-base leading-relaxed text-[#8995A3]">
                We prioritize foundational capability building—cultivating qualified technical
                alliances, disciplined project scoping, and clear governance—so that growth is
                structured, sustainable, and accountable over decades.
              </p>
              <div className="pt-2">
                <a
                  href="/leadership"
                  onClick={(e) => handleNav(e, '/leadership')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b border-[#C4CBD3]/40 pb-1 hover:border-white kr-transition"
                >
                  <span>Executive Leadership & Governance</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 min-h-[320px]">
              <ResilientImage
                src={VISION_VISUAL.src}
                alt={VISION_VISUAL.alt}
                className="w-full h-full min-h-[320px] lg:h-full border border-[#C4CBD3]/15"
                imgClassName="object-cover object-center"
                label="KAVENRIDGE Industrial Architecture"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Partnership Opportunity */}
      <section className="py-20 lg:py-28 bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#525F6E] dark:text-[#8995A3]">
                Partnerships & Alliances
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1B2B] dark:text-white">
                Let&apos;s Build What&apos;s Next
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <p className="text-base leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
                Industrial transformation requires aligned capabilities. KAVENRIDGE actively invites
                constructive dialogue with equipment OEMs, specialized engineering practices,
                EPC contractors, industrial clients, and long-horizon capital partners exploring
                practical collaboration across power, renewable energy, automation, and
                infrastructure.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="p-6 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-2">
                  <h3 className="font-display text-base font-semibold text-[#0B1B2B] dark:text-white">
                    OEMs, Suppliers & Engineering Firms
                  </h3>
                  <p className="text-sm text-[#525F6E] dark:text-[#8995A3]">
                    Joint technical scoping, electrical switchgear and solar technology alignment,
                    and multidisciplinary project coordination.
                  </p>
                </div>
                <div className="p-6 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-2">
                  <h3 className="font-display text-base font-semibold text-[#0B1B2B] dark:text-white">
                    Strategic Investors & Industrial Clients
                  </h3>
                  <p className="text-sm text-[#525F6E] dark:text-[#8995A3]">
                    Transparent early-stage growth discussions, industrial facility scoping, and
                    long-term strategic alliances.
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <a
                  href="/partnerships"
                  onClick={(e) => handleNav(e, '/partnerships')}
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

      {/* Section 7: Final CTA */}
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
              Direct Corporate Desk
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight text-white">
              Engineering the Future Together
            </h2>
            <p className="text-sm sm:text-base text-[#C4CBD3]">
              Connect with our executive desk regarding engineering collaborations, industrial
              solutions, or strategic partnerships.
            </p>
          </div>
          <div className="shrink-0">
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="inline-flex items-center gap-2.5 px-7 py-4 text-sm font-semibold whitespace-nowrap bg-white text-[#071321] hover:bg-[#C4CBD3] kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Contact KAVENRIDGE</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
