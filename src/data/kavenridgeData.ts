export interface BusinessDivision {
  id: string;
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  overview: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  focusAreas: string[];
  currentCapabilities: string[];
  plannedActivities: string[];
  futureExpansion: string[];
}

export interface SolutionItem {
  index: string;
  slug: string;
  title: string;
  category: string;
  customerRequirement: string;
  engineeringApproach: string;
  potentialApplications: string[];
  expectedBusinessValue: string;
  discussionPrompt: string;
}

export interface CorporateValue {
  index: string;
  title: string;
  description: string;
}

export interface PartnershipTrack {
  index: string;
  title: string;
  audience: string;
  description: string;
  collaborationScope: string[];
}

export const OFFICIAL_CORPORATE = {
  companyName: 'KAVENRIDGE GROUP OF INDUSTRIES',
  shortName: 'KAVENRIDGE',
  tagline: 'Engineering Strength. Global Progress.',
  founderName: 'Farhan Faiz',
  founderDesignation: 'Founder & Chief Executive Officer',
  email: 'kavenridge.group@gmail.com',
  websiteUrl: 'https://kavenridge.site',
  xHandle: '@KavenridgeGroup',
  xUrl: 'https://x.com/KavenridgeGroup',
  xVideoPostUrl:
    'https://x.com/KavenridgeGroup/status/2134234008619737555?a=7BEDQL3SqtlNxhPfpQg&s=19',
  youtubeHandle: '@kavenridge_group',
  youtubeUrl: 'https://youtube.com/@kavenridge_group',
  youtubeShortUrl: 'https://youtube.com/shorts/2jBQbgywVec?si=oqTe00wtlXejLewL',
  youtubeVideoId: '2jBQbgywVec',
} as const;

export const HERO_VISUAL = {
  src: '/src/assets/images/hero_kavenridge_grid_1797605791634.jpg',
  alt: 'High-voltage electrical substation and industrial energy infrastructure complex at twilight',
};

export const VISION_VISUAL = {
  src: '/src/assets/images/sector_industrial_infrastructure_1797605792914.jpg',
  alt: 'Architectural steel and concrete heavy industrial engineering complex',
};

