package com.kavenridge.group.data

import com.kavenridge.group.BuildConfig
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.io.OutputStreamWriter
import java.net.HttpURLConnection
import java.net.URL

data class BusinessSector(
    val index: String,
    val title: String,
    val summary: String,
    val capabilityNote: String,
    val technologies: List<String>
)

data class SolutionArea(
    val index: String,
    val title: String,
    val category: String,
    val description: String
)

data class InsightItem(
    val title: String,
    val category: String,
    val publishedAt: String,
    val readTime: String,
    val excerpt: String,
    val body: List<String>
)

data class LeadershipRole(
    val index: String,
    val title: String,
    val unit: String,
    val mandate: String
)

object KavenridgeRepository {
    const val CONTACT_EMAIL = BuildConfig.CONTACT_EMAIL
    const val TAGLINE = "Engineering Strength. Global Progress."
    const val HERO_COPY =
        "KAVENRIDGE GROUP OF INDUSTRIES is an emerging engineering and industrial group focused on energy, power, infrastructure and industrial technologies. We aim to build meaningful industrial capabilities through engineering excellence, innovation and strategic partnerships."

    val sectors = listOf(
        BusinessSector(
            index = "01",
            title = "Electrical Engineering & Power Solutions",
            summary = "Foundational electrical engineering, power distribution architecture, substation coordination, and resilient grid infrastructure.",
            capabilityNote = "Emerging Capability — Structuring engineering standards and strategic OEM alliances.",
            technologies = listOf(
                "Medium- and high-voltage switchgear architectures",
                "Substation protection and relay coordination",
                "Power transformer specification and reliability planning"
            )
        ),
        BusinessSector(
            index = "02",
            title = "Energy & Renewable Solutions",
            summary = "Solar generation systems, clean energy integration, and scalable renewable infrastructure for industrial resilience.",
            capabilityNote = "Developing Focus — Engaging solar, inverter, and energy storage partners.",
            technologies = listOf(
                "Utility and industrial solar photovoltaic arrays",
                "Hybrid power conversion and microgrid integration",
                "Battery energy storage concepts"
            )
        ),
        BusinessSector(
            index = "03",
            title = "Industrial Automation & Control Systems",
            summary = "Precision process control, electrical control panel engineering, PLC/SCADA systems, and disciplined plant automation.",
            capabilityNote = "Emerging Capability — Building control integration and OT hygiene standards.",
            technologies = listOf(
                "PLC/DCS and SCADA supervision",
                "Custom motor control centers and control panels",
                "Segmented OT telemetry architectures"
            )
        ),
        BusinessSector(
            index = "04",
            title = "Infrastructure & Industrial Engineering",
            summary = "Technical coordination, industrial facility planning, and multidisciplinary engineering support.",
            capabilityNote = "Developing Focus — Structured around future infrastructure partnerships.",
            technologies = listOf(
                "Multidisciplinary CAD/BIM interface coordination",
                "Balance-of-plant utility planning",
                "Engineering quality governance frameworks"
            )
        ),
        BusinessSector(
            index = "05",
            title = "Industrial Technologies",
            summary = "Integration of modern industrial equipment, condition diagnostics, and selective international technology partnerships.",
            capabilityNote = "Emerging Capability — Welcoming industrial OEMs for technical dialogue.",
            technologies = listOf(
                "Condition monitoring and diagnostic instrumentation",
                "Modular industrial subsystems",
                "Standards-based industrial hardware integration"
            )
        ),
        BusinessSector(
            index = "06",
            title = "Energy Management Solutions",
            summary = "Sub-metering, power quality optimization, and structured efficiency frameworks across industrial operations.",
            capabilityNote = "Developing Focus — Formulating power monitoring blueprints.",
            technologies = listOf(
                "Revenue-grade digital sub-metering",
                "Harmonic filtering and power factor optimization",
                "Continuous energy performance reporting"
            )
        )
    )

    val solutions = listOf(
        SolutionArea("01", "Power & Electrical Systems", "Power Infrastructure", "Planned distribution, transformer integration, and substation coordination frameworks."),
        SolutionArea("02", "Energy & Renewable Infrastructure", "Clean Energy", "Scalable solar PV and hybrid clean-energy architectures for industrial facilities."),
        SolutionArea("03", "Industrial Automation", "Automation & Control", "Deterministic PLC/SCADA and custom control panel engineering concepts."),
        SolutionArea("04", "Electrical Installation & Maintenance", "Lifecycle Reliability", "Structured preventive inspection and lifecycle asset maintenance frameworks."),
        SolutionArea("05", "Engineering & Technical Services", "Advisory & Coordination", "Multidisciplinary feasibility evaluations and technical coordination."),
        SolutionArea("06", "Energy Management", "Efficiency & Monitoring", "Feeder-level metering and power loss optimization programs."),
        SolutionArea("07", "Industrial Technology Integration", "Systems Integration", "Selective integration of field-proven industrial equipment alongside OEM partners.")
    )

