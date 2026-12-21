package com.kavenridge.group.data.repository

import com.kavenridge.group.BuildConfig
import com.kavenridge.group.R
import com.kavenridge.group.data.model.BusinessDivision
import com.kavenridge.group.data.model.CorporateSection
import com.kavenridge.group.data.model.CorporateValue
import com.kavenridge.group.data.model.InquiryCategory
import com.kavenridge.group.data.model.OemCategoryFocus
import com.kavenridge.group.data.model.PartnershipTrack
import com.kavenridge.group.data.model.SolutionDomain

object KavenridgeCorporateData {
    const val COMPANY_NAME = "KAVENRIDGE GROUP OF INDUSTRIES"
    const val SHORT_NAME = "KAVENRIDGE"
    const val TAGLINE = "Engineering Strength. Global Progress."
    const val FOUNDER_NAME = "Farhan Faiz"
    const val FOUNDER_TITLE = "Founder & Chief Executive Officer"

    const val CONTACT_EMAIL = BuildConfig.CONTACT_EMAIL
    const val WEBSITE_URL = BuildConfig.WEBSITE_URL
    const val CORPORATE_FILM_MP4_URL = BuildConfig.CORPORATE_FILM_MP4_URL

    const val X_HANDLE = "@KavenridgeGroup"
    const val X_PROFILE_URL = "https://x.com/KavenridgeGroup"
    const val X_VIDEO_POST_URL =
        "https://x.com/KavenridgeGroup/status/2134234008619737555?a=7BEDQL3SqtlNxhPfpQg&s=19"

    const val YOUTUBE_HANDLE = "@kavenridge_group"
    const val YOUTUBE_CHANNEL_URL = "https://youtube.com/@kavenridge_group"
    const val YOUTUBE_SHORT_URL = "https://youtube.com/shorts/2jBQbgywVec?si=oqTe00wtlXejLewL"

    const val HERO_INTRO =
        "KAVENRIDGE GROUP OF INDUSTRIES is an emerging international engineering, energy, and industrial enterprise focused on electrical power systems, clean energy, plant automation, and durable industrial infrastructure."

    const val STRATEGIC_VISION_SUMMARY =
        "Structured with engineering rigor and transparent governance, KAVENRIDGE builds foundational technical frameworks and strategic alliances with OEMs, EPC firms, technology partners, and institutional collaborators."

    const val FILM_TITLE = "Official Corporate Introduction Film"
    const val FILM_SUBTITLE =
        "Presenting the industrial direction, engineering principles, and international ambition of KAVENRIDGE GROUP OF INDUSTRIES."

