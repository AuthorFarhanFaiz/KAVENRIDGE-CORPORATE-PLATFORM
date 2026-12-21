package com.kavenridge.group.data.repository

import com.kavenridge.group.data.model.FaqCategory
import com.kavenridge.group.data.model.FaqItem

internal val faqCategories10To18Items: List<FaqItem> = listOf(
    // 10. Energy Management (6)
    FaqItem(
        id = "em-1",
        category = FaqCategory.ENERGY_MANAGEMENT,
        question = "What is the focus of Energy Management & Technical Services?",
        answer = "This division concentrates on planned sub-metering strategies, industrial power-quality scoping, harmonic and power-factor concepts, and preventive electrical reliability frameworks.",
        relatedIds = listOf("em-2", "tech-1", "sol-2")
    ),
    FaqItem(
        id = "em-2",
        category = FaqCategory.ENERGY_MANAGEMENT,
        question = "Why is circuit-level sub-metering essential before energy efficiency upgrades?",
        answer = "Without feeder- and process-level baseline telemetry, facilities cannot verify where reactive losses, peak demand spikes, or idle machinery loads actually occur.",
        relatedIds = listOf("em-1", "ctrl-2", "elec-6")
    ),
    FaqItem(
        id = "em-3",
        category = FaqCategory.ENERGY_MANAGEMENT,
        question = "What power-quality issues commonly impact heavy industrial plants?",
        answer = "Harmonic distortion from non-linear drives, low power factor penalties, voltage sags, and phase imbalances can overheat transformers and nuisance-trip sensitive automation gear.",
        relatedIds = listOf("em-4", "pow-4", "auto-5")
    ),
    FaqItem(
        id = "em-4",
        category = FaqCategory.ENERGY_MANAGEMENT,
        question = "How does KAVENRIDGE approach harmonic mitigation and power-factor concepts?",
        answer = "Planned assessment blueprints evaluate load profiles to determine whether detuned capacitor banks, active harmonic filters, or feeder rebalancing best align with site equipment.",
        relatedIds = listOf("em-3", "em-1", "oem-3")
    ),
    FaqItem(
        id = "em-5",
        category = FaqCategory.ENERGY_MANAGEMENT,
        question = "Does KAVENRIDGE market certified third-party ISO energy audits right now?",
        answer = "No. KAVENRIDGE does not advertise formal ISO or regulatory energy audit accreditation; technical assessments are framed as planned engineering support subject to project requirements.",
        relatedIds = listOf("gen-4", "tech-4", "gen-2")
    ),
    FaqItem(
        id = "em-6",
        category = FaqCategory.ENERGY_MANAGEMENT,
        question = "Can metering equipment OEMs discuss integration partnerships?",
        answer = "Yes. Revenue-grade meter, CT sensor, and power-quality analyzer manufacturers are welcome to initiate OEM outreach via our Partnerships & Contact channel.",
        relatedIds = listOf("oem-1", "oem-3", "cont-2")
    ),

    // 11. Technical Services (6)
    FaqItem(
        id = "tech-1",
        category = FaqCategory.TECHNICAL_SERVICES,
        question = "What technical services are being structured within Division E?",
        answer = "Planned service frameworks include preventive electrical maintenance scheduling, inspection checklists, spare-parts channel alignment, and lifecycle reliability coordination.",
        relatedIds = listOf("em-1", "tech-2", "ctrl-5")
    ),
    FaqItem(
        id = "tech-2",
        category = FaqCategory.TECHNICAL_SERVICES,
        question = "Why prioritize preventive maintenance over reactive breakdown repair?",
        answer = "Scheduled thermographic reviews, torque verification, and relay health checks catch thermal anomalies before catastrophic outages halt manufacturing.",
        relatedIds = listOf("tech-1", "auto-3", "elec-3")
    ),
    FaqItem(
        id = "tech-3",
        category = FaqCategory.TECHNICAL_SERVICES,
        question = "How does documentation readiness support long-term facility operations?",
        answer = "Accurate single-line updates, relay settings logs, and spare-parts bills of materials allow field technicians to diagnose faults safely years after initial handover.",
        relatedIds = listOf("pow-6", "ctrl-4", "tech-1")
    ),
    FaqItem(
        id = "tech-4",
        category = FaqCategory.TECHNICAL_SERVICES,
        question = "Are 24/7 emergency field dispatch teams currently operating?",
        answer = "No. KAVENRIDGE does not currently claim live 24/7 field dispatch offices. Technical service engagements are evaluated case-by-case based on geography and partner availability.",
        relatedIds = listOf("gen-4", "em-5", "proj-2")
    ),
    FaqItem(
        id = "tech-5",
        category = FaqCategory.TECHNICAL_SERVICES,
        question = "How are equipment spare-parts channels planned?",
        answer = "KAVENRIDGE aims to work through authorized OEM distributor relationships so critical breakers, drives, and PLC modules remain traceable and warranty-supported.",
        relatedIds = listOf("oem-1", "oem-4", "tech-1")
    ),
    FaqItem(
        id = "tech-6",
        category = FaqCategory.TECHNICAL_SERVICES,
        question = "How do organizations check availability for technical advisory support?",
        answer = "Contact us through the in-app enquiry desk or at kavenridge.group@gmail.com with a summary of facility type, scope, and desired timeline to discuss availability.",
        relatedIds = listOf("cont-1", "cont-2", "proj-1")
    ),

    // 12. Engineering Capabilities (6)
    FaqItem(
        id = "eng-1",
        category = FaqCategory.ENGINEERING_CAPABILITIES,
        question = "What defines KAVENRIDGE's engineering approach?",
        answer = "Structured requirements discovery, verifiable calculations, realistic scope boundaries, maintainability across asset life cycles, and clear separation of OT control from corporate IT.",
        relatedIds = listOf("id-4", "elec-1", "ctrl-1")
    ),
    FaqItem(
        id = "eng-2",
        category = FaqCategory.ENGINEERING_CAPABILITIES,
        question = "Does KAVENRIDGE execute multidisciplinary scope alone or via specialist alliances?",
        answer = "Complex industrial projects benefit from specialist depth; KAVENRIDGE focuses on integrating aligned OEMs, licensed discipline engineers, and vetted EPC collaborators.",
        relatedIds = listOf("part-2", "infra-2", "lead-5")
    ),
    FaqItem(
        id = "eng-3",
        category = FaqCategory.ENGINEERING_CAPABILITIES,
        question = "How are local electrical codes and statutory permits handled?",
        answer = "All planned engineering work is subject to applicable national standards, local utility connection rules, and sign-off by appropriately licensed professionals in the project jurisdiction.",
        relatedIds = listOf("elec-3", "pow-2", "proj-3")
    ),
    FaqItem(
        id = "eng-4",
        category = FaqCategory.ENGINEERING_CAPABILITIES,
        question = "What review milestones are planned for technical collaboration?",
        answer = "Typical intended milestones include concept scoping, basis-of-design review, equipment specification freeze, interface check, and commissioning readiness validation.",
        relatedIds = listOf("pow-6", "ctrl-5", "proj-4")
    ),
    FaqItem(
        id = "eng-5",
        category = FaqCategory.ENGINEERING_CAPABILITIES,
        question = "Which software and architectural disciplines align with KAVENRIDGE solutions?",
        answer = "Our solution domains span electrical protection planning, solar PV feasibility, PLC/SCADA supervision, utility corridor planning, and sub-metering efficiency frameworks.",
        relatedIds = listOf("elec-6", "sol-1", "auto-1")
    ),
    FaqItem(
        id = "eng-6",
        category = FaqCategory.ENGINEERING_CAPABILITIES,
        question = "What makes KAVENRIDGE's capability disclosures trustworthy?",
        answer = "We never inflate headcount, claim non-existent test laboratories, or fabricate project awards—planned vs. active availability is stated openly in every division.",
        relatedIds = listOf("gen-2", "gen-4", "lead-4")
    ),

    // 13. Project Engagement (6)
    FaqItem(
        id = "proj-1",
        category = FaqCategory.PROJECT_ENGAGEMENT,
        question = "How can a company initiate a preliminary project discussion?",
        answer = "Submit project objectives, organization details, country/region, and desired division through the Contact & Partnerships screen or email kavenridge.group@gmail.com to arrange initial scoping dialogue.",
        relatedIds = listOf("cont-2", "cont-1", "elec-5")
    ),
    FaqItem(
        id = "proj-2",
        category = FaqCategory.PROJECT_ENGAGEMENT,
        question = "Are engagements limited to a single country?",
        answer = "KAVENRIDGE welcomes international dialogue, though feasibility and execution scope depend on project scale, local regulatory licensing, and qualified partner alignment.",
        relatedIds = listOf("gen-5", "eng-3", "part-2")
    ),
    FaqItem(
        id = "proj-3",
        category = FaqCategory.PROJECT_ENGAGEMENT,
        question = "What information helps accelerate an initial technical review?",
        answer = "Sharing facility sector, approximate load or solar target capacity, project stage (concept vs. brownfield upgrade), country, and target timeline makes initial review productive.",
        relatedIds = listOf("proj-1", "sol-2", "cont-4")
    ),
    FaqItem(
        id = "proj-4",
        category = FaqCategory.PROJECT_ENGAGEMENT,
        question = "Does KAVENRIDGE bid on public government tenders automatically?",
        answer = "Participation in institutional or commercial tenders is evaluated selectively based on formal registration eligibility, consortium partners, and verified delivery readiness.",
        relatedIds = listOf("eng-2", "part-1", "gen-2")
    ),
    FaqItem(
        id = "proj-5",
        category = FaqCategory.PROJECT_ENGAGEMENT,
        question = "Does submitting an inquiry create a binding contract?",
        answer = "No. Initial inquiries are exploratory and informational only. Any formal scope, commercial terms, or NDA requires separate written execution by authorized signatories.",
        relatedIds = listOf("legal-2", "cont-1", "proj-1")
    ),
    FaqItem(
        id = "proj-6",
        category = FaqCategory.PROJECT_ENGAGEMENT,
        question = "How quickly does KAVENRIDGE respond to structured business enquiries?",
        answer = "Response times depend on review complexity and volume. Ensuring accurate contact email and clear subject context helps route your message efficiently.",
        relatedIds = listOf("cont-4", "cont-6", "proj-3")
    ),

    // 14. Business Partnerships (6)
    FaqItem(
        id = "part-1",
        category = FaqCategory.BUSINESS_PARTNERSHIPS,
        question = "What kinds of strategic partnerships is KAVENRIDGE seeking?",
        answer = "We are open to constructive discussions with engineering firms, EPC contractors, renewable developers, industrial technology vendors, and institutional collaborators aligned with our five divisions.",
        relatedIds = listOf("gen-2", "part-2", "oem-1")
    ),
    FaqItem(
        id = "part-2",
        category = FaqCategory.BUSINESS_PARTNERSHIPS,
        question = "Can EPC contractors collaborate with KAVENRIDGE on joint opportunities?",
        answer = "Yes. Early alignment with reputable EPC companies is central to how KAVENRIDGE plans to scale compliant power, solar, and industrial automation execution.",
        relatedIds = listOf("eng-2", "sol-5", "infra-3")
    ),
    FaqItem(
        id = "part-3",
        category = FaqCategory.BUSINESS_PARTNERSHIPS,
        question = "How does KAVENRIDGE evaluate prospective partners?",
        answer = "Evaluation emphasizes engineering credibility, safety track record, ethical business conduct, realistic delivery timelines, and mutual role clarity.",
        relatedIds = listOf("id-4", "lead-5", "oem-2")
    ),
    FaqItem(
        id = "part-4",
        category = FaqCategory.BUSINESS_PARTNERSHIPS,
        question = "Does KAVENRIDGE publish unverified partner lists or client endorsements?",
        answer = "No. Partnership agreements and joint ventures will only be announced publicly once formally executed and mutually approved for disclosure.",
        relatedIds = listOf("gen-4", "lead-4", "id-4")
    ),
    FaqItem(
        id = "part-5",
        category = FaqCategory.BUSINESS_PARTNERSHIPS,
        question = "Are investment or capital-allocation discussions welcomed?",
        answer = "Institutional and strategic investment inquiries aligned with industrial and clean-energy development may be directed to leadership via 'Investment & Corporate Communication'.",
        relatedIds = listOf("lead-3", "part-1", "cont-2")
    ),
    FaqItem(
        id = "part-6",
        category = FaqCategory.BUSINESS_PARTNERSHIPS,
        question = "How should partnership proposals be formatted when contacting KAVENRIDGE?",
        answer = "Include organization profile, geographic coverage, core specialization, relevant certifications held by your firm, and proposed collaboration model.",
        relatedIds = listOf("proj-3", "cont-2", "oem-4")
    ),

    // 15. OEM & Supplier Collaboration (6)
    FaqItem(
        id = "oem-1",
        category = FaqCategory.OEM_SUPPLIER,
        question = "Which equipment categories are relevant for OEM & supplier onboarding?",
        answer = "Switchgear, transformers, protection relays, solar PV modules, industrial inverters, BESS units, PLCs/HMIs, VFDs, industrial meters, and cabling/enclosure systems.",
        relatedIds = listOf("elec-4", "pow-3", "sol-5")
    ),
    FaqItem(
        id = "oem-2",
        category = FaqCategory.OEM_SUPPLIER,
        question = "What do OEM relationships prioritize at KAVENRIDGE?",
        answer = "Traceable genuine hardware, reliable warranty backing, multi-year spare-parts continuity, complete technical datasheets, and regional engineering support.",
        relatedIds = listOf("tech-5", "part-3", "auto-2")
    ),
    FaqItem(
        id = "oem-3",
        category = FaqCategory.OEM_SUPPLIER,
        question = "Can specialized instrumentation and solar storage vendors apply?",
        answer = "Yes. Both regional distributors with factory authorization and direct OEMs may reach out using the 'Supplier & OEM Collaboration' inquiry category.",
        relatedIds = listOf("sol-4", "em-6", "cont-2")
    ),
    FaqItem(
        id = "oem-4",
        category = FaqCategory.OEM_SUPPLIER,
        question = "What vendor documentation is helpful during supplier outreach?",
        answer = "Product catalogs, type-test standards compliance summaries, authorized distributor verification, warranty terms, and typical lead-time bands are ideal.",
        relatedIds = listOf("part-6", "oem-2", "auto-6")
    ),
    FaqItem(
        id = "oem-5",
        category = FaqCategory.OEM_SUPPLIER,
        question = "Does contacting KAVENRIDGE grant preferred-vendor status automatically?",
        answer = "No. Vendor inclusion requires formal commercial and technical qualification subject to active project requirements.",
        relatedIds = listOf("proj-5", "oem-2", "part-4")
    ),
    FaqItem(
        id = "oem-6",
        category = FaqCategory.OEM_SUPPLIER,
        question = "Does KAVENRIDGE sell retail consumer electronics?",
        answer = "No. All technical evaluation focuses strictly on commercial, utility-interface, and industrial engineering hardware ecosystems.",
        relatedIds = listOf("gen-1", "oem-1", "sol-1")
    ),

    // 16. Career & Professional Opportunities (6)
    FaqItem(
        id = "car-1",
        category = FaqCategory.CAREERS_OPPORTUNITIES,
        question = "Does KAVENRIDGE currently list fixed full-time job openings in this app?",
        answer = "Not directly inside the app right now. KAVENRIDGE is an emerging enterprise and avoids posting misleading or speculative headcount claims before specific project roles open.",
        relatedIds = listOf("lead-2", "gen-4", "car-2")
    ),
    FaqItem(
        id = "car-2",
        category = FaqCategory.CAREERS_OPPORTUNITIES,
        question = "Can experienced engineers express interest in future collaboration?",
        answer = "Yes. Licensed electrical engineers, solar designers, PLC/SCADA specialists, and project planners may reach out to introduce their background and domain experience.",
        relatedIds = listOf("lead-5", "car-3", "cont-1")
    ),
    FaqItem(
        id = "car-3",
        category = FaqCategory.CAREERS_OPPORTUNITIES,
        question = "How should professionals submit an expression of interest responsibly?",
        answer = "Send a concise introduction summarizing core engineering qualifications and region via kavenridge.group@gmail.com; avoid attaching unsolicited sensitive identity documents.",
        relatedIds = listOf("car-2", "legal-1", "cont-1")
    ),
    FaqItem(
        id = "car-4",
        category = FaqCategory.CAREERS_OPPORTUNITIES,
        question = "What engineering mindsets align well with KAVENRIDGE?",
        answer = "Safety-first electrical rigor, honest communication about technical constraints, thorough documentation habits, and collaborative respect across site and design disciplines.",
        relatedIds = listOf("id-4", "eng-1", "elec-3")
    ),
    FaqItem(
        id = "car-5",
        category = FaqCategory.CAREERS_OPPORTUNITIES,
        question = "Does KAVENRIDGE charge any recruitment or onboarding fees?",
        answer = "No. KAVENRIDGE never charges candidates any application, assessment, or placement fees. Report any impersonation immediately to kavenridge.group@gmail.com.",
        relatedIds = listOf("gen-6", "legal-5", "cont-1")
    ),
    FaqItem(
        id = "car-6",
        category = FaqCategory.CAREERS_OPPORTUNITIES,
        question = "Where will formal career announcements be published in the future?",
        answer = "Confirmed institutional announcements and future hiring notices will be shared on official KAVENRIDGE web and social channels (@KavenridgeGroup / @kavenridge_group).",
        relatedIds = listOf("lead-6", "gen-6", "car-1")
    ),

    // 17. Contact & Enquiries (6)
    FaqItem(
        id = "cont-1",
        category = FaqCategory.CONTACT_ENQUIRIES,
        question = "What is the official business email address of KAVENRIDGE?",
        answer = "The official corporate email address is kavenridge.group@gmail.com. Both the 'Compose Email' button and 'Send via Email App' fallback pre-address directly to this inbox.",
        relatedIds = listOf("gen-6", "cont-2", "cont-6")
    ),
    FaqItem(
        id = "cont-2",
        category = FaqCategory.CONTACT_ENQUIRIES,
        question = "What information is required to submit an inquiry in the app?",
        answer = "The contact form validates seven fields over HTTPS: Full Name, Company/Organization, Business Email, Country/Region, Inquiry Category, Subject, and an Inquiry Message of at least 20 characters.",
        relatedIds = listOf("cont-3", "cont-4", "legal-1")
    ),
    FaqItem(
        id = "cont-3",
        category = FaqCategory.CONTACT_ENQUIRIES,
        question = "How does online enquiry submission work with the corporate API?",
        answer = "Submissions transmit securely via HTTPS POST to the corporate Worker endpoint (/api/contact), which validates fields and issues a reference ID (e.g., KR-XXXX). Durable server storage requires the external KAVENRIDGE_STORE KV binding on the Cloudflare Worker; when uncertain or offline, Direct Email ensures reliable delivery.",
        relatedIds = listOf("cont-2", "cont-6", "legal-4")
    ),
    FaqItem(
        id = "cont-4",
        category = FaqCategory.CONTACT_ENQUIRIES,
        question = "Why does the form prevent duplicate submissions of identical messages?",
        answer = "Duplicate-submission protection computes a local SHA-256 fingerprint of an already-acknowledged inquiry to prevent accidental double clicks or repeated network submissions.",
        relatedIds = listOf("cont-2", "cont-3", "legal-1")
    ),
    FaqItem(
        id = "cont-5",
        category = FaqCategory.CONTACT_ENQUIRIES,
        question = "What are KAVENRIDGE's verified official social channels?",
        answer = "Official X Profile: https://x.com/KavenridgeGroup, Official X Video Post: official @KavenridgeGroup announcement, Official YouTube Channel: https://youtube.com/@kavenridge_group, and Official Corporate Film Short.",
        relatedIds = listOf("gen-6", "id-6", "lead-6")
    ),
    FaqItem(
        id = "cont-6",
        category = FaqCategory.CONTACT_ENQUIRIES,
        question = "What should I do if the online enquiry form times out or fails?",
        answer = "Your entered form fields remain preserved. Simply tap 'Send via Email App' inside the notice banner to open your device mail app pre-filled to kavenridge.group@gmail.com.",
        relatedIds = listOf("cont-1", "cont-3", "legal-6")
    ),

    // 18. Legal, Privacy & Application Support (6)
    FaqItem(
        id = "legal-1",
        category = FaqCategory.LEGAL_PRIVACY_SUPPORT,
        question = "How does this Android application protect user privacy?",
        answer = "The app requests only the minimum INTERNET permission, disables cleartext HTTP traffic, disables Android cloud/device auto-backup for local preferences, and collects zero background analytics, location, camera, or contacts data.",
        relatedIds = listOf("legal-2", "legal-4", "cont-2")
    ),
    FaqItem(
        id = "legal-2",
        category = FaqCategory.LEGAL_PRIVACY_SUPPORT,
        question = "How are external links validated inside the application?",
        answer = "Every external URL passes strict validation allowing only well-formed HTTPS links without embedded userinfo or control characters before launching an external browser.",
        relatedIds = listOf("legal-1", "gen-6", "legal-5")
    ),
    FaqItem(
        id = "legal-3",
        category = FaqCategory.LEGAL_PRIVACY_SUPPORT,
        question = "How do I switch between Corporate Light, Midnight Dark, and System themes?",
        answer = "Open Settings from the navigation drawer (or top appearance selector) to switch between System Default, Midnight Dark, and Corporate Light. Your selection persists locally via Jetpack DataStore.",
        relatedIds = listOf("id-5", "legal-1", "legal-6")
    ),
    FaqItem(
        id = "legal-4",
        category = FaqCategory.LEGAL_PRIVACY_SUPPORT,
        question = "Why does the app point to the Workers web address instead of kavenridge.site right now?",
        answer = "Custom domain DNS for kavenridge.site was previously inactive/unverified. To prevent broken links, the app defaults to the verified live corporate web platform URL while keeping the origin centrally configurable in build configuration.",
        relatedIds = listOf("cont-3", "gen-6", "legal-2")
    ),
    FaqItem(
        id = "legal-5",
        category = FaqCategory.LEGAL_PRIVACY_SUPPORT,
        question = "How do I report suspected impersonation or a security bug in the app?",
        answer = "Please report security issues, broken links, or unauthorized impersonation immediately to kavenridge.group@gmail.com with 'Security / App Support' in the subject line.",
        relatedIds = listOf("car-5", "gen-6", "cont-1")
    ),
    FaqItem(
        id = "legal-6",
        category = FaqCategory.LEGAL_PRIVACY_SUPPORT,
        question = "Why does Corporate Film open externally on YouTube or X by default?",
        answer = "Official published video links open natively via YouTube or X so viewers receive reliable playback without unverified embedded third-party streams; an optional HTTPS MP4 master URL can also be configured securely at build time.",
        relatedIds = listOf("id-6", "cont-5", "legal-2")
    )
)
