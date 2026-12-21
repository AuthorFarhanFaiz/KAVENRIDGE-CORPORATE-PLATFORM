package com.kavenridge.group.data.repository

import com.kavenridge.group.data.model.FaqCategory
import com.kavenridge.group.data.model.FaqItem

internal val faqCategories1To9Items: List<FaqItem> = listOf(
    // 1. General Company Information (6)
    FaqItem(
        id = "gen-1",
        category = FaqCategory.GENERAL_COMPANY,
        question = "What is KAVENRIDGE GROUP OF INDUSTRIES?",
        answer = "KAVENRIDGE GROUP OF INDUSTRIES is an emerging international engineering, energy, and industrial enterprise founded by Farhan Faiz. It is structured across five interconnected divisions covering electrical engineering and power systems, renewable solar solutions, industrial automation, industrial infrastructure, and energy management.",
        relatedIds = listOf("gen-2", "id-1", "lead-1")
    ),
    FaqItem(
        id = "gen-2",
        category = FaqCategory.GENERAL_COMPANY,
        question = "What is KAVENRIDGE's current stage of development?",
        answer = "KAVENRIDGE is an emerging enterprise building foundational engineering frameworks, supplier channels, and strategic alliances. The organization explicitly distinguishes planned capabilities and technical collaborations under development from completed commercial delivery.",
        relatedIds = listOf("gen-1", "eng-6", "part-1")
    ),
    FaqItem(
        id = "gen-3",
        category = FaqCategory.GENERAL_COMPANY,
        question = "What are the five core business divisions of KAVENRIDGE?",
        answer = "The five divisions are: (1) Electrical Engineering & Power Systems, (2) Renewable Energy & Solar Solutions, (3) Industrial Automation & Control Systems, (4) Industrial Infrastructure & Engineering, and (5) Energy Management & Technical Services.",
        relatedIds = listOf("elec-1", "sol-1", "auto-1")
    ),
    FaqItem(
        id = "gen-4",
        category = FaqCategory.GENERAL_COMPANY,
        question = "Does KAVENRIDGE claim completed industrial projects, clients, or awards in this app?",
        answer = "No. Under our strict disclosure standards, KAVENRIDGE does not present unverified commercial project histories, client logos, awards, or external certifications. All capabilities described across this platform represent planned frameworks or partnership-aligned technical scopes.",
        relatedIds = listOf("gen-2", "id-4", "lead-4")
    ),
    FaqItem(
        id = "gen-5",
        category = FaqCategory.GENERAL_COMPANY,
        question = "Where does KAVENRIDGE plan to engage geographically?",
        answer = "KAVENRIDGE is structured with an international orientation, designed to explore cross-border technical collaborations, OEM procurement channels, and project-specific partnerships subject to regional regulatory requirements and partner readiness.",
        relatedIds = listOf("proj-2", "part-2", "cont-3")
    ),
    FaqItem(
        id = "gen-6",
        category = FaqCategory.GENERAL_COMPANY,
        question = "How can organizations verify official KAVENRIDGE communications?",
        answer = "Official communications are published solely through our official business email (kavenridge.group@gmail.com), official YouTube channel (@kavenridge_group), official X profile (@KavenridgeGroup), and the corporate web platform configured in this application.",
        relatedIds = listOf("cont-1", "legal-5", "gen-1")
    ),

    // 2. Corporate Identity & Vision (6)
    FaqItem(
        id = "id-1",
        category = FaqCategory.CORPORATE_IDENTITY,
        question = "What does the tagline 'Engineering Strength. Global Progress.' represent?",
        answer = "It reflects KAVENRIDGE's core conviction that dependable physical infrastructure, safe electrical power networks, and clean-energy systems must rest on disciplined engineering fundamentals before scaling internationally.",
        relatedIds = listOf("id-2", "id-3", "gen-1")
    ),
    FaqItem(
        id = "id-2",
        category = FaqCategory.CORPORATE_IDENTITY,
        question = "What is the long-term vision of KAVENRIDGE GROUP OF INDUSTRIES?",
        answer = "Our vision is to develop into an internationally respected engineering and industrial group recognized for technical integrity, clean-energy readiness, resilient power infrastructure planning, and transparent corporate governance.",
        relatedIds = listOf("id-1", "id-3", "part-1")
    ),
    FaqItem(
        id = "id-3",
        category = FaqCategory.CORPORATE_IDENTITY,
        question = "What is KAVENRIDGE's corporate mission?",
        answer = "Our mission is to build durable industrial and engineering frameworks through rigorous planning, responsible technology adoption, workplace safety discipline, and constructive alliances with OEMs, EPC firms, engineers, and strategic investors.",
        relatedIds = listOf("id-2", "eng-1", "oem-1")
    ),
    FaqItem(
        id = "id-4",
        category = FaqCategory.CORPORATE_IDENTITY,
        question = "What core values guide KAVENRIDGE decisions?",
        answer = "Six principles govern every engagement: Integrity, Engineering Rigor, Pragmatic Innovation, Operational Responsibility, Partnership Focus, and a Long-Term Institutional Horizon.",
        relatedIds = listOf("gen-4", "id-3", "lead-4")
    ),
    FaqItem(
        id = "id-5",
        category = FaqCategory.CORPORATE_IDENTITY,
        question = "Why is KAVENRIDGE's visual identity built around Navy, Metallic Silver, and Graphite?",
        answer = "Midnight Navy, Deep Corporate Navy, Metallic Silver, Graphite, and White communicate industrial seriousness, structural precision, and engineering clarity, anchored by our geometric 'K' architectural emblem.",
        relatedIds = listOf("id-1", "legal-3", "gen-6")
    ),
    FaqItem(
        id = "id-6",
        category = FaqCategory.CORPORATE_IDENTITY,
        question = "Where can I watch the official corporate introduction film?",
        answer = "You can open the dedicated Corporate Film screen from navigation or Home to access the official YouTube Shorts film and X video release, or tap Official Channels inside Settings and Contact.",
        relatedIds = listOf("gen-6", "cont-5", "legal-6")
    ),

    // 3. Founder & Leadership (6)
    FaqItem(
        id = "lead-1",
        category = FaqCategory.FOUNDER_LEADERSHIP,
        question = "Who is the Founder and CEO of KAVENRIDGE GROUP OF INDUSTRIES?",
        answer = "KAVENRIDGE GROUP OF INDUSTRIES was founded by Farhan Faiz, who serves as Founder & Chief Executive Officer, overseeing corporate architecture, strategic vision, engineering division structuring, and partner development.",
        relatedIds = listOf("lead-2", "lead-4", "gen-1")
    ),
    FaqItem(
        id = "lead-2",
        category = FaqCategory.FOUNDER_LEADERSHIP,
        question = "Why are additional directors or practice heads not listed yet?",
        answer = "Under KAVENRIDGE's corporate disclosure standard, only confirmed executive leadership is published on our official platforms. Additional directors, engineering officers, and advisory members will be announced solely upon formal appointment.",
        relatedIds = listOf("lead-1", "lead-4", "car-1")
    ),
    FaqItem(
        id = "lead-3",
        category = FaqCategory.FOUNDER_LEADERSHIP,
        question = "How can institutional or strategic partners initiate executive-level discussions?",
        answer = "Organizations seeking corporate communication or strategic alignment with Founder & CEO Farhan Faiz may submit an inquiry via the Contact & Partnerships screen under 'Investment & Corporate Communication' or write directly to kavenridge.group@gmail.com.",
        relatedIds = listOf("cont-1", "part-1", "lead-1")
    ),
    FaqItem(
        id = "lead-4",
        category = FaqCategory.FOUNDER_LEADERSHIP,
        question = "What governance standards does executive leadership emphasize?",
        answer = "Leadership prioritizes accurate technical representation, explicit separation of planned scope from completed work, transparent vendor evaluation, and strict data-minimization across digital tools.",
        relatedIds = listOf("gen-4", "id-4", "legal-1")
    ),
    FaqItem(
        id = "lead-5",
        category = FaqCategory.FOUNDER_LEADERSHIP,
        question = "Does leadership engage with technical advisors and domain specialists?",
        answer = "Yes. KAVENRIDGE welcomes dialogue with licensed electrical engineers, solar EPC leads, automation specialists, and industrial advisors to evaluate collaborative project frameworks on an opportunity-by-opportunity basis.",
        relatedIds = listOf("car-2", "part-3", "eng-2")
    ),
    FaqItem(
        id = "lead-6",
        category = FaqCategory.FOUNDER_LEADERSHIP,
        question = "Are executive updates shared through official channels?",
        answer = "Confirmed corporate announcements, media updates, and institutional milestones are shared via our official X (@KavenridgeGroup) and YouTube (@kavenridge_group) channels.",
        relatedIds = listOf("gen-6", "cont-5", "lead-1")
    ),

    // 4. Electrical Engineering (6)
    FaqItem(
        id = "elec-1",
        category = FaqCategory.ELECTRICAL_ENGINEERING,
        question = "What is the scope of the Electrical Engineering & Power Systems division?",
        answer = "This division concentrates on planned electrical distribution frameworks, low- and medium-voltage network architecture, protection selectivity concepts, industrial electrical rooms, and structured equipment specification aligned with qualified partners.",
        relatedIds = listOf("pow-1", "elec-2", "eng-1")
    ),
    FaqItem(
        id = "elec-2",
        category = FaqCategory.ELECTRICAL_ENGINEERING,
        question = "What electrical services are currently planned rather than active turnkey delivery?",
        answer = "Planned services include single-line distribution planning, switchgear technical scoping, fault-isolation philosophy, and industrial feeder design—intended for delivery in collaboration with licensed engineers and approved EPC contractors subject to project requirements.",
        relatedIds = listOf("elec-1", "gen-2", "proj-1")
    ),
    FaqItem(
        id = "elec-3",
        category = FaqCategory.ELECTRICAL_ENGINEERING,
        question = "How does KAVENRIDGE approach electrical safety in industrial design concepts?",
        answer = "Safety is foundational: design philosophies prioritize clear fault isolation zones, lockout/tagout readiness, discrimination between protective relays, and equipment specification consistent with applicable local electrical codes.",
        relatedIds = listOf("elec-4", "pow-4", "eng-3")
    ),
    FaqItem(
        id = "elec-4",
        category = FaqCategory.ELECTRICAL_ENGINEERING,
        question = "Does KAVENRIDGE supply proprietary switchgear hardware?",
        answer = "No. KAVENRIDGE intends to collaborate with established international switchgear and transformer OEMs rather than fabricating proprietary high-voltage breakers, keeping hardware aligned with maintainable vendor ecosystems.",
        relatedIds = listOf("oem-1", "pow-3", "elec-1")
    ),
    FaqItem(
        id = "elec-5",
        category = FaqCategory.ELECTRICAL_ENGINEERING,
        question = "Can businesses inquire about future electrical load studies or expansions?",
        answer = "Yes. Organizations planning industrial plant expansions or new electrical rooms may contact us to discuss project parameters, timeline compatibility, and collaborative engineering availability.",
        relatedIds = listOf("proj-1", "cont-2", "elec-2")
    ),
    FaqItem(
        id = "elec-6",
        category = FaqCategory.ELECTRICAL_ENGINEERING,
        question = "How do electrical distribution frameworks connect with clean energy and automation?",
        answer = "Our five divisions are structured as an integrated ecosystem—linking power distribution with solar generation inputs, motor control centers, sub-metering, and facility utility corridors.",
        relatedIds = listOf("sol-3", "ctrl-1", "em-2")
    ),

    // 5. Power Systems & Substations (6)
    FaqItem(
        id = "pow-1",
        category = FaqCategory.POWER_SYSTEMS,
        question = "What substation and power-system activities is KAVENRIDGE structuring?",
        answer = "Planned activities cover medium-voltage industrial substation interface coordination, transformer capacity scoping, feeder bus architecture, and utility interconnection readiness subject to jurisdictional licensing.",
        relatedIds = listOf("elec-1", "pow-2", "pow-5")
    ),
    FaqItem(
        id = "pow-2",
        category = FaqCategory.POWER_SYSTEMS,
        question = "How does KAVENRIDGE plan to coordinate grid interconnection requirements?",
        answer = "Where industrial loads or captive renewables connect to utility networks, technical planning is intended to coordinate early with local licensed engineers, utility standards, and certified testing partners.",
        relatedIds = listOf("pow-1", "sol-3", "proj-3")
    ),
    FaqItem(
        id = "pow-3",
        category = FaqCategory.POWER_SYSTEMS,
        question = "What role do transformer and protection OEMs play in power-system architecture?",
        answer = "Transformer manufacturers and protection-relay OEMs provide tested hardware, thermal ratings, and commissioning documentation around which KAVENRIDGE aims to structure system integration.",
        relatedIds = listOf("oem-1", "oem-2", "elec-4")
    ),
    FaqItem(
        id = "pow-4",
        category = FaqCategory.POWER_SYSTEMS,
        question = "Why is protection selectivity critical for industrial facilities?",
        answer = "Proper protection coordination ensures a fault on one branch trips only the nearest protective device, minimizing downtime across unaffected plant feeders and protecting critical rotating machinery.",
        relatedIds = listOf("elec-3", "pow-1", "em-4")
    ),
    FaqItem(
        id = "pow-5",
        category = FaqCategory.POWER_SYSTEMS,
        question = "Does KAVENRIDGE currently operate utility substations?",
        answer = "No. KAVENRIDGE does not own or operate utility substations. All substation and grid-interface initiatives remain planned engineering and partnership-aligned capabilities.",
        relatedIds = listOf("gen-4", "pow-1", "gen-2")
    ),
    FaqItem(
        id = "pow-6",
        category = FaqCategory.POWER_SYSTEMS,
        question = "What documentation is considered essential in power-system planning?",
        answer = "Core deliverables in planned engineering engagements include single-line diagrams, load schedules, equipment datasheets, earthing/grounding philosophies, and commissioning inspection checklists.",
        relatedIds = listOf("eng-4", "tech-3", "pow-1")
    ),

    // 6. Renewable Energy & Solar (6)
    FaqItem(
        id = "sol-1",
        category = FaqCategory.RENEWABLE_SOLAR,
        question = "What does the Renewable Energy & Solar Solutions division focus on?",
        answer = "This division concentrates on planned industrial and commercial solar photovoltaic integration, inverter selection frameworks, hybrid clean-energy concepts, and balance-of-plant electrical synchronization.",
        relatedIds = listOf("sol-2", "sol-3", "elec-6")
    ),
    FaqItem(
        id = "sol-2",
        category = FaqCategory.RENEWABLE_SOLAR,
        question = "How does KAVENRIDGE evaluate solar feasibility for industrial sites?",
        answer = "Evaluation begins with actual facility load curves, daytime demand profiles, structural roof or land constraints, shading exposure, and grid export/synchronization policies—never generic capacity assumptions.",
        relatedIds = listOf("sol-1", "em-1", "proj-1")
    ),
    FaqItem(
        id = "sol-3",
        category = FaqCategory.RENEWABLE_SOLAR,
        question = "What is meant by balance-of-plant solar integration?",
        answer = "Balance-of-plant covers everything connecting solar arrays and inverters safely into a facility's electrical distribution: combiners, surge protection, AC switchgear, metering, and anti-islanding controls.",
        relatedIds = listOf("elec-6", "pow-2", "sol-1")
    ),
    FaqItem(
        id = "sol-4",
        category = FaqCategory.RENEWABLE_SOLAR,
        question = "Are battery energy storage systems (BESS) part of future plans?",
        answer = "Hybrid solar-plus-storage architecture is part of our intended clean-energy direction for facilities requiring peak shaving or backup continuity, evaluated alongside certified battery and BMS suppliers.",
        relatedIds = listOf("sol-1", "em-2", "oem-3")
    ),
    FaqItem(
        id = "sol-5",
        category = FaqCategory.RENEWABLE_SOLAR,
        question = "Can solar EPC firms and inverter OEMs partner with KAVENRIDGE?",
        answer = "Yes. KAVENRIDGE actively welcomes discussions with tier-oriented module manufacturers, inverter vendors, and solar EPC firms via the Contact & Partnerships form.",
        relatedIds = listOf("oem-1", "part-2", "cont-2")
    ),
    FaqItem(
        id = "sol-6",
        category = FaqCategory.RENEWABLE_SOLAR,
        question = "Has KAVENRIDGE commissioned completed utility-scale solar farms?",
        answer = "No. KAVENRIDGE does not claim commissioned solar farms. Our solar division is focused on building technical alignment, feasibility methodology, and EPC partner relationships.",
        relatedIds = listOf("gen-4", "sol-1", "gen-2")
    ),

    // 7. Industrial Automation (6)
    FaqItem(
        id = "auto-1",
        category = FaqCategory.INDUSTRIAL_AUTOMATION,
        question = "What is covered under Industrial Automation & Control Systems?",
        answer = "The division focuses on planned PLC/SCADA automation concepts, motor control centers (MCCs), clean industrial control cabinets, instrumentation loops, and operator telemetry interfaces.",
        relatedIds = listOf("ctrl-1", "auto-2", "eng-1")
    ),
    FaqItem(
        id = "auto-2",
        category = FaqCategory.INDUSTRIAL_AUTOMATION,
        question = "Does KAVENRIDGE design or manufacture custom PLC hardware?",
        answer = "No. KAVENRIDGE plans system integration and control architecture around proven industrial PLC and instrumentation platforms from recognized automation manufacturers rather than proprietary PLC silicon.",
        relatedIds = listOf("oem-2", "ctrl-2", "auto-1")
    ),
    FaqItem(
        id = "auto-3",
        category = FaqCategory.INDUSTRIAL_AUTOMATION,
        question = "How does KAVENRIDGE view modernization of legacy industrial plants?",
        answer = "Planned modernization approaches emphasize phased cutovers, panel documentation cleanup, reliable sensor feedback, and preserving operator clarity while reducing unplanned downtime.",
        relatedIds = listOf("auto-4", "tech-2", "ctrl-4")
    ),
    FaqItem(
        id = "auto-4",
        category = FaqCategory.INDUSTRIAL_AUTOMATION,
        question = "What safety standards guide automated machinery and electrical panels?",
        answer = "Intended design practices emphasize hardware emergency-stop circuits, clear panel labeling, isolated control voltages, and structured factory acceptance testing prior to commissioning.",
        relatedIds = listOf("elec-3", "ctrl-5", "eng-3")
    ),
    FaqItem(
        id = "auto-5",
        category = FaqCategory.INDUSTRIAL_AUTOMATION,
        question = "What role do motor control centers (MCCs) play in plant automation?",
        answer = "MCCs coordinate variable frequency drives, soft starters, thermal overloads, and PLC I/O interlocks—bridging heavy electrical distribution with automated process sequencing.",
        relatedIds = listOf("elec-6", "ctrl-1", "auto-1")
    ),
    FaqItem(
        id = "auto-6",
        category = FaqCategory.INDUSTRIAL_AUTOMATION,
        question = "Can automation integrators collaborate with KAVENRIDGE?",
        answer = "Yes. Specialized PLC programmers, panel builders, and instrumentation suppliers can contact our business desk under 'Supplier & OEM Collaboration' or 'Engineering Collaboration'.",
        relatedIds = listOf("oem-4", "part-3", "cont-2")
    ),

    // 8. Control Systems (6)
    FaqItem(
        id = "ctrl-1",
        category = FaqCategory.CONTROL_SYSTEMS,
        question = "What is KAVENRIDGE's philosophy on OT and enterprise network separation?",
        answer = "Deterministic machine control and safety interlocks must remain segmented from general IT and cloud networks so plant operations never depend on external internet connectivity for real-time safety.",
        relatedIds = listOf("ctrl-3", "auto-4", "legal-1")
    ),
    FaqItem(
        id = "ctrl-2",
        category = FaqCategory.CONTROL_SYSTEMS,
        question = "How are SCADA and HMI screens intended to support operators?",
        answer = "Planned HMI/SCADA concepts avoid visual clutter, prioritizing clear alarm prioritization, pump/valve status legibility, trend logging, and unambiguous manual override pathways.",
        relatedIds = listOf("ctrl-1", "auto-1", "em-1")
    ),
    FaqItem(
        id = "ctrl-3",
        category = FaqCategory.CONTROL_SYSTEMS,
        question = "Does KAVENRIDGE provide industrial cybersecurity appliances?",
        answer = "No. Where segmented industrial networks require firewalls or OT security appliances, KAVENRIDGE intends to work alongside specialized industrial networking vendors and certified specialists.",
        relatedIds = listOf("ctrl-1", "oem-2", "gen-2")
    ),
    FaqItem(
        id = "ctrl-4",
        category = FaqCategory.CONTROL_SYSTEMS,
        question = "Why is structured cabinet wiring and labeling important in control engineering?",
        answer = "Consistent wire ferruling, terminal schedules, and as-built schematics cut troubleshooting times dramatically during maintenance windows over a facility's 15-to-25-year operating life.",
        relatedIds = listOf("auto-3", "tech-3", "pow-6")
    ),
    FaqItem(
        id = "ctrl-5",
        category = FaqCategory.CONTROL_SYSTEMS,
        question = "What testing workflows are intended before control panels leave an assembly shop?",
        answer = "Planned quality workflows include continuity checks, insulation verification, I/O loop simulation, interlock verification, and formal Factory Acceptance Test (FAT) sign-off.",
        relatedIds = listOf("auto-4", "eng-4", "tech-1")
    ),
    FaqItem(
        id = "ctrl-6",
        category = FaqCategory.CONTROL_SYSTEMS,
        question = "Can KAVENRIDGE assist with standalone control system scoping inquiries?",
        answer = "Contact our team with your process objectives and existing control environment details to discuss technical feasibility and partner alignment.",
        relatedIds = listOf("proj-1", "cont-2", "auto-6")
    ),

    // 9. Industrial Infrastructure (6)
    FaqItem(
        id = "infra-1",
        category = FaqCategory.INDUSTRIAL_INFRASTRUCTURE,
        question = "What does Industrial Infrastructure & Engineering cover?",
        answer = "This division concentrates on planned pre-execution site utility coordination, industrial park electrical/utility corridors, balance-of-plant routing, and multidisciplinary technical readiness.",
        relatedIds = listOf("infra-2", "elec-6", "proj-4")
    ),
    FaqItem(
        id = "infra-2",
        category = FaqCategory.INDUSTRIAL_INFRASTRUCTURE,
        question = "Why address electrical, utility, and civil interfaces together early?",
        answer = "Disconnected civil trenches, cable ducts, equipment pads, and drainage clearances create expensive field rework; early multidisciplinary interface alignment protects project schedules.",
        relatedIds = listOf("infra-1", "eng-2", "infra-3")
    ),
    FaqItem(
        id = "infra-3",
        category = FaqCategory.INDUSTRIAL_INFRASTRUCTURE,
        question = "Does KAVENRIDGE act as a civil construction general contractor?",
        answer = "No. KAVENRIDGE focuses on engineering, electrical/energy integration, and technical planning—intended to coordinate alongside qualified civil contractors and licensed structural professionals.",
        relatedIds = listOf("infra-2", "part-2", "gen-2")
    ),
    FaqItem(
        id = "infra-4",
        category = FaqCategory.INDUSTRIAL_INFRASTRUCTURE,
        question = "What role does future expandability play in infrastructure layouts?",
        answer = "Planned utility corridors reserve spare conduit capacity, substation bay clearance, and modular transformer footprints so industrial facilities can scale without tearing up active utilities.",
        relatedIds = listOf("elec-5", "infra-1", "eng-1")
    ),
    FaqItem(
        id = "infra-5",
        category = FaqCategory.INDUSTRIAL_INFRASTRUCTURE,
        question = "Can industrial developers engage KAVENRIDGE during master-planning stages?",
        answer = "Yes. Developers and industrial zone planners may contact us to explore early technical coordination frameworks and partner support availability.",
        relatedIds = listOf("proj-1", "part-1", "cont-2")
    ),
    FaqItem(
        id = "infra-6",
        category = FaqCategory.INDUSTRIAL_INFRASTRUCTURE,
        question = "Are operational industrial parks currently managed by KAVENRIDGE?",
        answer = "No. KAVENRIDGE does not own or operate industrial parks; infrastructure planning remains an emerging, collaboration-driven focus area.",
        relatedIds = listOf("gen-4", "gen-2", "infra-1")
    )
)
