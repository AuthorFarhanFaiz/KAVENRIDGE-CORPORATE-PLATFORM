import React from 'react';
import {Globe, Mail} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {BUSINESS_DIVISIONS, OFFICIAL_CORPORATE} from '../data/kavenridgeData';
import {BrandMark} from './BrandMark';
import {XLogoIcon, YouTubeLogoIcon} from './PlatformIcons';

export const Footer: React.FC = () => {
  const {navigate} = useApp();
  const currentYear = new Date().getFullYear();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15 bg-[#F4F6F8] dark:bg-[#071321] text-[#1C2632] dark:text-[#C4CBD3]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3]"
            >
              <BrandMark size="md" showSubword />
            </a>
            <p className="text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3] max-w-sm">
              KAVENRIDGE GROUP OF INDUSTRIES is an emerging industrial and engineering group
              focused on electrical engineering, power systems, renewable energy, industrial
              automation, and infrastructure development.
            </p>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#0B1B2B] dark:text-[#C4CBD3]">
              {OFFICIAL_CORPORATE.tagline}
            </p>
          </div>

          {/* Quick Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1B2B] dark:text-white">
              Corporation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                {label: 'Home', path: '/'},
                {label: 'About Us', path: '/about'},
                {label: 'Our Businesses', path: '/businesses'},
                {label: 'Solutions', path: '/solutions'},
                {label: 'Leadership', path: '/leadership'},
                {label: 'Partnerships', path: '/partnerships'},
                {label: 'FAQ', path: '/faq'},
                {label: 'Corporate Film', path: '/corporate-film'},
                {label: 'Contact', path: '/contact'},
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => handleLink(e, link.path)}
                    className="text-[#525F6E] dark:text-[#8995A3] hover:text-[#0B1B2B] dark:hover:text-white kr-transition"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Divisions Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1B2B] dark:text-white">
              Our Businesses
            </h2>
            <ul className="space-y-2.5 text-sm">
              {BUSINESS_DIVISIONS.map((division) => (
                <li key={division.id}>
                  <a
                    href={`/businesses/${division.slug}`}
                    onClick={(e) => handleLink(e, `/businesses/${division.slug}`)}
                    className="text-[#525F6E] dark:text-[#8995A3] hover:text-[#0B1B2B] dark:hover:text-white kr-transition"
                  >
                    {division.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Official Identity Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1B2B] dark:text-white">
              Corporate Contact
            </h2>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-xs text-[#525F6E] dark:text-[#8995A3] mb-1">
                  Official Email
                </p>
                <a
                  href={`mailto:${OFFICIAL_CORPORATE.email}`}
                  className="inline-flex items-center gap-2 font-medium text-[#0B1B2B] dark:text-white hover:underline break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{OFFICIAL_CORPORATE.email}</span>
                </a>
              </div>

              <div>
                <p className="text-xs text-[#525F6E] dark:text-[#8995A3] mb-1">
                  Official Digital Platform
                </p>
                <a
                  href={OFFICIAL_CORPORATE.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 text-xs font-medium text-[#0B1B2B] dark:text-[#C4CBD3] hover:underline break-all"
                >
                  <Globe className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{OFFICIAL_CORPORATE.websiteUrl.replace('https://', '')}</span>
                </a>
              </div>

              <div>
                <p className="text-xs text-[#525F6E] dark:text-[#8995A3] mb-1">
                  Official Channels
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#0B1B2B] dark:text-[#C4CBD3]">
                  <a
                    href={OFFICIAL_CORPORATE.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <XLogoIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>X ({OFFICIAL_CORPORATE.xHandle})</span>
                  </a>
                  <a
                    href={OFFICIAL_CORPORATE.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <YouTubeLogoIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>YouTube ({OFFICIAL_CORPORATE.youtubeHandle})</span>
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-[#DCE2E8] dark:border-[#C4CBD3]/10">
                <p className="text-xs leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                  Executive Office: {OFFICIAL_CORPORATE.founderName},{' '}
                  {OFFICIAL_CORPORATE.founderDesignation}.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-8 border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#525F6E] dark:text-[#8995A3]">
          <p>
            © {currentYear} {OFFICIAL_CORPORATE.companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/privacy-policy"
              onClick={(e) => handleLink(e, '/privacy-policy')}
              className="hover:text-[#0B1B2B] dark:hover:text-white kr-transition"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-of-use"
              onClick={(e) => handleLink(e, '/terms-of-use')}
              className="hover:text-[#0B1B2B] dark:hover:text-white kr-transition"
            >
              Terms of Use
            </a>
            <a
              href="/cookie-policy"
              onClick={(e) => handleLink(e, '/cookie-policy')}
              className="hover:text-[#0B1B2B] dark:hover:text-white kr-transition"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
