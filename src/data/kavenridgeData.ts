export interface BusinessSector {
  id: string;
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  introduction: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  strategicObjectives: string[];
  relevantTechnologies: string[];
  plannedServices: string[];
  industryRelevance: string;
  capabilityStatus: string;
}

export interface SolutionArea {
  index: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  scopeNote: string;
  technicalFocus: string[];
  targetApplications: string[];
}

export interface ApproachStage {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface InsightArticle {
  slug: string;
  title: string;
  category: InsightCategory;
  publishedAt: string;
  readTime: string;
  author: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: string[];
}

export type InsightCategory =
  | 'Energy & Power'
  | 'Electrical Engineering'
  | 'Renewable Energy'
  | 'Industrial Automation'
  | 'Infrastructure'
  | 'Industrial Technology'
  | 'Engineering Developments';

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  'Energy & Power',
  'Electrical Engineering',
  'Renewable Energy',
  'Industrial Automation',
  'Infrastructure',
  'Industrial Technology',
  'Engineering Developments',
];

export const VERIFIED_CONTACT = {
  email: 'kavenridge.group@gmail.com',
  brandName: 'KAVENRIDGE GROUP OF INDUSTRIES',
  shortName: 'KAVENRIDGE',
  tagline: 'Engineering Strength. Global Progress.',
  positioning: 'Engineering | Energy | Power | Infrastructure | Industrial Technologies',
} as const;

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_kavenridge_grid_1797605791634.jpg',
  alt: 'High-voltage electrical substation and industrial power infrastructure complex at twilight',
};