export const BUSINESS_DIVISIONS: BusinessDivision[] = [
  {
    id: 'electrical-power',
    index: '01',
    slug: 'electrical-engineering-power-systems',
    title: 'Electrical Engineering & Power Systems',
    shortTitle: 'Electrical & Power',
    summary:
      'Electrical system planning, power distribution concepts, and industrial electrical infrastructure frameworks designed for operational resilience.',
    overview:
      'Electrical Engineering & Power Systems represents a core pillar of KAVENRIDGE GROUP OF INDUSTRIES. We are structuring technical frameworks and partner dialogues focused on industrial electrical distribution, power system planning, and resilient substation-interface architecture.',
    image: '/src/assets/images/sector_electrical_power_1797605793131.jpg',
    imageAlt: 'High-voltage substation power transformers and switchgear insulators at blue hour',
    focusAreas: [
      'Electrical engineering',
      'Power distribution concepts',
      'Electrical system planning',
      'Industrial electrical infrastructure',
      'Power system solutions',
    ],
    currentCapabilities: [
      'Foundational business development and technical requirement scoping',
      'Evaluation of equipment manufacturers and specialized electrical engineering partners',
      'Early-stage coordination on industrial power distribution concepts',
    ],
    plannedActivities: [
      'Structured electrical system planning and load distribution studies with qualified partners',
      'Industrial electrical infrastructure specification and technical coordination',
      'Switchgear and power distribution integration frameworks',
    ],
    futureExpansion: [
      'End-to-end industrial power system delivery through licensed engineering alliances',
      'Regional substation and grid-interconnection engineering support',
    ],
  },
  {
    id: 'renewable-solar',
    index: '02',
    slug: 'renewable-energy-solar-solutions',
    title: 'Renewable Energy & Solar Solutions',
    shortTitle: 'Renewable Energy & Solar',
    summary:
      'Solar energy concepts, clean power generation frameworks, and sustainable energy infrastructure tailored to industrial demand.',
    overview:
      'Renewable Energy & Solar Solutions focuses on practical clean-energy integration for industrial and commercial facilities. As an emerging business group, KAVENRIDGE is building relationships with solar technology providers, EPC organizations, and project developers.',
    image: '/src/assets/images/sector_renewable_solar_1797605793451.jpg',
    imageAlt: 'Utility-scale monocrystalline solar photovoltaic installation on anodized steel racking',
    focusAreas: [
      'Solar energy solutions',
      'Renewable energy systems',
      'Solar project development',
      'Energy efficiency',
      'Sustainable energy infrastructure',
    ],
    currentCapabilities: [
      'Identifying commercial and industrial solar energy collaboration opportunities',
      'Evaluating solar PV, inverter, and energy storage OEM partnerships',
      'Initial project scoping and partner alignment',
    ],
    plannedActivities: [
      'Solar photovoltaic system planning and feasibility coordination',
      'Balance-of-plant electrical integration with renewable energy partners',
      'Industrial self-consumption and hybrid clean-energy frameworks',
    ],
    futureExpansion: [
      'Participation in utility-scale solar and hybrid renewable infrastructure developments',
      'Integrated solar-plus-storage deployments for industrial parks',
    ],
  },
  {
    id: 'industrial-automation',
    index: '03',
    slug: 'industrial-automation-control-systems',
    title: 'Industrial Automation & Control Systems',
    shortTitle: 'Industrial Automation',
    summary:
      'Industrial automation frameworks, process monitoring concepts, and control system architectures supporting safer plant operations.',
    overview:
      'Industrial Automation & Control Systems addresses deterministic machine control, process visibility, and electrical control panel concepts. KAVENRIDGE is establishing technical alignment with automation hardware suppliers and controls engineering specialists.',
    image: '/src/assets/images/sector_automation_control_1797605794217.jpg',
    imageAlt: 'Industrial automation floor with brushed-steel control cabinets and automated assembly systems',
    focusAreas: [
      'Industrial automation',
      'Control systems',
      'Process monitoring',
      'Automation technologies',
      'Industrial control solutions',
    ],
    currentCapabilities: [
      'Mapping industrial automation requirements with prospective clients and OEMs',
      'Evaluating PLC, SCADA, and industrial control hardware ecosystems',
      'Structured dialogue on control modernization needs',
    ],
    plannedActivities: [
      'Control system architecture planning and electrical control panel coordination',
      'Process monitoring and industrial telemetry integration frameworks',
      'Collaborative automation engineering with specialized system integrators',
    ],
    futureExpansion: [
      'Comprehensive plant automation integration across manufacturing and utility facilities',
      'Modular control cabinet assembly and commissioning capabilities',
    ],
  },
  {
    id: 'industrial-infrastructure',
    index: '04',
    slug: 'industrial-infrastructure-engineering',
    title: 'Industrial Infrastructure & Engineering',
    shortTitle: 'Infrastructure & Engineering',
    summary:
      'Industrial infrastructure planning, technical coordination, and engineering consultancy concepts connecting multidisciplinary project scopes.',
    overview:
      'Industrial Infrastructure & Engineering centers on the physical and technical coordination needed for durable industrial facilities. KAVENRIDGE aims to collaborate with EPC contractors, civil-electrical planners, and infrastructure developers on structured pre-execution planning.',
    image: '/src/assets/images/sector_industrial_infrastructure_1797605792914.jpg',
    imageAlt: 'Contemporary heavy industrial engineering complex exterior of dark steel and concrete',
    focusAreas: [
      'Industrial infrastructure',
      'Engineering consultancy',
      'Project planning',
      'Technical coordination',
      'Infrastructure development opportunities',
    ],
    currentCapabilities: [
      'Early-stage corporate positioning and infrastructure partnership discussions',
      'Identifying multidisciplinary coordination opportunities with EPCs and developers',
      'Structuring technical planning frameworks',
    ],
    plannedActivities: [
      'Technical coordination bridging electrical, utility, and facility infrastructure scopes',
      'Structured engineering planning and pre-feasibility support via partner networks',
      'Specification alignment for industrial site development',
    ],
    futureExpansion: [
      'Long-term participation in regional industrial zones and energy infrastructure corridors',
      'Multidisciplinary engineering advisory capacity as internal teams scale',
    ],
  },
  {
    id: 'energy-management-services',
    index: '05',
    slug: 'energy-management-technical-services',
    title: 'Energy Management & Technical Services',
    shortTitle: 'Energy Management & Services',
    summary:
      'Energy optimization frameworks, electrical maintenance planning, and industrial technical support solutions for sustained asset performance.',
    overview:
      'Energy Management & Technical Services brings together power monitoring, energy efficiency planning, and structured lifecycle technical support. KAVENRIDGE is formulating disciplined service frameworks designed to help industrial operators improve electrical visibility and reliability.',
    image: '/src/assets/images/sector_energy_management_1797605793759.jpg',
    imageAlt: 'Industrial engineering control room and power monitoring instrumentation consoles',
    focusAreas: [
      'Energy management',
      'Electrical maintenance',
      'Technical services',
      'Energy optimization',
      'Industrial support solutions',
    ],
    currentCapabilities: [
      'Developing structured frameworks for industrial energy assessment and maintenance planning',
      'Engaging metering, diagnostic instrumentation, and service technology suppliers',
      'Initial advisory conversations on operational energy efficiency',
    ],
    plannedActivities: [
      'Energy monitoring and sub-metering architecture concepts for industrial loads',
      'Preventive electrical maintenance planning frameworks',
      'Power quality and load optimization scoping',
    ],
    futureExpansion: [
      'Dedicated field technical services and scheduled industrial maintenance programs',
      'Ongoing facility energy management and continuous improvement engagements',
    ],
  },
];