    val divisions: List<BusinessDivision> = listOf(
        BusinessDivision(
            id = "electrical-power",
            code = "DIVISION A",
            title = "Electrical Engineering & Power Systems",
            shortTitle = "Electrical & Power Systems",
            summary = "Electrical engineering, power-system technologies, electrical infrastructure, power distribution, and technical engineering solutions.",
            overview = "Electrical Engineering & Power Systems forms a foundational pillar of KAVENRIDGE GROUP OF INDUSTRIES. We are structuring technical frameworks and partner dialogues focused on industrial power distribution, substation coordination, and resilient electrical network design.",
            imageResId = R.drawable.img_division_electrical_power,
            imageDescription = "High-voltage electrical substation transformers and switchgear infrastructure",
            focusAreas = listOf(
                "Electrical engineering",
                "Power-system technologies",
                "Electrical infrastructure",
                "Power distribution",
                "Technical engineering solutions"
            ),
            emergingStageNote = "Emerging capability under structured development with switchgear OEMs and specialized engineering alliances.",
            plannedServices = listOf(
                "Industrial LV/MV power distribution design frameworks (planned)",
                "Protection selectivity & fault-isolation studies (intended with partner engineers)",
                "Substation switchgear specification coordination (subject to project requirements)"
            ),
            plannedActivities = listOf(
                "Single-line power distribution architecture and selective protection planning",
                "Industrial electrical room and medium-voltage substation interface coordination",
                "Transformer and switchgear technical specification frameworks"
            ),
            futureDirection = listOf(
                "Scalable industrial power distribution delivery through qualified EPC and engineering partnerships",
                "Grid-interconnection technical support for industrial parks"
            ),
            defaultInquiryCategory = InquiryCategory.ENGINEERING_COLLABORATION
        ),
        BusinessDivision(
            id = "renewable-solar",
            code = "DIVISION B",
            title = "Renewable Energy & Solar Solutions",
            shortTitle = "Renewable & Solar",
            summary = "Solar energy technologies, renewable energy integration, industrial energy efficiency, and sustainable power solutions.",
            overview = "Renewable Energy & Solar Solutions concentrates on clean power integration designed around industrial demand profiles. KAVENRIDGE is building relationships with solar technology providers, inverter manufacturers, and EPC organizations.",
            imageResId = R.drawable.img_division_renewable_solar,
            imageDescription = "Utility-scale monocrystalline solar photovoltaic installation",
            focusAreas = listOf(
                "Solar energy technologies",
                "Renewable energy",
                "Energy efficiency",
                "Sustainable power solutions"
            ),
            emergingStageNote = "Developing focus engaging solar photovoltaic, inverter, and energy storage technology partners.",
            plannedServices = listOf(
                "Commercial & industrial solar PV feasibility scoping (planned)",
                "Inverter, balance-of-plant & grid-tie engineering coordination (intended)",
                "Hybrid solar-plus-storage architecture evaluation (subject to site requirements)"
            ),
            plannedActivities = listOf(
                "Industrial solar photovoltaic feasibility scoping and load alignment",
                "Balance-of-plant electrical integration planning with renewable EPC partners",
                "Hybrid clean-energy and grid-synchronization concepts"
            ),
            futureDirection = listOf(
                "Commercial and industrial captive solar infrastructure deployment with certified partners",
                "Integrated solar-plus-storage concepts for resilient industrial facilities"
            ),
            defaultInquiryCategory = InquiryCategory.ENERGY_RENEWABLE
        ),
        BusinessDivision(
            id = "industrial-automation",
            code = "DIVISION C",
            title = "Industrial Automation & Control Systems",
            shortTitle = "Automation & Control",
            summary = "Industrial automation, control technologies, process monitoring, and intelligent industrial systems.",
            overview = "Industrial Automation & Control Systems addresses deterministic machine control, real-time process visibility, and clean control cabinet engineering. KAVENRIDGE evaluates automation ecosystems alongside specialized hardware and integration partners.",
            imageResId = R.drawable.img_division_automation_control,
            imageDescription = "Automated manufacturing line and industrial control cabinets",
            focusAreas = listOf(
                "Industrial automation",
                "Control technologies",
                "Process monitoring",
                "Intelligent industrial systems"
            ),
            emergingStageNote = "Emerging capability aligning PLC/SCADA control philosophies and operational telemetry standards.",
            plannedServices = listOf(
                "PLC/SCADA control architecture & HMI specification frameworks (planned)",
                "Motor Control Center (MCC) & cabinet layout planning (intended)",
                "Process instrumentation & segmented OT telemetry scoping (subject to project requirements)"
            ),
            plannedActivities = listOf(
                "PLC/DCS control architecture scoping and motor control center coordination",
                "Process monitoring and segmented operational telemetry planning",
                "Control system modernization evaluations with specialized integrators"
            ),
            futureDirection = listOf(
                "Turnkey industrial automation integration across manufacturing and utility installations",
                "Standardized control assembly and factory acceptance workflows"
            ),
            defaultInquiryCategory = InquiryCategory.TECHNOLOGY_PARTNERSHIPS
        ),
        BusinessDivision(
            id = "industrial-infrastructure",
            code = "DIVISION D",
            title = "Industrial Infrastructure & Engineering",
            shortTitle = "Infrastructure & Engineering",
            summary = "Industrial infrastructure, engineering development, technical planning, and structured industrial project support.",
            overview = "Industrial Infrastructure & Engineering bridges electrical, utility, and facility engineering disciplines required for dependable industrial sites. KAVENRIDGE collaborates early with developers and EPCs on disciplined pre-execution planning.",
            imageResId = R.drawable.img_division_industrial_infrastructure,
            imageDescription = "Architectural steel and concrete heavy industrial facility exterior",
            focusAreas = listOf(
                "Industrial infrastructure",
                "Engineering development",
                "Technical planning",
                "Industrial project support"
            ),
            emergingStageNote = "Developing focus structured around multidisciplinary pre-feasibility and EPC technical coordination.",
            plannedServices = listOf(
                "Pre-feasibility industrial site & utility corridor planning (planned)",
                "Cross-disciplinary electrical, civil & mechanical interface reviews (intended)",
                "Technical documentation & readiness coordination (subject to project requirements)"
            ),
            plannedActivities = listOf(
                "Cross-disciplinary technical interface alignment across electrical and civil scopes",
                "Balance-of-plant utility routing and capacity planning frameworks",
                "Documentation readiness reviews prior to site execution"
            ),
            futureDirection = listOf(
                "Long-term participation in industrial zone utility corridors and infrastructure planning",
                "Multidisciplinary engineering support capacity scaled alongside strategic alliances"
            ),
            defaultInquiryCategory = InquiryCategory.INDUSTRIAL_PARTNERSHIPS
        ),
        BusinessDivision(
            id = "energy-management",
            code = "DIVISION E",
            title = "Energy Management & Technical Services",
            shortTitle = "Energy Management",
            summary = "Energy management, technical assessments, engineering support, and operational efficiency frameworks.",
            overview = "Energy Management & Technical Services brings measurement-first discipline to industrial electricity consumption, power quality, and preventive maintenance planning across multi-decade asset lifecycles.",
            imageResId = R.drawable.img_division_energy_management,
            imageDescription = "Industrial energy monitoring consoles and technical operations center",
            focusAreas = listOf(
                "Energy management",
                "Technical assessments",
                "Engineering support",
                "Operational efficiency"
            ),
            emergingStageNote = "Emerging service framework under formulation with instrumentation and metering technology partners.",
            plannedServices = listOf(
                "Industrial sub-metering & power-quality baseline scoping (planned)",
                "Harmonic mitigation & power-factor assessment frameworks (intended)",
                "Preventive electrical reliability & lifecycle maintenance planning (subject to availability)"
            ),
            plannedActivities = listOf(
                "Circuit-level sub-metering and power-quality assessment blueprints",
                "Preventive electrical maintenance scheduling and inspection protocols",
                "Harmonic and power-factor optimization planning"
            ),
            futureDirection = listOf(
                "Structured lifecycle technical support and energy performance governance for industrial operators",
                "Scheduled electrical reliability programs backed by OEM spare-parts channels"
            ),
            defaultInquiryCategory = InquiryCategory.GENERAL_BUSINESS
        )
    )

