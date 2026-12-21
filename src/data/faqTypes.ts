export type FaqCategoryId =
  | 'general-company'
  | 'corporate-identity'
  | 'founder-leadership'
  | 'electrical-engineering'
  | 'power-systems'
  | 'renewable-solar'
  | 'industrial-automation'
  | 'control-systems'
  | 'industrial-infrastructure'
  | 'energy-management'
  | 'technical-services'
  | 'engineering-capabilities'
  | 'project-engagement'
  | 'business-partnerships'
  | 'oem-supplier'
  | 'careers-opportunities'
  | 'contact-enquiries'
  | 'legal-privacy-support';

export interface FaqCategoryMeta {
  id: FaqCategoryId;
  order: number;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
}

export interface FaqItem {
  id: string;
  category: FaqCategoryId;
  question: string;
  answer: string;
  relatedIds: string[];
}
