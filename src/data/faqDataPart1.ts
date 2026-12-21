import type {FaqItem} from './faqTypes';

export const FAQ_ITEMS_PART_1: FaqItem[] = [
  // 1. General Company Information (6)
  {
    id: 'gen-1',
    category: 'general-company',
    question: 'What is KAVENRIDGE GROUP OF INDUSTRIES?',
    answer:
      'KAVENRIDGE GROUP OF INDUSTRIES is an emerging international engineering, energy, and industrial business group founded by Farhan Faiz. It is structured across five interconnected divisions covering electrical engineering and power systems, renewable energy and solar solutions, industrial automation and control systems, industrial infrastructure and engineering, and energy management and technical services.',
    relatedIds: ['gen-2', 'id-1', 'lead-1'],
  },
  {
    id: 'gen-2',
    category: 'general-company',
    question: "What is KAVENRIDGE's current stage of development?",
    answer:
      'KAVENRIDGE is an emerging enterprise building foundational engineering frameworks, supplier channels, and strategic alliances. The organization explicitly distinguishes planned capabilities and technical collaborations under development from completed commercial delivery.',
    relatedIds: ['gen-1', 'eng-6', 'part-1'],
  },
  {
    id: 'gen-3',
    category: 'general-company',
    question: 'What are the five core business divisions of KAVENRIDGE?',
    answer:
      'The five divisions are: (1) Electrical Engineering & Power Systems, (2) Renewable Energy & Solar Solutions, (3) Industrial Automation & Control Systems, (4) Industrial Infrastructure & Engineering, and (5) Energy Management & Technical Services.',
    relatedIds: ['elec-1', 'sol-1', 'auto-1'],
  },
  {
    id: 'gen-4',
    category: 'general-company',
    question: 'Does KAVENRIDGE claim completed industrial projects, clients, or awards on this website?',
    answer:
      'No. Under our strict disclosure standards, KAVENRIDGE does not present unverified commercial project histories, client logos, awards, or external certifications. Capabilities described across this corporate platform represent planned frameworks or partnership-aligned technical scopes.',
    relatedIds: ['gen-2', 'id-4', 'lead-4'],
  },
  {
    id: 'gen-5',
    category: 'general-company',
    question: 'Where does KAVENRIDGE plan to engage geographically?',
    answer:
      'KAVENRIDGE is structured with an international orientation, designed to explore cross-border technical collaborations, OEM procurement channels, and project-specific partnerships subject to regional regulatory requirements and partner readiness.',
    relatedIds: ['proj-2', 'part-2', 'cont-3'],
  },
  {
    id: 'gen-6',
    category: 'general-company',
    question: 'How can organizations verify official KAVENRIDGE communications?',
    answer:
      'Official communications are published solely through our official business email (kavenridge.group@gmail.com), official YouTube channel (@kavenridge_group), official X profile (@KavenridgeGroup), and KAVENRIDGE’s official corporate web platform.',
    relatedIds: ['cont-1', 'legal-5', 'gen-1'],
  },

  // 2. Corporate Identity & Vision (6)
  {
    id: 'id-1',
    category: 'corporate-identity',
    question: "What does the tagline 'Engineering Strength. Global Progress.' represent?",
    answer:
      "It reflects KAVENRIDGE's core conviction that dependable physical infrastructure, safe electrical power networks, and clean-energy systems must rest on disciplined engineering fundamentals before scaling internationally.",
    relatedIds: ['id-2', 'id-3', 'gen-1'],
  },
  {
    id: 'id-2',
    category: 'corporate-identity',
    question: 'What is the long-term vision of KAVENRIDGE GROUP OF INDUSTRIES?',
    answer:
      'Our vision is to develop into an internationally trusted engineering and industrial group recognized for technical integrity, clean-energy readiness, resilient power infrastructure planning, and transparent corporate governance.',
    relatedIds: ['id-1', 'id-3', 'part-1'],
  },
  {
    id: 'id-3',
    category: 'corporate-identity',
    question: "What is KAVENRIDGE's corporate mission?",
    answer:
      'Our mission is to build durable industrial and engineering frameworks through rigorous planning, responsible technology adoption, workplace safety discipline, and accountable alliances with OEMs, EPC firms, engineers, and strategic investors.',
    relatedIds: ['id-2', 'eng-1', 'oem-1'],
  },
  {
    id: 'id-4',
    category: 'corporate-identity',
    question: 'What core values guide KAVENRIDGE decisions?',
    answer:
      'Six principles govern every engagement: Integrity, Engineering Excellence, Innovation, Responsibility, Collaboration, and Long-Term Thinking.',
    relatedIds: ['gen-4', 'id-3', 'lead-4'],
  },
  {
    id: 'id-5',
    category: 'corporate-identity',
    question: "Why is KAVENRIDGE's visual identity built around Navy, Metallic Silver, and Graphite?",
    answer:
      "Midnight Navy, Deep Corporate Navy, Metallic Silver, Graphite, and White communicate industrial seriousness, structural precision, and engineering clarity, anchored by our geometric 'K' architectural emblem.",
    relatedIds: ['id-1', 'legal-3', 'gen-6'],
  },
  {
    id: 'id-6',
    category: 'corporate-identity',
    question: 'Where can I watch the official corporate introduction film?',
    answer:
      'You can visit the dedicated Corporate Film page (/corporate-film) from the website footer to watch or access the official KAVENRIDGE corporate film, or visit our official YouTube (@kavenridge_group) and X (@KavenridgeGroup) channels.',
    relatedIds: ['gen-6', 'cont-5', 'legal-6'],
  },

  // 3. Founder & Leadership (6)
  {
    id: 'lead-1',
    category: 'founder-leadership',
    question: 'Who is the Founder and CEO of KAVENRIDGE GROUP OF INDUSTRIES?',
    answer:
      'KAVENRIDGE GROUP OF INDUSTRIES was founded by Farhan Faiz, who serves as Founder & Chief Executive Officer, overseeing corporate architecture, strategic vision, engineering division structuring, and partner development.',
    relatedIds: ['lead-2', 'lead-4', 'gen-1'],
  },
  {
    id: 'lead-2',
    category: 'founder-leadership',
    question: 'Why are additional directors or practice heads not listed yet?',
    answer:
      "Under KAVENRIDGE's corporate disclosure standard, only confirmed executive leadership is published on our official platforms. Additional directors, engineering officers, and advisory members will be announced solely upon formal appointment.",
    relatedIds: ['lead-1', 'lead-4', 'car-1'],
  },
  {
    id: 'lead-3',
    category: 'founder-leadership',
    question: 'How can institutional or strategic partners initiate executive-level discussions?',
    answer:
      "Organizations seeking corporate communication or strategic alignment with Founder & CEO Farhan Faiz may submit an enquiry via the Contact page (/contact) under 'Strategic Partnership' or 'Investment Discussion', or write directly to kavenridge.group@gmail.com.",
    relatedIds: ['cont-1', 'part-1', 'lead-1'],
  },
  {
    id: 'lead-4',
    category: 'founder-leadership',
    question: 'What governance standards does executive leadership emphasize?',
    answer:
      'Leadership prioritizes accurate technical representation, explicit separation of planned scope from completed work, transparent vendor evaluation, and strict data-minimization across our digital platforms.',
    relatedIds: ['gen-4', 'id-4', 'legal-1'],
  },
  {
    id: 'lead-5',
    category: 'founder-leadership',
    question: 'Does leadership engage with technical advisors and domain specialists?',
    answer:
      'Yes. KAVENRIDGE welcomes dialogue with licensed electrical engineers, solar EPC leads, automation specialists, and industrial advisors to evaluate collaborative project frameworks on an opportunity-by-opportunity basis.',
    relatedIds: ['car-2', 'part-3', 'eng-2'],
  },
  {
    id: 'lead-6',
    category: 'founder-leadership',
    question: 'Are executive updates shared through official channels?',
    answer:
      'Confirmed corporate announcements, media updates, and institutional milestones are shared via our official X (@KavenridgeGroup) and YouTube (@kavenridge_group) channels.',
    relatedIds: ['gen-6', 'cont-5', 'lead-1'],
  },

  // 4. Electrical Engineering (6)
  {
    id: 'elec-1',
    category: 'electrical-engineering',
    question: 'What is the scope of the Electrical Engineering & Power Systems division?',
    answer:
      'This division concentrates on planned electrical distribution frameworks, low- and medium-voltage network architecture, protection selectivity concepts, industrial electrical rooms, and structured equipment specification aligned with qualified partners.',
    relatedIds: ['pow-1', 'elec-2', 'eng-1'],
  },
  {
    id: 'elec-2',
    category: 'electrical-engineering',
    question: 'What electrical services are currently planned rather than active turnkey delivery?',
    answer:
      'Planned services include single-line distribution planning, switchgear technical scoping, fault-isolation philosophy, and industrial feeder design—intended for delivery in collaboration with licensed engineers and approved EPC contractors subject to project requirements.',
    relatedIds: ['elec-1', 'gen-2', 'proj-1'],
  },
  {
    id: 'elec-3',
    category: 'electrical-engineering',
    question: 'How does KAVENRIDGE approach electrical safety in industrial design concepts?',
    answer:
      'Safety is foundational: design philosophies prioritize clear fault isolation zones, lockout/tagout readiness, discrimination between protective relays, and equipment specification consistent with applicable local electrical codes.',
    relatedIds: ['elec-4', 'pow-4', 'eng-3'],
  },
  {
    id: 'elec-4',
    category: 'electrical-engineering',
    question: 'Does KAVENRIDGE supply proprietary switchgear hardware?',
    answer:
      'No. KAVENRIDGE intends to collaborate with established international switchgear and transformer OEMs rather than fabricating proprietary high-voltage breakers, keeping hardware aligned with maintainable vendor ecosystems.',
    relatedIds: ['oem-1', 'pow-3', 'elec-1'],
  },
  {
    id: 'elec-5',
    category: 'electrical-engineering',
    question: 'Can businesses inquire about future electrical load studies or expansions?',
    answer:
      'Yes. Organizations planning industrial plant expansions or new electrical rooms may contact us to discuss project parameters, timeline compatibility, and collaborative engineering availability.',
    relatedIds: ['proj-1', 'cont-2', 'elec-2'],
  },
  {
    id: 'elec-6',
    category: 'electrical-engineering',
    question: 'How do electrical distribution frameworks connect with clean energy and automation?',
    answer:
      'Our five divisions are structured as an integrated ecosystem—linking power distribution with solar generation inputs, motor control centers, sub-metering, and facility utility corridors.',
    relatedIds: ['sol-3', 'ctrl-1', 'em-2'],
  },

  // 5. Power Systems & Substations (6)
  {
    id: 'pow-1',
    category: 'power-systems',
    question: 'What substation and power-system activities is KAVENRIDGE structuring?',
    answer:
      'Planned activities cover medium-voltage industrial substation interface coordination, transformer capacity scoping, feeder bus architecture, and utility interconnection readiness subject to jurisdictional licensing.',
    relatedIds: ['elec-1', 'pow-2', 'pow-5'],
  },
  {
    id: 'pow-2',
    category: 'power-systems',
    question: 'How does KAVENRIDGE plan to coordinate grid interconnection requirements?',
    answer:
      'Where industrial loads or captive renewables connect to utility networks, technical planning is intended to coordinate early with local licensed engineers, utility standards, and certified testing partners.',
    relatedIds: ['pow-1', 'sol-3', 'proj-3'],
  },
  {
    id: 'pow-3',
    category: 'power-systems',
    question: 'What role do transformer and protection OEMs play in power-system architecture?',
    answer:
      'Transformer manufacturers and protection-relay OEMs provide tested hardware, thermal ratings, and commissioning documentation around which KAVENRIDGE aims to structure system integration.',
    relatedIds: ['oem-1', 'oem-2', 'elec-4'],
  },
  {
    id: 'pow-4',
    category: 'power-systems',
    question: 'Why is protection selectivity critical for industrial facilities?',
    answer:
      'Proper protection coordination ensures a fault on one branch trips only the nearest protective device, minimizing downtime across unaffected plant feeders and protecting critical rotating machinery.',
    relatedIds: ['elec-3', 'pow-1', 'em-4'],
  },
  {
    id: 'pow-5',
    category: 'power-systems',
    question: 'Does KAVENRIDGE currently operate utility substations?',
    answer:
      'No. KAVENRIDGE does not own or operate utility substations. All substation and grid-interface initiatives remain planned engineering and partnership-aligned capabilities.',
    relatedIds: ['gen-4', 'pow-1', 'gen-2'],
  },
  {
    id: 'pow-6',
    category: 'power-systems',
    question: 'What documentation is considered essential in power-system planning?',
    answer:
      'Core deliverables in planned engineering engagements include single-line diagrams, load schedules, equipment datasheets, earthing/grounding philosophies, and commissioning inspection checklists.',
    relatedIds: ['eng-4', 'tech-3', 'pow-1'],
  },

  // 6. Renewable Energy & Solar (6)
  {
    id: 'sol-1',
    category: 'renewable-solar',
    question: 'What does the Renewable Energy & Solar Solutions division focus on?',
    answer:
      'This division concentrates on planned industrial and commercial solar photovoltaic integration, inverter selection frameworks, hybrid clean-energy concepts, and balance-of-plant electrical synchronization.',
    relatedIds: ['sol-2', 'sol-3', 'elec-6'],
  },
  {
    id: 'sol-2',
    category: 'renewable-solar',
    question: 'How does KAVENRIDGE evaluate solar feasibility for industrial sites?',
    answer:
      'Evaluation begins with actual facility load curves, daytime demand profiles, structural roof or land constraints, shading exposure, and grid export/synchronization policies—never generic capacity assumptions.',
    relatedIds: ['sol-1', 'em-1', 'proj-1'],
  },
  {
    id: 'sol-3',
    category: 'renewable-solar',
    question: 'What is meant by balance-of-plant solar integration?',
    answer:
      "Balance-of-plant covers everything connecting solar arrays and inverters safely into a facility's electrical distribution: combiners, surge protection, AC switchgear, metering, and anti-islanding controls.",
    relatedIds: ['elec-6', 'pow-2', 'sol-1'],
  },
  {
    id: 'sol-4',
    category: 'renewable-solar',
    question: 'Are battery energy storage systems (BESS) part of future plans?',
    answer:
      'Hybrid solar-plus-storage architecture is part of our intended clean-energy direction for facilities requiring peak shaving or backup continuity, evaluated alongside certified battery and BMS suppliers.',
    relatedIds: ['sol-1', 'em-2', 'oem-3'],
  },
  {
    id: 'sol-5',
    category: 'renewable-solar',
    question: 'Can solar EPC firms and inverter OEMs partner with KAVENRIDGE?',
    answer:
      'Yes. KAVENRIDGE actively welcomes discussions with quality-focused module manufacturers, inverter vendors, and solar EPC firms via the Contact page (/contact).',
    relatedIds: ['oem-1', 'part-2', 'cont-2'],
  },
  {
    id: 'sol-6',
    category: 'renewable-solar',
    question: 'Has KAVENRIDGE commissioned completed utility-scale solar farms?',
    answer:
      'No. KAVENRIDGE does not claim commissioned solar farms. Our solar division is focused on building technical alignment, feasibility methodology, and EPC partner relationships.',
    relatedIds: ['gen-4', 'sol-1', 'gen-2'],
  },

  // 7. Industrial Automation (6)
  {
    id: 'auto-1',
    category: 'industrial-automation',
    question: 'What is covered under Industrial Automation & Control Systems?',
    answer:
      'The division focuses on planned PLC/SCADA automation concepts, motor control centers (MCCs), clean industrial control cabinets, instrumentation loops, and operator telemetry interfaces.',
    relatedIds: ['ctrl-1', 'auto-2', 'eng-1'],
  },
  {
    id: 'auto-2',
    category: 'industrial-automation',
    question: 'Does KAVENRIDGE design or manufacture custom PLC hardware?',
    answer:
      'No. KAVENRIDGE plans system integration and control architecture around proven industrial PLC and instrumentation platforms from recognized automation manufacturers rather than proprietary PLC silicon.',
    relatedIds: ['oem-2', 'ctrl-2', 'auto-1'],
  },
  {
    id: 'auto-3',
    category: 'industrial-automation',
    question: 'How does KAVENRIDGE view modernization of legacy industrial plants?',
    answer:
      'Planned modernization approaches emphasize phased cutovers, panel documentation cleanup, reliable sensor feedback, and preserving operator clarity while reducing unplanned downtime.',
    relatedIds: ['auto-4', 'tech-2', 'ctrl-4'],
  },
  {
    id: 'auto-4',
    category: 'industrial-automation',
    question: 'What safety standards guide automated machinery and electrical panels?',
    answer:
      'Intended design practices emphasize hardware emergency-stop circuits, clear panel labeling, isolated control voltages, and structured factory acceptance testing prior to commissioning.',
    relatedIds: ['elec-3', 'ctrl-5', 'eng-3'],
  },
  {
    id: 'auto-5',
    category: 'industrial-automation',
    question: 'What role do motor control centers (MCCs) play in plant automation?',
    answer:
      'MCCs coordinate variable frequency drives, soft starters, thermal overloads, and PLC I/O interlocks—bridging heavy electrical distribution with automated process sequencing.',
    relatedIds: ['elec-6', 'ctrl-1', 'auto-1'],
  },
  {
    id: 'auto-6',
    category: 'industrial-automation',
    question: 'Can automation integrators collaborate with KAVENRIDGE?',
    answer:
      "Yes. Specialized PLC programmers, panel builders, and instrumentation suppliers can contact our business desk under 'Supplier / OEM Enquiry' or 'Engineering Collaboration'.",
    relatedIds: ['oem-4', 'part-3', 'cont-2'],
  },

  // 8. Control Systems (6)
  {
    id: 'ctrl-1',
    category: 'control-systems',
    question: "What is KAVENRIDGE's philosophy on OT and enterprise network separation?",
    answer:
      'Deterministic machine control and safety interlocks must remain segmented from general IT and cloud networks so plant operations never depend on external internet connectivity for real-time safety.',
    relatedIds: ['ctrl-3', 'auto-4', 'legal-1'],
  },
  {
    id: 'ctrl-2',
    category: 'control-systems',
    question: 'How are SCADA and HMI screens intended to support operators?',
    answer:
      'Planned HMI/SCADA concepts avoid visual clutter, prioritizing clear alarm prioritization, pump/valve status legibility, trend logging, and unambiguous manual override pathways.',
    relatedIds: ['ctrl-1', 'auto-1', 'em-1'],
  },
  {
    id: 'ctrl-3',
    category: 'control-systems',
    question: 'Does KAVENRIDGE provide industrial cybersecurity appliances?',
    answer:
      'No. Where segmented industrial networks require firewalls or OT security appliances, KAVENRIDGE intends to work alongside specialized industrial networking vendors and certified specialists.',
    relatedIds: ['ctrl-1', 'oem-2', 'gen-2'],
  },
  {
    id: 'ctrl-4',
    category: 'control-systems',
    question: 'Why is structured cabinet wiring and labeling important in control engineering?',
    answer:
      "Consistent wire ferruling, terminal schedules, and as-built schematics cut troubleshooting times dramatically during maintenance windows over a facility's multi-decade operating life.",
    relatedIds: ['auto-3', 'tech-3', 'pow-6'],
  },
  {
    id: 'ctrl-5',
    category: 'control-systems',
    question: 'What testing workflows are intended before control panels leave an assembly shop?',
    answer:
      'Planned quality workflows include continuity checks, insulation verification, I/O loop simulation, interlock verification, and formal Factory Acceptance Test (FAT) sign-off.',
    relatedIds: ['auto-4', 'eng-4', 'tech-1'],
  },
  {
    id: 'ctrl-6',
    category: 'control-systems',
    question: 'Can KAVENRIDGE assist with standalone control system scoping inquiries?',
    answer:
      'Contact our team through /contact with your process objectives and existing control environment details to discuss technical feasibility and partner alignment.',
    relatedIds: ['proj-1', 'cont-2', 'auto-6'],
  },

  // 9. Industrial Infrastructure (6)
  {
    id: 'infra-1',
    category: 'industrial-infrastructure',
    question: 'What does Industrial Infrastructure & Engineering cover?',
    answer:
      'This division concentrates on planned pre-execution site utility coordination, industrial park electrical/utility corridors, balance-of-plant routing, and multidisciplinary technical readiness.',
    relatedIds: ['infra-2', 'elec-6', 'proj-4'],
  },
  {
    id: 'infra-2',
    category: 'industrial-infrastructure',
    question: 'Why address electrical, utility, and civil interfaces together early?',
    answer:
      'Disconnected civil trenches, cable ducts, equipment pads, and drainage clearances create expensive field rework; early multidisciplinary interface alignment protects project schedules.',
    relatedIds: ['infra-1', 'eng-2', 'infra-3'],
  },
  {
    id: 'infra-3',
    category: 'industrial-infrastructure',
    question: 'Does KAVENRIDGE act as a civil construction general contractor?',
    answer:
      'No. KAVENRIDGE focuses on engineering, electrical/energy integration, and technical planning—intended to coordinate alongside qualified civil contractors and licensed structural professionals.',
    relatedIds: ['infra-2', 'part-2', 'gen-2'],
  },
  {
    id: 'infra-4',
    category: 'industrial-infrastructure',
    question: 'What role does future expandability play in infrastructure layouts?',
    answer:
      'Planned utility corridors reserve spare conduit capacity, substation bay clearance, and modular transformer footprints so industrial facilities can scale without tearing up active utilities.',
    relatedIds: ['elec-5', 'infra-1', 'eng-1'],
  },
  {
    id: 'infra-5',
    category: 'industrial-infrastructure',
    question: 'Can industrial developers engage KAVENRIDGE during master-planning stages?',
    answer:
      'Yes. Developers and industrial zone planners may contact us to explore early technical coordination frameworks and partner support availability.',
    relatedIds: ['proj-1', 'part-1', 'cont-2'],
  },
  {
    id: 'infra-6',
    category: 'industrial-infrastructure',
    question: 'Are operational industrial parks currently managed by KAVENRIDGE?',
    answer:
      'No. KAVENRIDGE does not own or operate industrial parks; infrastructure planning remains an emerging, collaboration-driven focus area.',
    relatedIds: ['gen-4', 'gen-2', 'infra-1'],
  },
];
