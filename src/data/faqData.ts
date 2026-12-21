import type {FaqCategoryId, FaqCategoryMeta, FaqItem} from './faqTypes';
import {FAQ_ITEMS_PART_1} from './faqDataPart1';
import {FAQ_ITEMS_PART_2} from './faqDataPart2';

export type {FaqCategoryId, FaqCategoryMeta, FaqItem} from './faqTypes';

export const FAQ_CATEGORIES: FaqCategoryMeta[] = [
  {
    id: 'general-company',
    order: 1,
    index: '01',
    title: 'General Company Information',
    shortTitle: 'General Company',
    description: 'Corporate stage, five divisions, geographic scope, and official verification channels.',
  },
  {
    id: 'corporate-identity',
    order: 2,
    index: '02',
    title: 'Corporate Identity & Vision',
    shortTitle: 'Identity & Vision',
    description: 'Tagline, mission, long-term vision, corporate values, visual system, and corporate film.',
  },
  {
    id: 'founder-leadership',
    order: 3,
    index: '03',
    title: 'Founder & Leadership',
    shortTitle: 'Leadership',
    description: 'Executive governance, Founder & CEO Farhan Faiz, appointments, and advisory outreach.',
  },
  {
    id: 'electrical-engineering',
    order: 4,
    index: '04',
    title: 'Electrical Engineering',
    shortTitle: 'Electrical Engineering',
    description: 'Electrical distribution concepts, protection selectivity, safety discipline, and OEM alignment.',
  },
  {
    id: 'power-systems',
    order: 5,
    index: '05',
    title: 'Power Systems & Substations',
    shortTitle: 'Power Systems',
    description: 'Substation interface scoping, grid interconnection planning, and core deliverables.',
  },
  {
    id: 'renewable-solar',
    order: 6,
    index: '06',
    title: 'Renewable Energy & Solar',
    shortTitle: 'Renewable & Solar',
    description: 'Solar feasibility evaluation, balance-of-plant integration, BESS outlook, and EPC discussions.',
  },
  {
    id: 'industrial-automation',
    order: 7,
    index: '07',
    title: 'Industrial Automation',
    shortTitle: 'Industrial Automation',
    description: 'PLC/SCADA integration planning, motor control centers, panel safety, and plant modernization.',
  },
  {
    id: 'control-systems',
    order: 8,
    index: '08',
    title: 'Control Systems',
    shortTitle: 'Control Systems',
    description: 'OT/IT network separation, HMI legibility, cabinet wiring standards, and Factory Acceptance Testing.',
  },
  {
    id: 'industrial-infrastructure',
    order: 9,
    index: '09',
    title: 'Industrial Infrastructure',
    shortTitle: 'Infrastructure',
    description: 'Site utility coordination, civil-electrical interfaces, expandability, and developer outreach.',
  },
  {
    id: 'energy-management',
    order: 10,
    index: '10',
    title: 'Energy Management',
    shortTitle: 'Energy Management',
    description: 'Sub-metering baselines, power quality diagnostics, harmonic mitigation, and meter OEMs.',
  },
  {
    id: 'technical-services',
    order: 11,
    index: '11',
    title: 'Technical Services',
    shortTitle: 'Technical Services',
    description: 'Preventive maintenance planning, documentation readiness, and OEM spare-parts sourcing.',
  },
  {
    id: 'engineering-capabilities',
    order: 12,
    index: '12',
    title: 'Engineering Capabilities',
    shortTitle: 'Capabilities',
    description: 'Design principles, specialist alliances, regulatory permits, milestones, and honest disclosures.',
  },
  {
    id: 'project-engagement',
    order: 13,
    index: '13',
    title: 'Project Engagement',
    shortTitle: 'Project Engagement',
    description: 'Initiating project discussions, technical review inputs, tenders, and non-binding enquiries.',
  },
  {
    id: 'business-partnerships',
    order: 14,
    index: '14',
    title: 'Business Partnerships',
    shortTitle: 'Partnerships',
    description: 'EPC alignment, partner evaluation standards, capital discussions, and proposal formatting.',
  },
  {
    id: 'oem-supplier',
    order: 15,
    index: '15',
    title: 'OEM & Supplier Collaboration',
    shortTitle: 'OEM & Suppliers',
    description: 'Target industrial equipment categories, vendor traceability, documentation, and qualification.',
  },
  {
    id: 'careers-opportunities',
    order: 16,
    index: '16',
    title: 'Career & Professional Opportunities',
    shortTitle: 'Careers',
    description: 'Future opportunities, expressions of interest, engineering values, and zero-fee policy.',
  },
  {
    id: 'contact-enquiries',
    order: 17,
    index: '17',
    title: 'Contact & Enquiries',
    shortTitle: 'Contact & Enquiries',
    description: 'Official email, form fields, HTTPS /api/contact handling, social channels, and fallbacks.',
  },
  {
    id: 'legal-privacy-support',
    order: 18,
    index: '18',
    title: 'Legal, Privacy & Website Support',
    shortTitle: 'Legal & Support',
    description: 'Security headers, privacy policies, theme preferences, hosting architecture, and issue reporting.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [...FAQ_ITEMS_PART_1, ...FAQ_ITEMS_PART_2];

const FAQ_ITEM_MAP = new Map<string, FaqItem>(FAQ_ITEMS.map((item) => [item.id, item]));
const FAQ_CATEGORY_MAP = new Map<FaqCategoryId, FaqCategoryMeta>(
  FAQ_CATEGORIES.map((cat) => [cat.id, cat])
);

export function getFaqCategoryMeta(categoryId: FaqCategoryId): FaqCategoryMeta | undefined {
  return FAQ_CATEGORY_MAP.get(categoryId);
}

export function getFaqItemById(id: string): FaqItem | undefined {
  return FAQ_ITEM_MAP.get(id);
}

export function filterFaqItems(
  query: string,
  selectedCategory: FaqCategoryId | 'all' = 'all'
): FaqItem[] {
  const cleanQuery = query.trim().toLowerCase();
  return FAQ_ITEMS.filter((item) => {
    const categoryMatch = selectedCategory === 'all' || item.category === selectedCategory;
    if (!categoryMatch) return false;
    if (!cleanQuery) return true;

    const categoryMeta = FAQ_CATEGORY_MAP.get(item.category);
    return (
      item.question.toLowerCase().includes(cleanQuery) ||
      item.answer.toLowerCase().includes(cleanQuery) ||
      (categoryMeta ? categoryMeta.title.toLowerCase().includes(cleanQuery) : false)
    );
  });
}

export function getRelatedFaqItems(item: FaqItem): FaqItem[] {
  const related: FaqItem[] = [];
  for (const relId of item.relatedIds) {
    const found = FAQ_ITEM_MAP.get(relId);
    if (found && found.id !== item.id) {
      related.push(found);
    }
  }
  return related;
}