export const BUSINESS_SECTORS: BusinessSector[] = [
  {
    id: 'electrical-engineering',
    index: '01',
    slug: 'electrical-engineering-power-solutions',
    title: 'Electrical Engineering & Power Solutions',
    shortTitle: 'Electrical & Power',
    summary:
      'Foundational electrical engineering, power distribution architecture, substation design coordination, and resilient grid infrastructure.',
    introduction:
      'Electrical Engineering & Power Solutions anchors KAVENRIDGE’s long-term industrial strategy. As an emerging engineering group, we are building technical frameworks and partner alliances focused on dependable power distribution, substation systems, and high-integrity electrical infrastructure.',
    image: '/src/assets/images/sector_electrical_power_1797605793131.jpg',
    imageAlt: 'High-voltage substation power transformers and porcelain switchgear insulators at blue hour',
    strategicObjectives: [
      'Establish disciplined engineering standards for medium- and high-voltage power distribution architecture.',
      'Develop strategic alliances with certified equipment manufacturers and specialized electrical engineering teams.',
      'Prepare structured technical capabilities supporting industrial power continuity and lifecycle reliability.',
    ],
    relevantTechnologies: [
      'Medium- and high-voltage switchgear architectures',
      'Substation protection, relay coordination, and grounding systems',
      'Power transformer specification and thermal monitoring',
      'Industrial power quality and harmonic mitigation systems',
    ],
    plannedServices: [
      'Electrical system engineering studies and load flow coordination',
      'Power distribution planning for industrial facilities',
      'Substation engineering coordination and technical specification',
      'Preventive electrical maintenance frameworks and asset reliability planning',
    ],
    industryRelevance:
      'Industrial facilities, utility corridors, and commercial developments require disciplined electrical infrastructure capable of sustaining continuous loads safely while adapting to evolving grid standards.',
    capabilityStatus:
      'Emerging Capability — Currently structuring technical partnerships, engineering standards, and early-stage advisory discussions.',
  },
  {
    id: 'energy-renewable',
    index: '02',
    slug: 'energy-renewable-solutions',
    title: 'Energy & Renewable Solutions',
    shortTitle: 'Energy & Renewables',
    summary:
      'Solar generation systems, clean energy integration, and forward-looking renewable power infrastructure tailored for industrial resilience.',
    introduction:
      'Energy & Renewable Solutions reflects KAVENRIDGE’s commitment to practical decarbonization and reliable clean power generation. We are actively evaluating utility-scale and commercial-industrial solar frameworks alongside grid-compatible renewable architectures.',
    image: '/src/assets/images/sector_renewable_solar_1797605793451.jpg',
    imageAlt: 'Utility-scale monocrystalline solar photovoltaic installation on anodized steel racking',
    strategicObjectives: [
      'Evaluate scalable solar photovoltaic and hybrid clean energy deployment models for industrial demand.',
      'Foster technology collaborations with Tier-1 solar, inverter, and energy storage engineering partners.',
      'Align future energy development initiatives with bankable technical feasibility and environmental stewardship.',
    ],
    relevantTechnologies: [
      'Utility-scale and industrial rooftop photovoltaic arrays',
      'Grid-forming and hybrid power conversion inverters',
      'Battery energy storage system (BESS) integration concepts',
      'Solar resource assessment and yield modeling architectures',
    ],
    plannedServices: [
      'Renewable energy feasibility and site-level technical scoping',
      'Solar PV system architecture and balance-of-plant planning',
      'Hybrid industrial microgrid integration frameworks',
      'Long-term renewable asset performance coordination',
    ],
    industryRelevance:
      'Energy-intensive industries increasingly seek stable, cost-predictable power supply pathways that reduce emissions intensity without compromising operational uptime.',
    capabilityStatus:
      'Developing Focus — Actively engaging technology suppliers, project developers, and institutional energy partners.',
  },
  {
    id: 'industrial-automation',
    index: '03',
    slug: 'industrial-automation-control-systems',
    title: 'Industrial Automation & Control Systems',
    shortTitle: 'Industrial Automation',
    summary:
      'Precision process control, industrial control panel engineering, PLC/SCADA architectures, and disciplined plant automation.',
    introduction:
      'Industrial Automation & Control Systems bridges physical machinery with deterministic operational control. KAVENRIDGE is structuring capabilities around structured control panel engineering, industrial instrumentation, and scalable process automation architectures.',
    image: '/src/assets/images/sector_automation_control_1797605794217.jpg',
    imageAlt: 'Modern industrial automation floor with brushed-steel control cabinets and automated assembly systems',
    strategicObjectives: [
      'Build technical readiness in industrial control cabinet design, safety interlocks, and deterministic automation.',
      'Develop vendor-agnostic system integration frameworks covering PLC, SCADA, and industrial telemetry.',
      'Promote operational safety, cybersecurity hygiene, and maintainable control documentation across industrial sites.',
    ],
    relevantTechnologies: [
      'Programmable Logic Controllers (PLC) and Distributed Control Systems (DCS)',
      'SCADA supervision and Human-Machine Interface (HMI) architectures',
      'Low-voltage motor control centers (MCC) and custom control panels',
      'Industrial fieldbus, OPC UA, and segmented OT network topologies',
    ],
    plannedServices: [
      'Electrical control panel architecture and schematic engineering',
      'Industrial process control modernization planning',
      'Instrumentation and sensor integration scoping',
      'Safety-instrumented system coordination and commissioning support',
    ],
    industryRelevance:
      'Modern manufacturing and process facilities depend on repeatable, fault-tolerant control layers to achieve consistent quality, operator safety, and energy efficiency.',
    capabilityStatus:
      'Emerging Capability — Building integration standards and strategic engineering alliances prior to commercial project execution.',
  },
  {
    id: 'infrastructure-engineering',
    index: '04',
    slug: 'infrastructure-industrial-engineering',
    title: 'Infrastructure & Industrial Engineering',
    shortTitle: 'Infrastructure Engineering',
    summary:
      'Technical coordination, industrial facility planning, and multidisciplinary engineering support for foundational infrastructure.',
    introduction:
      'Infrastructure & Industrial Engineering addresses the physical and technical backbone required for durable industrial operations. KAVENRIDGE aims to participate in disciplined engineering planning, technical coordination, and structured infrastructure development.',
    image: '/src/assets/images/sector_industrial_infrastructure_1797605792914.jpg',
    imageAlt: 'Contemporary heavy industrial engineering complex facade of dark steel cladding and concrete',
    strategicObjectives: [
      'Establish multidisciplinary technical coordination methods connecting electrical, mechanical, and civil interfaces.',
      'Support rigorous pre-engineering assessments, technical documentation, and constructability reviews.',
      'Position KAVENRIDGE as a disciplined long-term participant in industrial and energy infrastructure development.',
    ],
    relevantTechnologies: [
      'Multidisciplinary CAD/BIM technical coordination workflows',
      'Industrial utility corridor and balance-of-plant planning',
      'Structured engineering quality assurance and technical governance',
      'Lifecycle maintainability and industrial asset design standards',
    ],
    plannedServices: [
      'Industrial facility technical planning and utility integration',
      'Cross-disciplinary engineering coordination and specification review',
      'Infrastructure development scoping and technical due diligence support',
      'Engineering project governance frameworks',
    ],
    industryRelevance:
      'Complex industrial developments frequently face schedule and cost friction at the boundaries between civil works, electrical power, and process systems; disciplined coordination resolves those risks early.',
    capabilityStatus:
      'Developing Focus — Structured around future multidisciplinary engineering partnerships and advisory readiness.',
  },
  {
    id: 'industrial-technologies',
    index: '05',
    slug: 'industrial-technologies',
    title: 'Industrial Technologies',
    shortTitle: 'Industrial Technologies',
    summary:
      'Integration of modern industrial equipment, technical systems, and international technology partnerships for resilient operations.',
    introduction:
      'Industrial Technologies focuses on identifying, evaluating, and integrating proven modern industrial hardware and technical systems. KAVENRIDGE seeks selective technology partnerships that bring verifiable engineering value to industrial enterprises.',
    image: '/src/assets/images/hero_kavenridge_grid_1797605791634.jpg',
    imageAlt: 'Modern industrial engineering facility and power control wing integrated into grid infrastructure',
    imagePosition: 'object-[76%_50%]',
    strategicObjectives: [
      'Curate technical partnerships with specialized industrial equipment and engineering technology manufacturers.',
      'Evaluate practical industrial digitalization, condition monitoring, and hardware-software integration.',
      'Bridge international engineering technology providers with emerging industrial infrastructure needs.',
    ],
    relevantTechnologies: [
      'Industrial condition monitoring and predictive diagnostics hardware',
      'Precision industrial instrumentation and metering technologies',
      'Modular industrial equipment assemblies and technical subsystems',
      'Secure industrial edge telemetry and OT-aligned interfaces',
    ],
    plannedServices: [
      'Industrial technology evaluation and technical fit assessment',
      'Equipment specification and system integration coordination',
      'International technology partnership facilitation',
      'Technical deployment planning for industrial upgrades',
    ],
    industryRelevance:
      'Industrial operators require vetted, field-proven technologies rather than experimental complexity; disciplined integration ensures reliability under demanding operating conditions.',
    capabilityStatus:
      'Emerging Capability — Actively welcoming technology manufacturers and OEM partners for strategic dialogue.',
  },
  {
    id: 'energy-management',
    index: '06',
    slug: 'energy-management-solutions',
    title: 'Energy Management Solutions',
    shortTitle: 'Energy Management',
    summary:
      'Energy monitoring architectures, power optimization frameworks, and disciplined efficiency practices across industrial operations.',
    introduction:
      'Energy Management Solutions centers on visibility, measurement, and structural efficiency across electrical and thermal loads. KAVENRIDGE is designing modular frameworks to help future industrial partners understand consumption patterns and optimize power utilization.',
    image: '/src/assets/images/sector_energy_management_1797605793759.jpg',
    imageAlt: 'Industrial engineering control room and power monitoring instrumentation consoles',
    strategicObjectives: [
      'Define structured power metering and sub-metering frameworks aligned with international energy management principles.',
      'Identify practical load optimization, power factor correction, and waste-reduction pathways.',
      'Support long-term industrial sustainability goals with measurable, engineering-led energy metrics.',
    ],
    relevantTechnologies: [
      'Revenue-grade power quality analyzers and digital sub-metering',
      'Enterprise energy monitoring dashboards and SCADA energy modules',
      'Automated power factor correction and harmonic filtering systems',
      'ISO 50001-aligned energy baseline and verification methodologies',
    ],
    plannedServices: [
      'Industrial energy auditing and load profile assessment frameworks',
      'Power monitoring system architecture and metering specifications',
      'Power factor and electrical loss optimization scoping',
      'Continuous energy performance governance planning',
    ],
    industryRelevance:
      'Electrical energy often represents one of the largest controllable operating expenses in industry; structured measurement is the prerequisite for durable cost and emissions reductions.',
    capabilityStatus:
      'Developing Focus — Formulating technical monitoring blueprints and strategic partner frameworks.',
  },
];