    val principles = listOf(
        "Engineering Excellence",
        "Technical Integrity",
        "Quality & Reliability",
        "Innovation & Technology",
        "Strategic Partnerships",
        "Sustainable Development"
    )

    val leadershipRoles = listOf(
        LeadershipRole(
            "01",
            "Founder & Chief Executive Officer",
            "Executive Office",
            "Provides strategic leadership, corporate governance oversight, long-term capital direction, and international partnership development."
        ),
        LeadershipRole(
            "02",
            "Engineering Leadership",
            "Technical Governance",
            "Oversees technical standards, feasibility evaluations, electrical safety frameworks, and engineering quality assurance."
        ),
        LeadershipRole(
            "03",
            "Technical Professionals",
            "Multidisciplinary Specialists",
            "Engineering, controls, energy systems, and infrastructure specialists collaborating across scoping and technical coordination."
        )
    )

    val insights = listOf(
        InsightItem(
            title = "Designing Resilient Industrial Power Distribution for Evolving Grid Demands",
            category = "Electrical Engineering",
            publishedAt = "2026-11-12",
            readTime = "5 min read",
            excerpt = "Why selectivity, thermal margin, and modular switchgear topology determine long-term power reliability.",
            body = listOf(
                "Industrial power infrastructure is frequently specified around steady-state demand, yet disruptions arise during transient faults, motor starts, and voltage sags.",
                "Treating relay selectivity and fault isolation as foundational parameters ensures downstream faults clear within milliseconds without cascading outages.",
                "KAVENRIDGE emphasizes conservative thermal sizing, clear single-line documentation, and maintainable equipment standards from the earliest feasibility stage."
            )
        ),
        InsightItem(
            title = "Integrating Utility-Scale Solar Generation with Industrial Load Profiles",
            category = "Renewable Energy",
            publishedAt = "2026-10-28",
            readTime = "6 min read",
            excerpt = "Addressing intermittency, reactive power capability, and balance-of-plant engineering for industrial loads.",
            body = listOf(
                "Renewable adoption succeeds when generation assets are engineered as integral parts of the facility electrical network.",
                "Bridging solar noon generation peaks with industrial shift schedules requires load-curve analysis, smart inverter control, and targeted storage buffering.",
                "Balance-of-plant coordination and inverter thermal derating govern lifetime yield as strongly as module efficiency."
            )
        ),
        InsightItem(
            title = "Deterministic Control and OT Hygiene in Modern Industrial Automation",
            category = "Industrial Automation",
            publishedAt = "2026-10-09",
            readTime = "5 min read",
            excerpt = "Balancing real-time PLC determinism with secure operational telemetry and clean control panel architecture.",
            body = listOf(
                "As plants connect more sensors and drives, the boundary between deterministic machine control and enterprise networks demands strict separation.",
                "Safety interlocks and primary protection loops belong in dedicated hardware or safety-rated PLC logic—never dependent on non-deterministic software layers."
            )
        )
    )

    suspend fun submitContactEnquiry(
        fullName: String,
        company: String,
        email: String,
        country: String,
        category: String,
        subject: String,
        message: String
    ): Result<String> = withContext(Dispatchers.IO) {
        val baseUrl = BuildConfig.API_BASE_URL.trimEnd('/')
        if (baseUrl.isBlank()) {
            return@withContext Result.failure(IllegalStateException("API_NOT_CONFIGURED"))
        }
        return@withContext try {
            val url = URL("$baseUrl/api/contact")
            val conn = (url.openConnection() as HttpURLConnection).apply {
                requestMethod = "POST"
                connectTimeout = 10_000
                readTimeout = 10_000
                doOutput = true
                setRequestProperty("Content-Type", "application/json")
                setRequestProperty("X-Requested-With", "XMLHttpRequest")
            }
            val payload = JSONObject().apply {
                put("fullName", fullName)
                put("company", company)
                put("email", email)
                put("country", country)
                put("category", category)
                put("subject", subject)
                put("message", message)
                put("formStartedAt", System.currentTimeMillis() - 5000)
            }
            OutputStreamWriter(conn.outputStream, Charsets.UTF_8).use { writer ->
                writer.write(payload.toString())
            }
            val code = conn.responseCode
            val stream = if (code in 200..299) conn.inputStream else conn.errorStream
            val body = stream?.bufferedReader()?.use { it.readText() }.orEmpty()
            conn.disconnect()
            if (code in 200..299) {
                val ref = JSONObject(body).optString("referenceId", "KR-SUBMITTED")
                Result.success(ref)
            } else {
                val err = JSONObject(body).optString("error", "Submission failed.")
                Result.failure(IllegalStateException(err))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
