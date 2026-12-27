import React from 'react';
import {Download, PlayCircle} from 'lucide-react';
import {BrandMark} from '../components/BrandMark';
import {SeoHead} from '../components/SeoHead';
import {OFFICIAL_CORPORATE} from '../data/kavenridgeData';

const POSTER_PATH = '/youtube-brand-kit/thumb_01_introducing_kavenridge_1280x720.png';
const POSTER_FILENAME = 'KAVENRIDGE-OFFICIAL-CORPORATE-FILM-POSTER.png';

export const CorporateFilmPage: React.FC = () => (
  <>
    <SeoHead
      title={`Official Corporate Film — ${OFFICIAL_CORPORATE.companyName}`}
      description={`Watch the official KAVENRIDGE corporate film directly on our website. ${OFFICIAL_CORPORATE.tagline}`}
      path="/corporate-film"
      structuredData={{
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: `${OFFICIAL_CORPORATE.companyName} — Official Corporate Film`,
        description: OFFICIAL_CORPORATE.tagline,
        embedUrl: `https://www.youtube-nocookie.com/embed/${OFFICIAL_CORPORATE.youtubeVideoId}`,
        url: OFFICIAL_CORPORATE.websiteUrl + '/corporate-film',
        thumbnailUrl: OFFICIAL_CORPORATE.websiteUrl + POSTER_PATH,
        publisher: {
          '@type': 'Organization',
          name: OFFICIAL_CORPORATE.companyName,
          url: OFFICIAL_CORPORATE.websiteUrl,
        },
      }}
    />

    <section className="bg-[#071321] text-white py-16 lg:py-24 border-b border-[#C4CBD3]/15">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-6">
        <BrandMark size="md" showSubword />
        <div className="max-w-3xl space-y-4 pt-2">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
            Official Corporate Media
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-tight text-white">
            The KAVENRIDGE Corporate Film
          </h1>
          <p className="text-sm sm:text-base text-[#C4CBD3] leading-relaxed">
            {OFFICIAL_CORPORATE.companyName} — {OFFICIAL_CORPORATE.tagline}. Watch our corporate
            introduction here on the official website.
          </p>
        </div>
      </div>
    </section>

    <section className="py-14 lg:py-20 bg-[#0B1B2B] text-white border-b border-[#C4CBD3]/15">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-6">
        <div className="flex items-center gap-3">
          <PlayCircle className="w-5 h-5 text-[#C4CBD3]" aria-hidden="true" />
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8995A3]">
              Featured Presentation
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
              Official Film — Full Website Player
            </h2>
          </div>
        </div>

        <div className="bg-[#071321] border border-[#C4CBD3]/20 p-2 sm:p-3">
          <div className="aspect-video w-full bg-black overflow-hidden">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${OFFICIAL_CORPORATE.youtubeVideoId}?rel=0&modestbranding=1&playsinline=1`}
              title={`${OFFICIAL_CORPORATE.companyName} — Official Corporate Film`}
              className="w-full h-full border-0"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
        <p className="text-xs text-[#8995A3]">
          The film plays within this page. No separate video download is offered.
        </p>
      </div>
    </section>

    <section className="py-14 lg:py-20 bg-white dark:bg-[#071321]">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#DCE2E8] dark:border-[#C4CBD3]/15 bg-[#F4F6F8] dark:bg-[#0B1B2B] p-5 sm:p-8">
          <div className="lg:col-span-7">
            <img
              src={POSTER_PATH}
              alt={`${OFFICIAL_CORPORATE.companyName} official corporate film poster`}
              className="block w-full h-auto border border-[#DCE2E8] dark:border-[#C4CBD3]/15"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#525F6E] dark:text-[#8995A3]">
              Official Media Artwork
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1B2B] dark:text-white">
              Corporate Film Poster
            </h2>
            <p className="text-sm leading-relaxed text-[#525F6E] dark:text-[#C4CBD3]">
              View the official KAVENRIDGE film artwork here or save the poster image for
              presentations and corporate communications.
            </p>
            <a
              href={POSTER_PATH}
              download={POSTER_FILENAME}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold bg-[#0B1B2B] text-white hover:bg-[#1C2632] dark:bg-white dark:text-[#071321] dark:hover:bg-[#C4CBD3] kr-transition"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Official Poster</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </>
);