export const CORE_PRINCIPLES = [
  {
    index: '01',
    title: 'Engineering Excellence',
    description:
      'Every technical initiative begins with rigorous first-principles engineering, disciplined documentation, and verifiable performance standards.',
  },
  {
    index: '02',
    title: 'Technical Integrity',
    description:
      'We represent our capabilities honestly, specify technologies objectively, and never compromise safety or engineering truth for short-term expedience.',
  },
  {
    index: '03',
    title: 'Quality & Reliability',
    description:
      'Industrial systems must endure demanding operating environments. We prioritize component longevity, maintainability, and fault resilience.',
  },
  {
    index: '04',
    title: 'Innovation & Technology',
    description:
      'We adopt proven modern automation, power electronics, and digital monitoring where they deliver measurable operational value.',
  },
  {
    index: '05',
    title: 'Strategic Partnerships',
    description:
      'Durable industrial capability is built collaboratively alongside specialized manufacturers, engineering leaders, and institutional partners.',
  },
  {
    index: '06',
    title: 'Sustainable Development',
    description:
      'Efficiency, grid resilience, and clean energy integration are treated as core engineering responsibilities rather than secondary considerations.',
  },
];

export const SOLUTION_AREAS: SolutionArea[] = [
  {
    index: '01',
    slug: 'power-electrical-systems',
    title: 'Power & Electrical Systems',
    category: 'Power Infrastructure',
    summary:
      'Structured architectural planning and engineering frameworks for industrial power distribution, transformer integration, and substation coordination.',
    scopeNote: 'Planned engineering capability — available for early technical scoping and partnership discussions.',
    technicalFocus: [
      'Medium- and high-voltage distribution architecture',
      'Substation layout coordination and protection studies',
      'Backup power, switchgear, and grounding design alignment',
    ],
    targetApplications: ['Industrial parks', 'Manufacturing facilities', 'Grid interconnection corridors'],
  },
  {
    index: '02',
    slug: 'energy-renewable-infrastructure',
    title: 'Energy & Renewable Infrastructure',
    category: 'Clean Energy',
    summary:
      'Scalable solar photovoltaic and hybrid clean-energy integration models designed to strengthen industrial energy security and reduce carbon intensity.',
    scopeNote: 'Developing capability — engaging renewable OEMs, EPC partners, and industrial energy stakeholders.',
    technicalFocus: [
      'Commercial and utility-scale solar PV architecture',
      'Hybrid inverter and storage feasibility coordination',
      'Balance-of-plant electrical integration',
    ],
    targetApplications: ['Industrial self-consumption plants', 'Solar generation sites', 'Microgrid corridors'],
  },
  {
    index: '03',
    slug: 'industrial-automation',
    title: 'Industrial Automation',
    category: 'Automation & Control',
    summary:
      'Deterministic PLC, SCADA, and control panel engineering concepts engineered to improve process repeatability, visibility, and operator safety.',
    scopeNote: 'Planned integration capability — open to technical collaboration and OEM alliance formation.',
    technicalFocus: [
      'Custom electrical control cabinet and MCC engineering',
      'PLC/SCADA control logic and HMI standardization',
      'Industrial instrumentation and process interlocks',
    ],
    targetApplications: ['Process manufacturing', 'Material handling systems', 'Utility automation'],
  },
  {
    index: '04',
    slug: 'electrical-installation-maintenance',
    title: 'Electrical Installation & Maintenance',
    category: 'Lifecycle Reliability',
    summary:
      'Disciplined frameworks for structured electrical installation oversight, preventive inspection programs, and lifecycle asset maintenance.',
    scopeNote: 'Future operational framework — currently establishing safety protocols and qualified partner networks.',
    technicalFocus: [
      'Preventive and condition-based electrical maintenance planning',
      'Switchgear inspection and thermal diagnostic protocols',
      'Installation quality verification and commissioning checklists',
    ],
    targetApplications: ['Heavy industrial plants', 'Substation assets', 'Commercial power rooms'],
  },
  {
    index: '05',
    slug: 'engineering-technical-services',
    title: 'Engineering & Technical Services',
    category: 'Advisory & Coordination',
    summary:
      'Multidisciplinary technical planning, feasibility reviews, and engineering coordination connecting complex electrical and industrial infrastructure interfaces.',
    scopeNote: 'Active foundational focus — supporting initial technical dialogues and feasibility evaluations.',
    technicalFocus: [
      'Technical feasibility studies and specification drafting',
      'Vendor technical evaluation and interface coordination',
      'Engineering documentation and quality governance',
    ],
    targetApplications: ['Capital infrastructure planning', 'Industrial expansion programs', 'Technology rollouts'],
  },
  {
    index: '06',
    slug: 'energy-management',
    title: 'Energy Management',
    category: 'Efficiency & Monitoring',
    summary:
      'Measurement-driven power monitoring, load analysis, and energy optimization frameworks aimed at lowering electrical losses and operating waste.',
    scopeNote: 'Developing solution architecture — structured for future commercial deployment.',
    technicalFocus: [
      'Digital sub-metering and power quality diagnostics',
      'Power factor correction and harmonic suppression',
      'Demand profiling and continuous energy reporting',
    ],
    targetApplications: ['Multi-line factories', 'Energy-intensive processing', 'Institutional campuses'],
  },
  {
    index: '07',
    slug: 'industrial-technology-integration',
    title: 'Industrial Technology Integration',
    category: 'Systems Integration',
    summary:
      'Selective adoption and integration of proven modern industrial hardware, telemetry, and operational technologies alongside global OEM partners.',
    scopeNote: 'Active partnership focus — welcoming technology manufacturers and specialized engineering vendors.',
    technicalFocus: [
      'Equipment evaluation and technical compatibility verification',
      'Modular subsystem integration into existing facilities',
      'OT-safe industrial telemetry and condition monitoring',
    ],
    targetApplications: ['Modernized production lines', 'Energy infrastructure nodes', 'Industrial equipment OEMs'],
  },
];