    val solutions: List<SolutionDomain> = listOf(
        SolutionDomain(
            index = "01",
            title = "Technical Solutions",
            category = "Electrical & Protection Engineering",
            requirement = "Industrial plants and commercial facilities need resilient power distribution designs that isolate faults safely and allow future load expansion.",
            approach = "Structured load profiling, single-line system planning, protection selectivity coordination, and vetted switchgear specification frameworks.",
            applications = listOf(
                "Industrial power rooms & feeder distribution",
                "Substation interface planning",
                "Electrical safety & lockout architecture"
            ),
            inquiryCategory = InquiryCategory.ENGINEERING_COLLABORATION
        ),
        SolutionDomain(
            index = "02",
            title = "Energy Solutions",
            category = "Solar PV & Clean Energy",
            requirement = "Organizations seeking cost stability and sustainability require clean generation concepts engineered to fit actual facility load curves.",
            approach = "Combining solar PV architecture, inverter control evaluation, and balance-of-plant grid synchronization alongside specialized OEMs.",
            applications = listOf(
                "Industrial rooftop & captive solar planning",
                "Hybrid solar-grid integration",
                "Energy storage readiness scoping"
            ),
            inquiryCategory = InquiryCategory.ENERGY_RENEWABLE
        ),
        SolutionDomain(
            index = "03",
            title = "Industrial Technologies",
            category = "Automation, Controls & Telemetry",
            requirement = "Modern operations demand deterministic machine control separated cleanly from enterprise networks, with transparent operator telemetry.",
            approach = "Standardized PLC/SCADA supervision, clean control panel architecture, and instrumentation integration alongside specialized system integrators.",
            applications = listOf(
                "PLC/SCADA modernization concepts",
                "Motor control centers & control cabinets",
                "Process monitoring & diagnostics"
            ),
            inquiryCategory = InquiryCategory.TECHNOLOGY_PARTNERSHIPS
        ),
        SolutionDomain(
            index = "04",
            title = "Engineering Collaboration",
            category = "OEM, EPC & Specialist Alliances",
            requirement = "Complex industrial opportunities require coordinated expertise across licensed engineers, equipment manufacturers, and capital partners.",
            approach = "Transparent partnership framing grounded in realistic scope boundaries, shared technical standards, and accountable milestone governance.",
            applications = listOf(
                "Joint feasibility & technical scoping",
                "OEM equipment qualification",
                "Long-term technical consortia"
            ),
            inquiryCategory = InquiryCategory.INDUSTRIAL_PARTNERSHIPS
        ),
        SolutionDomain(
            index = "05",
            title = "Infrastructure Development",
            category = "Facility Planning & Energy Efficiency",
            requirement = "Industrial developments suffer costly rework when civil, utility, and energy-monitoring interfaces are disconnected during planning.",
            approach = "Pre-execution cross-disciplinary coordination connecting balance-of-plant utilities, digital sub-metering, and lifecycle maintenance planning.",
            applications = listOf(
                "Industrial park utility corridor coordination",
                "Sub-metering & loss-reduction frameworks",
                "Preventive maintenance governance"
            ),
            inquiryCategory = InquiryCategory.GENERAL_BUSINESS
        )
    )