export const HOME_APPROACH_PRINCIPLES = [
  {
    index: '01',
    title: 'Engineering Integrity',
    description:
      'Every technical conversation is grounded in verifiable engineering reality, honest scope clarity, and safety-conscious design standards.',
  },
  {
    index: '02',
    title: 'Technical Innovation',
    description:
      'We evaluate and adopt proven electrical, automation, and digital monitoring technologies that solve concrete industrial constraints.',
  },
  {
    index: '03',
    title: 'Sustainable Development',
    description:
      'Clean energy integration, power efficiency, and durable infrastructure planning guide how we approach industrial growth.',
  },
  {
    index: '04',
    title: 'Strategic Collaboration',
    description:
      'Meaningful industrial capabilities are built alongside specialized OEMs, EPC contractors, engineering professionals, and capital partners.',
  },
];

export const ABOUT_VALUES: CorporateValue[] = [
  {
    index: '01',
    title: 'Integrity',
    description:
      'Transparent communication, realistic representation of current business stage, and ethical conduct across all engagements.',
  },
  {
    index: '02',
    title: 'Engineering Excellence',
    description:
      'Commitment to sound engineering fundamentals, clear technical documentation, and disciplined planning.',
  },
  {
    index: '03',
    title: 'Innovation',
    description:
      'Pragmatic adoption of modern power systems, renewable technologies, and industrial automation.',
  },
  {
    index: '04',
    title: 'Responsibility',
    description:
      'Respect for workplace safety, environmental stewardship, and long-term infrastructure reliability.',
  },
  {
    index: '05',
    title: 'Collaboration',
    description:
      'Building durable relationships with manufacturers, technical specialists, EPCs, and institutional partners.',
  },
  {
    index: '06',
    title: 'Long-Term Thinking',
    description:
      'Prioritizing enduring industrial value and sustainable governance over short-term visibility.',
  },
];