export const APPROACH_STAGES: ApproachStage[] = [
  {
    index: '01',
    title: 'Understanding Requirements',
    summary:
      'Every engagement begins with structured listening: defining operational objectives, load profiles, site constraints, regulatory boundaries, and long-term capital priorities before proposing any technical architecture.',
    deliverables: [
      'Operational and load requirement brief',
      'Boundary and constraint identification',
      'Stakeholder alignment on performance objectives',
    ],
  },
  {
    index: '02',
    title: 'Engineering Assessment',
    summary:
      'We intend to evaluate existing infrastructure, grid conditions, environmental parameters, and technical feasibility objectively—identifying hidden bottlenecks and interface risks early.',
    deliverables: [
      'Technical feasibility and risk matrix',
      'Interface assessment across electrical and civil scopes',
      'Preliminary equipment and capacity benchmarks',
    ],
  },
  {
    index: '03',
    title: 'Technical Planning',
    summary:
      'Clear engineering specifications, single-line architectures, control philosophies, and realistic execution sequencing form the blueprint prior to procurement or field mobilization.',
    deliverables: [
      'Structured system architecture and specifications',
      'Procurement and partner qualification criteria',
      'Phased execution and commissioning roadmap',
    ],
  },
  {
    index: '04',
    title: 'Solution Development',
    summary:
      'Working in disciplined coordination with qualified manufacturers and technical specialists, solutions are assembled to prioritize maintainability, standardization, and long-term spare-parts availability.',
    deliverables: [
      'Coordinated engineering packages and schematics',
      'Factory acceptance and pre-delivery verification criteria',
      'Integrated documentation and operator training plans',
    ],
  },
  {
    index: '05',
    title: 'Quality & Safety Considerations',
    summary:
      'Electrical safety, lockout/tagout discipline, protection coordination, and compliance with applicable international codes remain non-negotiable across every stage of design and future execution.',
    deliverables: [
      'Safety-by-design hazard review',
      'Quality assurance inspection checkpoints',
      'Protection coordination and arc-flash awareness',
    ],
  },
  {
    index: '06',
    title: 'Strategic Execution',
    summary:
      'Execution is planned around transparent accountability, milestone verification, and coordinated commissioning so systems transition smoothly into reliable operation.',
    deliverables: [
      'Milestone-based technical supervision framework',
      'Structured testing and commissioning protocols',
      'Formal handover and as-built documentation',
    ],
  },
  {
    index: '07',
    title: 'Continuous Improvement',
    summary:
      'Industrial systems evolve over decades. Post-deployment monitoring, preventive maintenance feedback, and energy performance reviews drive sustained operational resilience.',
    deliverables: [
      'Operational feedback and reliability review cycles',
      'Preventive maintenance optimization',
      'Lifecycle upgrade and efficiency roadmaps',
    ],
  },
];