    val aboutSections: List<CorporateSection> = listOf(
        CorporateSection(
            index = "01",
            title = "Who We Are",
            body = "KAVENRIDGE GROUP OF INDUSTRIES is an emerging engineering, energy, and industrial enterprise founded by Farhan Faiz. Operating with technical candor, the organization is structured around five interconnected divisions spanning electrical engineering, renewable solar power, industrial automation, infrastructure planning, and energy management."
        ),
        CorporateSection(
            index = "02",
            title = "Our Vision",
            body = "To grow into an internationally respected engineering and industrial group known for technical integrity, disciplined infrastructure planning, and reliable clean-energy and power-system frameworks."
        ),
        CorporateSection(
            index = "03",
            title = "Our Mission",
            body = "To build enduring industrial capabilities through sound engineering fundamentals, responsible technology adoption, and transparent collaborations with international OEMs, EPC partners, engineers, and investors."
        ),
        CorporateSection(
            index = "04",
            title = "Our Corporate Philosophy",
            body = "Lasting industrial strength depends on accurate calculations, maintainable hardware, workplace electrical safety, and honest communication. We clearly distinguish emerging development initiatives from established commercial delivery."
        ),
        CorporateSection(
            index = "05",
            title = "Our Strategic Direction",
            body = "Phased capability development across our five core divisions, cultivating qualified equipment supplier channels, multidisciplinary engineering alliances, and structured international partnership pathways."
        )
    )

    val values: List<CorporateValue> = listOf(
        CorporateValue("01", "Integrity", "Transparent representation of our emerging stage and ethical conduct in every engagement."),
        CorporateValue("02", "Engineering Rigor", "Disciplined technical documentation, safety-conscious planning, and practical system design."),
        CorporateValue("03", "Pragmatic Innovation", "Adopting proven power, renewable, and automation technologies that address real industrial constraints."),
        CorporateValue("04", "Responsibility", "Commitment to operational safety, environmental stewardship, and resilient infrastructure."),
        CorporateValue("05", "Partnership Focus", "Building durable relationships with manufacturers, EPC contractors, engineers, and strategic partners."),
        CorporateValue("06", "Long-Term Horizon", "Prioritizing sustainable institutional value and governance over short-term claims.")
    )

    const val LEADERSHIP_GOVERNANCE_NOTE =
        "KAVENRIDGE GROUP OF INDUSTRIES maintains strict disclosure standards. Only confirmed executive leadership is published within this corporate platform; additional directors, practice heads, and technical officers will be announced solely upon formal appointment."