export const SOLUTIONS_LIST: SolutionItem[] = [
  {
    index: '01',
    slug: 'electrical-engineering-solutions',
    title: 'Electrical Engineering Solutions',
    category: 'Power & Distribution',
    customerRequirement:
      'Industrial facilities and infrastructure developers need dependable electrical distribution architectures capable of supporting continuous loads safely and accommodating future expansion.',
    engineeringApproach:
      'KAVENRIDGE approaches electrical challenges through structured load-requirement scoping, single-line system planning, equipment partner qualification, and coordination of protection and distribution concepts.',
    potentialApplications: [
      'Industrial manufacturing power rooms and distribution feeders',
      'Commercial and institutional electrical infrastructure planning',
      'Medium-voltage interface coordination with utility networks',
    ],
    expectedBusinessValue:
      'Clearer technical specifications early in project planning, reduced risk of costly distribution redesigns, and stronger alignment with qualified switchgear suppliers.',
    discussionPrompt: 'Discuss Electrical Engineering Requirements',
  },
  {
    index: '02',
    slug: 'renewable-energy-solutions',
    title: 'Renewable Energy Solutions',
    category: 'Solar & Clean Energy',
    customerRequirement:
      'Organizations face rising energy costs and decarbonization mandates while requiring stable, technically sound solar and clean power integration.',
    engineeringApproach:
      'We focus on pairing industrial demand profiles with vetted solar photovoltaic and hybrid energy concepts, coordinating balance-of-plant electrical design with specialized renewable OEMs and EPC partners.',
    potentialApplications: [
      'Industrial rooftop and ground-mounted solar PV frameworks',
      'Commercial captive solar power planning',
      'Hybrid solar-and-grid electrical integration concepts',
    ],
    expectedBusinessValue:
      'Structured evaluation of clean energy feasibility, transparent technical assumptions, and smoother coordination between generation assets and existing electrical networks.',
    discussionPrompt: 'Discuss Renewable Energy Opportunities',
  },
  {
    index: '03',
    slug: 'industrial-automation-solutions',
    title: 'Industrial Automation Solutions',
    category: 'Automation & Controls',
    customerRequirement:
      'Industrial operators require repeatable process control, clear operator visibility, and safer machine supervision to minimize unplanned downtime.',
    engineeringApproach:
      'Our automation framework emphasizes deterministic control separation, clean control panel architecture, standardized instrumentation interfaces, and collaboration with experienced automation specialists.',
    potentialApplications: [
      'Process monitoring and SCADA supervisory architectures',
      'PLC control logic modernization concepts',
      'Motor control centers and custom electrical control cabinets',
    ],
    expectedBusinessValue:
      'Improved operational consistency, structured maintenance documentation, and scalable foundations for future plant digitalization.',
    discussionPrompt: 'Discuss Automation & Control Systems',
  },
  {
    index: '04',
    slug: 'infrastructure-engineering-solutions',
    title: 'Infrastructure Engineering Solutions',
    category: 'Infrastructure & Coordination',
    customerRequirement:
      'Capital industrial developments frequently experience friction across civil works, electrical utilities, and mechanical process interfaces.',
    engineeringApproach:
      'KAVENRIDGE promotes early cross-disciplinary technical coordination, structured pre-engineering reviews, and clear interface documentation alongside EPC and engineering partners.',
    potentialApplications: [
      'Industrial park utility and electrical corridor planning',
      'Balance-of-plant technical coordination',
      'Pre-execution infrastructure scoping for project developers',
    ],
    expectedBusinessValue:
      'Early visibility into technical interface risks, clearer vendor alignment, and disciplined readiness prior to field execution.',
    discussionPrompt: 'Discuss Infrastructure Coordination',
  },
  {
    index: '05',
    slug: 'energy-management-solutions',
    title: 'Energy Management Solutions',
    category: 'Efficiency & Monitoring',
    customerRequirement:
      'Facilities often lack granular visibility into circuit-level power consumption, harmonic distortion, and reactive power losses.',
    engineeringApproach:
      'We structure measurement-first energy management concepts combining digital sub-metering, power quality diagnostics, and practical load optimization reviews.',
    potentialApplications: [
      'Feeder-level industrial sub-metering concepts',
      'Power factor and electrical loss assessment frameworks',
      'Multi-zone facility energy monitoring architectures',
    ],
    expectedBusinessValue:
      'Actionable visibility into energy drivers, informed capital prioritization for efficiency upgrades, and stronger operational accountability.',
    discussionPrompt: 'Discuss Energy Management Planning',
  },
  {
    index: '06',
    slug: 'technical-maintenance-solutions',
    title: 'Technical & Maintenance Solutions',
    category: 'Lifecycle Support',
    customerRequirement:
      'Industrial electrical and control assets require disciplined preventive care and reliable technical support planning to protect uptime over multi-decade lifecycles.',
    engineeringApproach:
      'KAVENRIDGE is building structured maintenance planning frameworks, inspection checklists, and OEM-aligned technical support channels for phased commercial rollout.',
    potentialApplications: [
      'Preventive electrical asset inspection planning',
      'Switchgear and control cabinet diagnostic scheduling',
      'Lifecycle spare-parts and vendor support coordination',
    ],
    expectedBusinessValue:
      'Reduced reactive maintenance exposure, clearer asset lifecycle planning, and structured readiness for long-term industrial operations.',
    discussionPrompt: 'Discuss Technical Support & Maintenance',
  },
];

