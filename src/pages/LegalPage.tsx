import React from 'react';
import {VERIFIED_CONTACT} from '../data/kavenridgeData';
import {SeoHead} from '../components/SeoHead';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'cookies';
}

const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    path: '/privacy-policy',
    description: 'Privacy Policy and data minimization practices for KAVENRIDGE GROUP OF INDUSTRIES.',
    sections: [
      {
        heading: '1. Data Minimization Principle',
        body: `KAVENRIDGE GROUP OF INDUSTRIES collects only the personal information voluntarily submitted by visitors through our corporate enquiry form (such as name, organization, business email address, country, and correspondence content) for the sole purpose of reviewing and responding to business, engineering, partnership, or career enquiries.`,
      },
      {
        heading: '2. Use & Retention of Correspondence',
        body: `Submitted enquiry records are used strictly for corporate communication and are retained only as long as reasonably necessary to address the relevant business or technical correspondence, or as required by applicable law. We do not sell, rent, or trade visitor contact information to third parties.`,
      },
      {
        heading: '3. Security Safeguards',
        body: `Communications with this platform are transmitted over HTTPS, validated on the server, and protected against automated abuse. Visitors may request correction or deletion of previously submitted enquiry records at any time by writing to ${VERIFIED_CONTACT.email}.`,
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    path: '/terms-of-use',
    description: 'Terms of Use governing access to the KAVENRIDGE GROUP OF INDUSTRIES digital platform.',
    sections: [
      {
        heading: '1. Informational Scope',
        body: `Materials published on this website are provided by KAVENRIDGE GROUP OF INDUSTRIES for general corporate, informational, and strategic partnership purposes. Descriptions of planned business capabilities, technical frameworks, and prospective services reflect our strategic direction as an emerging industrial group and do not constitute a binding commercial offer or engineering warranty.`,
      },
      {
        heading: '2. Intellectual Property',
        body: `The KAVENRIDGE name, emblem, wordmark, corporate texts, and visual assets presented on this platform are the property of KAVENRIDGE GROUP OF INDUSTRIES and may not be reproduced, altered, or redistributed for commercial misrepresentation without prior written consent.`,
      },
      {
        heading: '3. Acceptable Use',
        body: `Users agree not to attempt unauthorized access to administrative interfaces, submit automated spam, or disrupt platform availability. Enquiries regarding these terms may be sent to ${VERIFIED_CONTACT.email}.`,
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    path: '/cookie-policy',
    description: 'Cookie and local preference storage notice for KAVENRIDGE GROUP OF INDUSTRIES.',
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

      <section className="py-16 bg-white dark:bg-[#071321]">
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
