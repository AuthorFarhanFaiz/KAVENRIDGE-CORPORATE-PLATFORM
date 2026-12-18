import React from 'react';
import {OFFICIAL_CORPORATE} from '../data/kavenridgeData';
import {SeoHead} from '../components/SeoHead';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'cookies';
}

const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    path: '/privacy-policy',
    description:
      'Privacy Policy and data minimization practices for KAVENRIDGE GROUP OF INDUSTRIES.',
    sections: [
      {
        heading: '1. Data Minimization Principle',
        body: `KAVENRIDGE GROUP OF INDUSTRIES collects only the personal information voluntarily submitted by visitors through our corporate and partnership enquiry forms (such as full name, organization, business email address, country, enquiry type, and correspondence content) solely to review and respond to business, engineering, investment, or partnership enquiries.`,
      },
      {
        heading: '2. Use & Retention of Correspondence',
        body: `Submitted enquiry records are used strictly for corporate communication and are retained only as long as reasonably necessary to address the relevant business or technical correspondence, or as required by applicable law. We do not sell, rent, or trade visitor contact information to third parties.`,
      },
      {
        heading: '3. Security Safeguards & Contact',
        body: `Communications with this platform are transmitted over HTTPS, validated on the server, and protected against automated abuse. Visitors may request correction or deletion of previously submitted enquiry records at any time by writing to ${OFFICIAL_CORPORATE.email}.`,
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    path: '/terms-of-use',
    description:
      'Terms of Use governing access to the KAVENRIDGE GROUP OF INDUSTRIES corporate platform.',
    sections: [
      {
        heading: '1. Informational Scope & Forward-Looking Clarity',
        body: `Materials published on this website are provided by KAVENRIDGE GROUP OF INDUSTRIES for general corporate, informational, and strategic partnership purposes. Descriptions of planned business divisions, technical frameworks, and prospective solutions reflect our strategic direction as an emerging industrial group and do not constitute a binding commercial offer, financial solicitation, or engineering warranty.`,
      },
      {
        heading: '2. Intellectual Property',
        body: `The KAVENRIDGE name, emblem, wordmark, corporate texts, and visual assets presented on this platform are the property of KAVENRIDGE GROUP OF INDUSTRIES and may not be reproduced, altered, or redistributed for commercial misrepresentation without prior written consent.`,
      },
      {
        heading: '3. Acceptable Use',
        body: `Users agree not to submit automated spam, probe or disrupt platform security, or misrepresent affiliation with KAVENRIDGE GROUP OF INDUSTRIES. Enquiries regarding these terms may be sent to ${OFFICIAL_CORPORATE.email}.`,
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    path: '/cookie-policy',
    description:
      'Cookie and local preference storage notice for KAVENRIDGE GROUP OF INDUSTRIES.',
    sections: [
      {
        heading: '1. Essential Functional Storage',
        body: `KAVENRIDGE operates with a privacy-conscious architecture. We store your selected visual theme preference (Dark Mode or Light Mode) in your browser’s local storage under the key "kavenridge-theme" solely to maintain consistent visual presentation across page loads.`,
      },
      {
        heading: '2. Absence of Invasive Tracking',
        body: `We do not deploy third-party advertising cookies, behavioral profiling pixels, or cross-site tracking scripts.`,
      },
    ],
  },
};

export const LegalPage: React.FC<LegalPageProps> = ({type}) => {
  const doc = LEGAL_CONTENT[type];

  return (
    <>
      <SeoHead title={doc.title} description={doc.description} path={doc.path} />

      <section className="bg-[#071321] text-white py-16 lg:py-20 border-b border-[#C4CBD3]/15">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8 space-y-3">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
            Legal & Governance
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold">{doc.title}</h1>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white dark:bg-[#071321]">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8 space-y-10">
          {doc.sections.map((section) => (
            <div key={section.heading} className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#0B1B2B] dark:text-white">
                {section.heading}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