export const INITIAL_INSIGHTS: InsightArticle[] = [
  {
    slug: 'designing-resilient-industrial-power-distribution',
    title: 'Designing Resilient Industrial Power Distribution for Evolving Grid Demands',
    category: 'Electrical Engineering',
    publishedAt: '2026-11-12',
    readTime: '5 min read',
    author: 'KAVENRIDGE Technical Research',
    excerpt:
      'Why selectivity, thermal margin, and modular switchgear topology determine long-term industrial power reliability more than peak capacity ratings alone.',
    image: '/src/assets/images/sector_electrical_power_1797605793131.jpg',
    imageAlt: 'High-voltage electrical substation transformers and switchgear architecture',
    body: [
      'Industrial power infrastructure is frequently specified around nominal steady-state demand, yet operational disruptions almost always arise during transient events: motor starts, harmonic distortion from variable-frequency drives, utility voltage sags, or localized feeder faults.',
      'Designing resilient distribution architecture requires treating selectivity and fault isolation as foundational parameters rather than late-stage compliance checks. Properly coordinated protection relays ensure that an isolated downstream fault clears within milliseconds without cascading into an upstream plant blackout.',
      'Equally important is thermal and spatial margin inside switchgear rooms and substation yards. Ambient temperature spikes, future load expansion, and safe maintenance clearances all benefit from conservative busbar sizing and modular feeder bays.',
      'As KAVENRIDGE develops its electrical engineering frameworks, our technical philosophy emphasizes clear single-line documentation, maintainable equipment standards, and disciplined protection coordination from the earliest feasibility stage.',
    ],
  },
  {
    slug: 'utility-solar-and-industrial-grid-stability',
    title: 'Integrating Utility-Scale Solar Generation with Industrial Load Profiles',
    category: 'Renewable Energy',
    publishedAt: '2026-10-28',
    readTime: '6 min read',
    author: 'KAVENRIDGE Energy Systems Desk',
    excerpt:
      'Addressing intermittency, inverter reactive power capability, and balance-of-plant engineering when pairing solar generation with heavy industrial loads.',
    image: '/src/assets/images/sector_renewable_solar_1797605793451.jpg',
    imageAlt: 'Utility-scale solar photovoltaic array mounted on silver anodized racking',
    body: [
      'Renewable energy adoption in industrial environments succeeds when generation assets are engineered as integral components of the facility’s electrical network rather than isolated bolt-on installations.',
      'Solar photovoltaic output peaks around solar noon, whereas industrial shift schedules, thermal processes, and continuous production lines often exhibit distinct morning and evening demand curves. Bridging that gap requires careful load-curve analysis, smart inverter reactive power control, and—where economically justified—targeted energy storage buffering.',
      'From a balance-of-plant perspective, DC combiner protection, inverter thermal derating in high-ambient climates, and medium-voltage step-up transformer coordination dictate lifetime energy yield just as strongly as module efficiency.',
      'Through our Energy & Renewable Solutions pillar, KAVENRIDGE evaluates renewable architectures through an engineering-first lens focused on grid compatibility, predictable lifecycle performance, and realistic integration.',
    ],
  },
  {
    slug: 'deterministic-ot-architecture-in-industrial-automation',
    title: 'Deterministic Control and OT Hygiene in Modern Industrial Automation',
    category: 'Industrial Automation',
    publishedAt: '2026-10-09',
    readTime: '5 min read',
    author: 'KAVENRIDGE Automation & Controls Group',
    excerpt:
      'Balancing real-time PLC determinism with secure operational telemetry and clean control panel architecture across industrial plants.',
    image: '/src/assets/images/sector_automation_control_1797605794217.jpg',
    imageAlt: 'Brushed-steel industrial automation control cabinets and assembly line',
    body: [
      'As manufacturing and utility plants connect more sensors, drives, and supervisory platforms, the boundary between deterministic machine control and enterprise data networks demands rigorous architectural separation.',
      'Control systems must remain predictable regardless of upstream network latency. Safety interlocks, emergency stop circuits, and primary protection loops belong in dedicated hardware or safety-rated PLC logic—never dependent on non-deterministic software layers.',
      'Inside the control cabinet itself, disciplined wire numbering, segregated power and signal raceways, clear thermal dissipation design, and standardized I/O documentation dramatically reduce commissioning time and troubleshooting risk over a facility’s operating life.',
      'KAVENRIDGE’s automation framework prioritizes clean electrical control engineering paired with segmented, auditable operational technology practices.',
    ],
  },
  {
    slug: 'power-quality-and-submetering-foundations',
    title: 'Sub-Metering and Power Quality Diagnostics as the Basis of Energy Management',
    category: 'Energy & Power',
    publishedAt: '2026-09-21',
    readTime: '4 min read',
    author: 'KAVENRIDGE Energy Management Research',
    excerpt:
      'How granular feeder-level metering and harmonic analysis transform abstract energy targets into actionable engineering interventions.',
    image: '/src/assets/images/sector_energy_management_1797605793759.jpg',
    imageAlt: 'Industrial engineering control room and power monitoring instrumentation consoles',
    body: [
      'Aggregate utility billing provides neither the temporal resolution nor the circuit-level visibility required to manage industrial energy performance effectively.',
      'By deploying revenue-grade sub-metering across major distribution feeders, compressed air systems, HVAC chillers, and primary process lines, engineering teams can separate base-load consumption from production-correlated demand and pinpoint idle waste.',
      'Simultaneously, monitoring power factor, voltage unbalance, and total harmonic distortion protects transformers and motors from premature thermal stress while avoiding utility power-factor penalties.',
      'Measurement is not an end in itself—it is the engineering foundation that validates every subsequent efficiency capital decision.',
    ],
  },
  {
    slug: 'multidisciplinary-coordination-in-industrial-infrastructure',
    title: 'Resolving Interface Risk in Heavy Industrial Infrastructure Development',
    category: 'Infrastructure',
    publishedAt: '2026-09-04',
    readTime: '5 min read',
    author: 'KAVENRIDGE Infrastructure Planning',
    excerpt:
      'Why early alignment across civil foundations, underground electrical duct banks, and process utilities prevents costly field rework.',
    image: '/src/assets/images/sector_industrial_infrastructure_1797605792914.jpg',
    imageAlt: 'Architectural concrete and dark steel industrial engineering facility facade',
    body: [
      'In capital industrial projects, technical failures rarely occur inside a single well-defined discipline; they emerge at the boundaries where civil structures, electrical raceways, mechanical piping, and automation conduits intersect.',
      'Underground cable trenches, transformer bunds, crane clearances, and control room cable trays require coordinated design reviews well before civil concrete is poured. Late modifications in the field multiply costs and erode structural integrity.',
      'Establishing unified technical documentation standards and structured cross-disciplinary review gates early in project planning creates predictable schedules and cleaner long-term facility maintainability.',
    ],
  },
  {
    slug: 'evaluating-industrial-technology-for-long-lifecycle-assets',
    title: 'Evaluating Industrial Technologies for Multi-Decade Operational Lifecycles',
    category: 'Industrial Technology',
    publishedAt: '2026-08-19',
    readTime: '4 min read',
    author: 'KAVENRIDGE Technology Strategy',
    excerpt:
      'Criteria for selecting field-proven industrial hardware, diagnostic sensors, and open communication protocols that outlast short software cycles.',
    image: '/src/assets/images/hero_kavenridge_grid_1797605791634.jpg',
    imageAlt: 'Modern electrical infrastructure and industrial control building at dusk',
    body: [
      'Consumer technology moves on two-year replacement cycles; industrial power and infrastructure assets are expected to operate reliably for twenty to thirty years.',
      'When evaluating new industrial technologies—whether condition-monitoring sensors, digital protection relays, or modular automation subsystems—engineers must scrutinize protocol openness, spare-parts continuity, environmental ingress ratings, and backward compatibility.',
      'KAVENRIDGE’s technology partnership model favors proven, standards-based industrial architectures that strengthen reliability without locking facilities into fragile proprietary ecosystems.',
    ],
  },
  {
    slug: 'engineering-governance-for-emerging-industrial-groups',
    title: 'Building Engineering Governance Before Scale: A Discipline-First Model',
    category: 'Engineering Developments',
    publishedAt: '2026-08-02',
    readTime: '4 min read',
    author: 'Office of Corporate Strategy, KAVENRIDGE',
    excerpt:
      'How emerging industrial organizations establish technical standards, safety culture, and partner accountability from day one.',
    image: '/src/assets/images/sector_electrical_power_1797605793131.jpg',
    imageAlt: 'Precision high-voltage substation yard and steel gantries',
    body: [
      'Credibility in heavy engineering and power infrastructure is earned through consistency, technical candor, and rigorous standards—not hurried expansion.',
      'For an emerging industrial group, establishing clear engineering governance early means defining how technical requirements are documented, how partner capabilities are vetted, how safety considerations are embedded into specifications, and how transparent communication is maintained with every stakeholder.',
      'KAVENRIDGE GROUP OF INDUSTRIES is intentionally structuring these foundational disciplines first, preparing a resilient platform for sustainable international growth.',
    ],
  },
];