export const PARTNERSHIP_TRACKS: PartnershipTrack[] = [
  {
    index: 'A',
    title: 'Strategic Investment Discussions',
    audience: 'Institutional Investors, Family Offices & Strategic Capital',
    description:
      'KAVENRIDGE welcomes exploratory conversations with long-horizon investors aligned with industrial engineering, power infrastructure, and renewable energy development. All discussions are conducted transparently regarding our emerging-stage status, with no implied or guaranteed financial returns.',
    collaborationScope: [
      'Long-term corporate growth and sector-building alignment',
      'Project-level development co-investment frameworks',
      'Governance and milestone-based capital planning',
    ],
  },
  {
    index: 'B',
    title: 'Engineering Partnerships',
    audience: 'Engineering Consultancies, Licensed Specialists & EPC Firms',
    description:
      'We collaborate with specialized electrical, mechanical, civil, and automation engineering practices to combine complementary technical depth on complex industrial opportunities.',
    collaborationScope: [
      'Joint technical scoping and feasibility preparation',
      'Multidisciplinary engineering coordination',
      'Qualified engineering execution alliances',
    ],
  },
  {
    index: 'C',
    title: 'Technology Collaboration',
    audience: 'Clean Energy, Automation & Grid Technology Innovators',
    description:
      'KAVENRIDGE evaluates field-proven technologies across solar conversion, energy storage, SCADA telemetry, and industrial diagnostics for integration into future solutions.',
    collaborationScope: [
      'Technical evaluation and application mapping',
      'System architecture integration pilots',
      'Knowledge exchange on industrial standards',
    ],
  },
  {
    index: 'D',
    title: 'OEM & Supplier Relationships',
    audience: 'Switchgear, Transformer, Solar, Inverter & Control Manufacturers',
    description:
      'We seek dependable relationships with established equipment manufacturers and industrial suppliers committed to verifiable quality, documentation, and lifecycle spare-parts support.',
    collaborationScope: [
      'Authorized technical specification and sourcing channels',
      'Switchgear, solar PV, and control hardware supply alignment',
      'Factory technical training and product qualification',
    ],
  },
  {
    index: 'E',
    title: 'Industrial Business Opportunities',
    audience: 'Industrial Clients, Facility Operators & Commercial Developers',
    description:
      'We invite early-stage discussions with industrial organizations planning facility expansions, electrical upgrades, energy efficiency programs, or solar adoption.',
    collaborationScope: [
      'Requirement discovery and technical framing',
      'Partner-backed feasibility and solution structuring',
      'Phased project preparation',
    ],
  },
  {
    index: 'F',
    title: 'Long-Term Strategic Alliances',
    audience: 'International Groups, EPC Contractors & Infrastructure Developers',
    description:
      'KAVENRIDGE is committed to building enduring cross-border alliances grounded in mutual integrity, transparent capability boundaries, and shared industrial ambition.',
    collaborationScope: [
      'Regional market development collaborations',
      'Consortium and joint-venture exploration',
      'Long-term institutional capability building',
    ],
  },
];

export const ENQUIRY_TYPES = [
  'General Business Enquiry',
  'Strategic Partnership',
  'Investment Discussion',
  'Engineering Collaboration',
  'Supplier / OEM Enquiry',
  'Project Discussion',
  'Other',
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];
