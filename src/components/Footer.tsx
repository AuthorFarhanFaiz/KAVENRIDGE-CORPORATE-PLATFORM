import React from 'react';
import {Mail} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {BUSINESS_SECTORS, VERIFIED_CONTACT} from '../data/kavenridgeData';
import {BrandMark} from './BrandMark';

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
              KAVENRIDGE GROUP OF INDUSTRIES is an emerging engineering and industrial group
              structured around electrical engineering, power solutions, renewable energy,
              industrial automation, and foundational infrastructure.
            </p>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#0B1B2B] dark:text-[#C4CBD3]">
              Engineering Strength. Global Progress.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1B2B] dark:text-white">
              Corporation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                {label: 'Home', path: '/'},
                {label: 'About Us', path: '/about'},
                {label: 'Solutions', path: '/solutions'},
                {label: 'Our Approach', path: '/approach'},
                {label: 'Leadership', path: '/leadership'},
                {label: 'Insights', path: '/insights'},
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

          {/* Business Sectors Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1B2B] dark:text-white">
              Business Sectors
            </h2>
            <ul className="space-y-2.5 text-sm">
              {BUSINESS_SECTORS.map((sector) => (
                <li key={sector.id}>
                  <a
                    href={`/sectors/${sector.slug}`}
                    onClick={(e) => handleLink(e, `/sectors/${sector.slug}`)}
                    className="text-[#525F6E] dark:text-[#8995A3] hover:text-[#0B1B2B] dark:hover:text-white kr-transition"
                  >
                    {sector.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Channels Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1B2B] dark:text-white">
              Corporate Enquiries
            </h2>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-[#525F6E] dark:text-[#8995A3] mb-1">
                  Official Email
                </p>
                <a
                  href={`mailto:${VERIFIED_CONTACT.email}`}
                  className="inline-flex items-center gap-2 font-medium text-[#0B1B2B] dark:text-white hover:underline break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{VERIFIED_CONTACT.email}</span>
                </a>
              </div>

              <div className="pt-2 border-t border-[#DCE2E8] dark:border-[#C4CBD3]/10 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3]">
                  Official Channels
                </p>
                <p className="text-xs leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                  LinkedIn — Corporate profile in preparation.
                </p>
                <p className="text-xs leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                  X — Official corporate channel in preparation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-8 border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#525F6E] dark:text-[#8995A3]">
          <p>
            © {currentYear} KAVENRIDGE GROUP OF INDUSTRIES. All rights reserved.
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
            <a
              href="/editorial"
              onClick={(e) => handleLink(e, '/editorial')}
              className="hover:text-[#0B1B2B] dark:hover:text-white kr-transition"
            >
              Editorial Portal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