export const ABOUT_SECTIONS = [
  {
    index: '01',
    title: 'Company Overview',
    paragraphs: [
      'KAVENRIDGE GROUP OF INDUSTRIES is an emerging engineering and industrial group structured around strategic interests in electrical engineering, power solutions, energy, renewable technologies, industrial automation, infrastructure, and industrial technologies.',
      'Established with a long-term international outlook, the group is focused on building disciplined technical frameworks, strategic industry alliances, and foundational capabilities capable of supporting modern industrial progress.',
    ],
  },
  {
    index: '02',
    title: 'Who We Are',
    paragraphs: [
      'We are an engineering-led industrial organization in its formative growth phase. Rather than overstating scale, we operate with technical clarity, disciplined planning, and respect for the rigor required in power and industrial systems.',
      'Our team and strategic advisors are focused on aligning engineering capability, vetted technology partnerships, and institutional governance to serve future industrial and infrastructure opportunities responsibly.',
    ],
  },
  {
    index: '03',
    title: 'Our Vision',
    paragraphs: [
      'To develop into a respected, internationally oriented engineering and industrial group recognized for technical integrity, resilient infrastructure thinking, and lasting industrial value.',
    ],
  },
  {
    index: '04',
    title: 'Our Mission',
    paragraphs: [
      'To build meaningful industrial capabilities across electrical power, clean energy, automation, and infrastructure through rigorous engineering standards, reliable technologies, and principled strategic partnerships.',
    ],
  },
  {
    index: '05',
    title: 'Our Philosophy',
    paragraphs: [
      'Industrial progress depends on fundamentals that endure: sound engineering calculations, appropriate technology selection, safe execution, and honest communication. We value precision over spectacle and durability over short-term expedience.',
    ],
  },
  {
    index: '06',
    title: 'Core Principles',
    paragraphs: [
      'Every decision across KAVENRIDGE is guided by six core principles: Engineering Excellence, Technical Integrity, Quality & Reliability, Innovation & Technology, Strategic Partnerships, and Sustainable Development.',
    ],
  },
  {
    index: '07',
    title: 'Strategic Direction',
    paragraphs: [
      'Our strategic roadmap prioritizes selective capability building across six interconnected industrial sectors, formation of alliances with specialized manufacturers and engineering professionals, and structured preparation for future project delivery.',
    ],
  },
  {
    index: '08',
    title: 'Commitment to Quality',
    paragraphs: [
      'Quality in engineering begins before procurement or installation—it is embedded in clear specifications, traceable documentation, safety-conscious design, and objective technical verification.',
    ],
  },
  {
    index: '09',
    title: 'Long-Term Ambition',
    paragraphs: [
      'KAVENRIDGE is building for multi-decade relevance. Our ambition is to contribute substantively to power reliability, industrial modernization, and sustainable energy infrastructure across international markets as our operational footprint matures.',
    ],
  },
];
