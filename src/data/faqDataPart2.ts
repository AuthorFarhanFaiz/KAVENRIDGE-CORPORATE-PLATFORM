import type {FaqItem} from './faqTypes';

export const FAQ_ITEMS_PART_2: FaqItem[] = [
  // 10. Energy Management (6)
  {
    id: 'em-1',
    category: 'energy-management',
    question: 'What is the focus of Energy Management & Technical Services?',
    answer:
      'This division concentrates on planned sub-metering strategies, industrial power-quality scoping, harmonic and power-factor concepts, and preventive electrical reliability frameworks.',
    relatedIds: ['em-2', 'tech-1', 'sol-2'],
  },
  {
    id: 'em-2',
    category: 'energy-management',
    question: 'Why is circuit-level sub-metering essential before energy efficiency upgrades?',
    answer:
      'Without feeder- and process-level baseline telemetry, facilities cannot verify where reactive losses, peak demand spikes, or idle machinery loads actually occur.',
    relatedIds: ['em-1', 'ctrl-2', 'elec-6'],
  },
  {
    id: 'em-3',
    category: 'energy-management',
    question: 'What power-quality issues commonly impact heavy industrial plants?',
    answer:
      'Harmonic distortion from non-linear drives, low power factor penalties, voltage sags, and phase imbalances can overheat transformers and nuisance-trip sensitive automation gear.',
    relatedIds: ['em-4', 'pow-4', 'auto-5'],
  },
  {
    id: 'em-4',
    category: 'energy-management',
    question: 'How does KAVENRIDGE approach harmonic mitigation and power-factor concepts?',
    answer:
      'Planned assessment blueprints evaluate load profiles to determine whether detuned capacitor banks, active harmonic filters, or feeder rebalancing best align with site equipment.',
    relatedIds: ['em-3', 'em-1', 'oem-3'],
  },
  {
    id: 'em-5',
    category: 'energy-management',
    question: 'Does KAVENRIDGE market certified third-party ISO energy audits right now?',
    answer:
      'No. KAVENRIDGE does not advertise formal ISO or regulatory energy audit accreditation; technical assessments are framed as planned engineering support subject to project requirements.',
    relatedIds: ['gen-4', 'tech-4', 'gen-2'],
  },
  {
    id: 'em-6',
    category: 'energy-management',
    question: 'Can metering equipment OEMs discuss integration partnerships?',
    answer:
      'Yes. Revenue-grade meter, CT sensor, and power-quality analyzer manufacturers are welcome to initiate OEM outreach via our Partnerships (/partnerships) & Contact (/contact) channels.',
    relatedIds: ['oem-1', 'oem-3', 'cont-2'],
  },

  // 11. Technical Services (6)
  {
    id: 'tech-1',
    category: 'technical-services',
    question: 'What technical services are being structured within Division 05?',
    answer:
      'Planned service frameworks include preventive electrical maintenance scheduling, inspection checklists, spare-parts channel alignment, and lifecycle reliability coordination.',
    relatedIds: ['em-1', 'tech-2', 'ctrl-5'],
  },
  {
    id: 'tech-2',
    category: 'technical-services',
    question: 'Why prioritize preventive maintenance over reactive breakdown repair?',
    answer:
      'Scheduled thermographic reviews, torque verification, and relay health checks identify thermal anomalies before catastrophic outages halt manufacturing.',
    relatedIds: ['tech-1', 'auto-3', 'elec-3'],
  },
  {
    id: 'tech-3',
    category: 'technical-services',
    question: 'How does documentation readiness support long-term facility operations?',
    answer:
      'Accurate single-line updates, relay settings logs, and spare-parts bills of materials allow field technicians to diagnose faults safely years after initial handover.',
    relatedIds: ['pow-6', 'ctrl-4', 'tech-1'],
  },
  {
    id: 'tech-4',
    category: 'technical-services',
    question: 'Are 24/7 emergency field dispatch teams currently operating?',
    answer:
      'No. KAVENRIDGE does not currently claim live 24/7 field dispatch offices. Technical service engagements are evaluated case-by-case based on geography and partner availability.',
    relatedIds: ['gen-4', 'em-5', 'proj-2'],
  },
  {
    id: 'tech-5',
    category: 'technical-services',
    question: 'How are equipment spare-parts channels planned?',
    answer:
      'KAVENRIDGE aims to work through authorized OEM distributor relationships so critical breakers, drives, and PLC modules remain traceable and warranty-supported.',
    relatedIds: ['oem-1', 'oem-4', 'tech-1'],
  },
  {
    id: 'tech-6',
    category: 'technical-services',
    question: 'How do organizations check availability for technical advisory support?',
    answer:
      'Contact us through the website enquiry form (/contact) or at kavenridge.group@gmail.com with a summary of facility type, scope, and desired timeline to discuss availability.',
    relatedIds: ['cont-1', 'cont-2', 'proj-1'],
  },

  // 12. Engineering Capabilities (6)
  {
    id: 'eng-1',
    category: 'engineering-capabilities',
    question: "What defines KAVENRIDGE's engineering approach?",
    answer:
      'Structured requirements discovery, verifiable calculations, realistic scope boundaries, maintainability across asset lifecycles, and clear separation of OT control from corporate IT.',
    relatedIds: ['id-4', 'elec-1', 'ctrl-1'],
  },
  {
    id: 'eng-2',
    category: 'engineering-capabilities',
    question: 'Does KAVENRIDGE execute multidisciplinary scope alone or via specialist alliances?',
    answer:
      'Complex industrial projects benefit from specialist depth; KAVENRIDGE focuses on integrating aligned OEMs, licensed discipline engineers, and vetted EPC collaborators.',
    relatedIds: ['part-2', 'infra-2', 'lead-5'],
  },
  {
    id: 'eng-3',
    category: 'engineering-capabilities',
    question: 'How are local electrical codes and statutory permits handled?',
    answer:
      'All planned engineering work is subject to applicable national standards, local utility connection rules, and sign-off by appropriately licensed professionals in the project jurisdiction.',
    relatedIds: ['elec-3', 'pow-2', 'proj-3'],
  },
  {
    id: 'eng-4',
    category: 'engineering-capabilities',
    question: 'What review milestones are planned for technical collaboration?',
    answer:
      'Typical intended milestones include concept scoping, basis-of-design review, equipment specification freeze, interface check, and commissioning readiness validation.',
    relatedIds: ['pow-6', 'ctrl-5', 'proj-4'],
  },
  {
    id: 'eng-5',
    category: 'engineering-capabilities',
    question: 'Which engineering domains align with KAVENRIDGE solutions?',
    answer:
      'Our solution domains span electrical protection planning, solar PV feasibility, PLC/SCADA supervision, utility corridor planning, and sub-metering efficiency frameworks.',
    relatedIds: ['elec-6', 'sol-1', 'auto-1'],
  },
  {
    id: 'eng-6',
    category: 'engineering-capabilities',
    question: "What makes KAVENRIDGE's capability disclosures trustworthy?",
    answer:
      'We never inflate headcount, claim non-existent test laboratories, or fabricate project awards—planned versus active availability is stated openly across every division.',
    relatedIds: ['gen-2', 'gen-4', 'lead-4'],
  },

  // 13. Project Engagement (6)
  {
    id: 'proj-1',
    category: 'project-engagement',
    question: 'How can a company initiate a preliminary project discussion?',
    answer:
      'Submit project objectives, organization details, country/region, and desired division through the Contact page (/contact) or email kavenridge.group@gmail.com to arrange an initial scoping dialogue.',
    relatedIds: ['cont-2', 'cont-1', 'elec-5'],
  },
  {
    id: 'proj-2',
    category: 'project-engagement',
    question: 'Are engagements limited to a single country?',
    answer:
      'KAVENRIDGE welcomes international dialogue, though feasibility and execution scope depend on project scale, local regulatory licensing, and qualified partner alignment.',
    relatedIds: ['gen-5', 'eng-3', 'part-2'],
  },
  {
    id: 'proj-3',
    category: 'project-engagement',
    question: 'What information helps accelerate an initial technical review?',
    answer:
      'Sharing facility sector, approximate load or solar target capacity, project stage (new concept versus brownfield upgrade), country, and target timeline makes initial review productive.',
    relatedIds: ['proj-1', 'sol-2', 'cont-4'],
  },
  {
    id: 'proj-4',
    category: 'project-engagement',
    question: 'Does KAVENRIDGE bid on public government tenders automatically?',
    answer:
      'Participation in institutional or commercial tenders is evaluated selectively based on formal registration eligibility, consortium partners, and verified delivery readiness.',
    relatedIds: ['eng-2', 'part-1', 'gen-2'],
  },
  {
    id: 'proj-5',
    category: 'project-engagement',
    question: 'Does submitting an enquiry create a binding contract?',
    answer:
      'No. Initial enquiries are exploratory and informational only. Any formal scope, commercial terms, or NDA requires separate written execution by authorized signatories.',
    relatedIds: ['legal-2', 'cont-1', 'proj-1'],
  },
  {
    id: 'proj-6',
    category: 'project-engagement',
    question: 'How quickly does KAVENRIDGE respond to structured business enquiries?',
    answer:
      'Response times depend on review complexity and volume. Ensuring an accurate business email address and clear subject context helps route your message efficiently.',
    relatedIds: ['cont-4', 'cont-6', 'proj-3'],
  },

  // 14. Business Partnerships (6)
  {
    id: 'part-1',
    category: 'business-partnerships',
    question: 'What kinds of strategic partnerships is KAVENRIDGE seeking?',
    answer:
      'We are open to constructive discussions with engineering firms, EPC contractors, renewable developers, industrial technology vendors, and institutional collaborators aligned with our five divisions.',
    relatedIds: ['gen-2', 'part-2', 'oem-1'],
  },
  {
    id: 'part-2',
    category: 'business-partnerships',
    question: 'Can EPC contractors collaborate with KAVENRIDGE on joint opportunities?',
    answer:
      'Yes. Early alignment with reputable EPC companies is central to how KAVENRIDGE plans to scale compliant power, solar, and industrial automation execution.',
    relatedIds: ['eng-2', 'sol-5', 'infra-3'],
  },
  {
    id: 'part-3',
    category: 'business-partnerships',
    question: 'How does KAVENRIDGE evaluate prospective partners?',
    answer:
      'Evaluation emphasizes engineering credibility, safety track record, ethical business conduct, realistic delivery timelines, and mutual role clarity.',
    relatedIds: ['id-4', 'lead-5', 'oem-2'],
  },
  {
    id: 'part-4',
    category: 'business-partnerships',
    question: 'Does KAVENRIDGE publish unverified partner lists or client endorsements?',
    answer:
      'No. Partnership agreements and joint ventures will only be announced publicly once formally executed and mutually approved for disclosure.',
    relatedIds: ['gen-4', 'lead-4', 'id-4'],
  },
  {
    id: 'part-5',
    category: 'business-partnerships',
    question: 'Are investment or capital-allocation discussions welcomed?',
    answer:
      "Institutional and strategic investment enquiries aligned with industrial and clean-energy development may be directed to leadership via 'Investment Discussion' on the Contact page.",
    relatedIds: ['lead-3', 'part-1', 'cont-2'],
  },
  {
    id: 'part-6',
    category: 'business-partnerships',
    question: 'How should partnership proposals be formatted when contacting KAVENRIDGE?',
    answer:
      'Include your organization profile, geographic coverage, core specialization, relevant certifications held by your firm, and proposed collaboration model.',
    relatedIds: ['proj-3', 'cont-2', 'oem-4'],
  },

  // 15. OEM & Supplier Collaboration (6)
  {
    id: 'oem-1',
    category: 'oem-supplier',
    question: 'Which equipment categories are relevant for OEM & supplier onboarding?',
    answer:
      'Switchgear, transformers, protection relays, solar PV modules, industrial inverters, BESS units, PLCs/HMIs, VFDs, industrial meters, and cabling/enclosure systems.',
    relatedIds: ['elec-4', 'pow-3', 'sol-5'],
  },
  {
    id: 'oem-2',
    category: 'oem-supplier',
    question: 'What do OEM relationships prioritize at KAVENRIDGE?',
    answer:
      'Traceable genuine hardware, reliable warranty backing, multi-year spare-parts continuity, complete technical datasheets, and regional engineering support.',
    relatedIds: ['tech-5', 'part-3', 'auto-2'],
  },
  {
    id: 'oem-3',
    category: 'oem-supplier',
    question: 'Can specialized instrumentation and solar storage vendors apply?',
    answer:
      "Yes. Both regional distributors with factory authorization and direct OEMs may reach out using the 'Supplier / OEM Enquiry' category on our Contact page.",
    relatedIds: ['sol-4', 'em-6', 'cont-2'],
  },
  {
    id: 'oem-4',
    category: 'oem-supplier',
    question: 'What vendor documentation is helpful during supplier outreach?',
    answer:
      'Product catalogs, type-test standards compliance summaries, authorized distributor verification, warranty terms, and typical lead-time bands are ideal.',
    relatedIds: ['part-6', 'oem-2', 'auto-6'],
  },
  {
    id: 'oem-5',
    category: 'oem-supplier',
    question: 'Does contacting KAVENRIDGE grant preferred-vendor status automatically?',
    answer:
      'No. Vendor inclusion requires formal commercial and technical qualification subject to active project requirements.',
    relatedIds: ['proj-5', 'oem-2', 'part-4'],
  },
  {
    id: 'oem-6',
    category: 'oem-supplier',
    question: 'Does KAVENRIDGE sell retail consumer electronics?',
    answer:
      'No. All technical evaluation focuses strictly on commercial, utility-interface, and industrial engineering hardware ecosystems.',
    relatedIds: ['gen-1', 'oem-1', 'sol-1'],
  },

  // 16. Career & Professional Opportunities (6)
  {
    id: 'car-1',
    category: 'careers-opportunities',
    question: 'Does KAVENRIDGE currently list fixed full-time job openings on this website?',
    answer:
      'Not at this stage. KAVENRIDGE is an emerging enterprise and avoids posting misleading or speculative vacancies before specific operational roles open.',
    relatedIds: ['lead-2', 'gen-4', 'car-2'],
  },
  {
    id: 'car-2',
    category: 'careers-opportunities',
    question: 'Can experienced engineers express interest in future collaboration?',
    answer:
      'Yes. Licensed electrical engineers, solar designers, PLC/SCADA specialists, and project planners may reach out to introduce their background and domain experience.',
    relatedIds: ['lead-5', 'car-3', 'cont-1'],
  },
  {
    id: 'car-3',
    category: 'careers-opportunities',
    question: 'How should professionals submit an expression of interest responsibly?',
    answer:
      'Send a concise introduction summarizing core engineering qualifications and region via kavenridge.group@gmail.com; avoid attaching unsolicited sensitive identity documents.',
    relatedIds: ['car-2', 'legal-1', 'cont-1'],
  },
  {
    id: 'car-4',
    category: 'careers-opportunities',
    question: 'What engineering mindsets align well with KAVENRIDGE?',
    answer:
      'Safety-first electrical rigor, honest communication about technical constraints, thorough documentation habits, and collaborative respect across site and design disciplines.',
    relatedIds: ['id-4', 'eng-1', 'elec-3'],
  },
  {
    id: 'car-5',
    category: 'careers-opportunities',
    question: 'Does KAVENRIDGE charge any recruitment or onboarding fees?',
    answer:
      'No. KAVENRIDGE never charges candidates any application, assessment, or placement fees. Report any suspected impersonation immediately to kavenridge.group@gmail.com.',
    relatedIds: ['gen-6', 'legal-5', 'cont-1'],
  },
  {
    id: 'car-6',
    category: 'careers-opportunities',
    question: 'Where will formal career announcements be published in the future?',
    answer:
      'Confirmed institutional announcements and future hiring notices will be shared on official KAVENRIDGE web and social channels (@KavenridgeGroup / @kavenridge_group).',
    relatedIds: ['lead-6', 'gen-6', 'car-1'],
  },

  // 17. Contact & Enquiries (6)
  {
    id: 'cont-1',
    category: 'contact-enquiries',
    question: 'What is the official business email address of KAVENRIDGE?',
    answer:
      'The official corporate email address is kavenridge.group@gmail.com. Direct mailto links across the Contact page and footer pre-address messages directly to this inbox.',
    relatedIds: ['gen-6', 'cont-2', 'cont-6'],
  },
  {
    id: 'cont-2',
    category: 'contact-enquiries',
    question: 'What information is required to submit an enquiry on the website?',
    answer:
      'The online contact form validates Full Name, Business Email, Company/Organization, Country, Enquiry Type, Subject, and a Message of at least 20 characters before sending.',
    relatedIds: ['cont-3', 'cont-4', 'legal-1'],
  },
  {
    id: 'cont-3',
    category: 'contact-enquiries',
    question: 'How does online enquiry submission work on the website?',
    answer:
      'Form submissions are sent securely via HTTPS POST to the /api/contact endpoint, which validates every field, checks anti-spam protections, and issues a reference ID (e.g., KR-XXXXXXXX).',
    relatedIds: ['cont-2', 'cont-6', 'legal-4'],
  },
  {
    id: 'cont-4',
    category: 'contact-enquiries',
    question: 'Which enquiry types are supported by the Contact page?',
    answer:
      'Supported categories are: General Business Enquiry, Strategic Partnership, Investment Discussion, Engineering Collaboration, Supplier / OEM Enquiry, Project Discussion, and Other.',
    relatedIds: ['cont-2', 'cont-3', 'proj-1'],
  },
  {
    id: 'cont-5',
    category: 'contact-enquiries',
    question: "What are KAVENRIDGE's verified official social channels?",
    answer:
      'Official X Profile: https://x.com/KavenridgeGroup, Official X Corporate Film Announcement, Official YouTube Channel: https://youtube.com/@kavenridge_group, and Official Corporate Film Short on YouTube.',
    relatedIds: ['gen-6', 'id-6', 'lead-6'],
  },
  {
    id: 'cont-6',
    category: 'contact-enquiries',
    question: 'What should I do if the online enquiry form encounters a network issue?',
    answer:
      "Your entered form details remain intact in the page. You can click 'Or open in email client' beside the Submit button to send your message directly to kavenridge.group@gmail.com.",
    relatedIds: ['cont-1', 'cont-3', 'legal-6'],
  },

  // 18. Legal, Privacy & Website Support (6)
  {
    id: 'legal-1',
    category: 'legal-privacy-support',
    question: 'How does the KAVENRIDGE website handle visitor privacy and security?',
    answer:
      'The website enforces strict security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy), avoids third-party advertising trackers, and collects enquiry fields strictly when you choose to submit the Contact form. Review our Privacy Policy (/privacy-policy) for complete details.',
    relatedIds: ['legal-2', 'legal-4', 'cont-2'],
  },
  {
    id: 'legal-2',
    category: 'legal-privacy-support',
    question: 'Where can I read the Privacy Policy, Terms of Use, and Cookie Policy?',
    answer:
      'Dedicated legal notices are linked in the footer of every page: Privacy Policy (/privacy-policy), Terms of Use (/terms-of-use), and Cookie Policy (/cookie-policy).',
    relatedIds: ['legal-1', 'proj-5', 'legal-5'],
  },
  {
    id: 'legal-3',
    category: 'legal-privacy-support',
    question: 'How do I switch between Midnight Dark and Corporate Light themes?',
    answer:
      'Use the Sun/Moon appearance toggle button in the top navigation header. Your theme preference is stored strictly in local browser storage (kavenridge-theme) without tracking servers.',
    relatedIds: ['id-5', 'legal-1', 'legal-6'],
  },
  {
    id: 'legal-4',
    category: 'legal-privacy-support',
    question: 'Why does the website operate on a Cloudflare Workers address while referencing kavenridge.site?',
    answer:
      'KAVENRIDGE’s official platform runs on Cloudflare Workers edge hosting (kavenridge-corporate-platform.farhanfaiz-author.workers.dev), while kavenridge.site is referenced as the corporate brand domain subject to external DNS configuration.',
    relatedIds: ['cont-3', 'gen-6', 'legal-2'],
  },
  {
    id: 'legal-5',
    category: 'legal-privacy-support',
    question: 'How do I report suspected impersonation, broken links, or a security issue?',
    answer:
      "Please report security disclosures, broken links, or unauthorized impersonation immediately to kavenridge.group@gmail.com with 'Security / Website Support' in the subject line.",
    relatedIds: ['car-5', 'gen-6', 'cont-1'],
  },
  {
    id: 'legal-6',
    category: 'legal-privacy-support',
    question: 'Can I link to or share a specific question from this FAQ page?',
    answer:
      'Yes. Each expanded answer provides Copy Answer and Share Q&A buttons that generate a direct URL (?q=...) so colleagues can open and jump straight to that exact question.',
    relatedIds: ['id-6', 'cont-5', 'legal-3'],
  },
];