    val partnershipTracks: List<PartnershipTrack> = listOf(
        PartnershipTrack(
            index = "A",
            title = "Strategic Investment Discussions",
            audience = "Institutional Investors, Family Offices & Strategic Capital",
            description = "Exploratory conversations with long-horizon investors aligned with industrial engineering, power infrastructure, and renewable energy development. All discussions remain transparent regarding emerging-stage status with no implied returns.",
            collaborationScope = listOf(
                "Long-term corporate growth and sector alignment",
                "Project-level co-investment exploration",
                "Milestone-based capital governance"
            ),
            inquiryCategory = InquiryCategory.INVESTMENT_CORPORATE
        ),
        PartnershipTrack(
            index = "B",
            title = "Engineering Partnerships",
            audience = "Engineering Consultancies, Licensed Specialists & EPC Firms",
            description = "Collaborating with specialized electrical, mechanical, civil, and automation engineering firms to align multidisciplinary technical depth on complex industrial scopes.",
            collaborationScope = listOf(
                "Joint technical scoping and feasibility studies",
                "Multidisciplinary engineering interface reviews",
                "Qualified execution alliances"
            ),
            inquiryCategory = InquiryCategory.ENGINEERING_COLLABORATION
        ),
        PartnershipTrack(
            index = "C",
            title = "Technology Collaboration",
            audience = "Clean Energy, Automation & Grid Technology Innovators",
            description = "Evaluating field-proven technologies across solar PV, energy storage, SCADA telemetry, and industrial diagnostics for integration into planned solutions.",
            collaborationScope = listOf(
                "Technical evaluation and application mapping",
                "System architecture integration planning",
                "Engineering standards knowledge exchange"
            ),
            inquiryCategory = InquiryCategory.ENERGY_RENEWABLE
        ),
        PartnershipTrack(
            index = "D",
            title = "OEM & Supplier Collaboration",
            audience = "Switchgear, Transformer, Solar, Inverter & Control Manufacturers",
            description = "Establishing dependable vendor channels with manufacturers and factory-authorized distributors committed to verifiable quality, documentation, and spare-parts continuity.",
            collaborationScope = listOf(
                "Authorized technical specification alignment",
                "Switchgear, solar PV, and automation hardware sourcing",
                "Factory documentation and product qualification"
            ),
            inquiryCategory = InquiryCategory.TECHNOLOGY_PARTNERSHIPS
        ),
        PartnershipTrack(
            index = "E",
            title = "Industrial Business Opportunities",
            audience = "Industrial Operators, Developers & Commercial Facilities",
            description = "Inviting early scoping discussions with industrial organizations planning facility expansions, electrical upgrades, energy monitoring, or captive solar evaluation.",
            collaborationScope = listOf(
                "Load and facility requirement discovery",
                "Partner-backed feasibility framing",
                "Phased infrastructure preparation"
            ),
            inquiryCategory = InquiryCategory.GENERAL_BUSINESS
        ),
        PartnershipTrack(
            index = "F",
            title = "Long-Term Strategic Alliances",
            audience = "International Groups, EPC Contractors & Developers",
            description = "Building enduring cross-border alliances grounded in technical integrity, clear capability boundaries, and responsible long-term growth.",
            collaborationScope = listOf(
                "Cross-border market development dialogue",
                "Consortium exploration subject to project needs",
                "Institutional capability development"
            ),
            inquiryCategory = InquiryCategory.INDUSTRIAL_PARTNERSHIPS
        )
    )

    val oemCategories: List<OemCategoryFocus> = listOf(
        OemCategoryFocus(
            code = "OEM-01",
            category = "Switchgear, Transformers & Protection",
            equipmentScope = "Medium- and low-voltage switchgear panels, cast-resin & oil-immersed transformers, and microprocessor protection relays.",
            qualificationExpectations = listOf("IEC/IEEE type-test summaries", "Thermal & short-circuit ratings", "Spare-parts continuity assurance")
        ),
        OemCategoryFocus(
            code = "OEM-02",
            category = "Solar Photovoltaic, Inverters & BESS",
            equipmentScope = "Industrial PV modules, string and central inverters, surge protection, AC combiner gear, and certified battery storage units.",
            qualificationExpectations = listOf("Factory warranty disclosures", "Grid-tie compliance documentation", "Commissioning engineering support")
        ),
        OemCategoryFocus(
            code = "OEM-03",
            category = "Industrial Automation, MCCs & Instrumentation",
            equipmentScope = "Industrial PLCs, HMIs, VFDs, motor control centers, revenue-grade energy meters, CT sensors, and power-quality analyzers.",
            qualificationExpectations = listOf("Open fieldbus compatibility", "Comprehensive terminal & wiring manuals", "Authorized distributor traceability")
        )
    )
}
