package com.kavenridge.group.data.model

enum class FaqCategory(
    val number: Int,
    val title: String
) {
    GENERAL_COMPANY(1, "General Company Information"),
    CORPORATE_IDENTITY(2, "Corporate Identity & Vision"),
    FOUNDER_LEADERSHIP(3, "Founder & Leadership"),
    ELECTRICAL_ENGINEERING(4, "Electrical Engineering"),
    POWER_SYSTEMS(5, "Power Systems & Substations"),
    RENEWABLE_SOLAR(6, "Renewable Energy & Solar"),
    INDUSTRIAL_AUTOMATION(7, "Industrial Automation"),
    CONTROL_SYSTEMS(8, "Control Systems"),
    INDUSTRIAL_INFRASTRUCTURE(9, "Industrial Infrastructure"),
    ENERGY_MANAGEMENT(10, "Energy Management"),
    TECHNICAL_SERVICES(11, "Technical Services"),
    ENGINEERING_CAPABILITIES(12, "Engineering Capabilities"),
    PROJECT_ENGAGEMENT(13, "Project Engagement"),
    BUSINESS_PARTNERSHIPS(14, "Business Partnerships"),
    OEM_SUPPLIER(15, "OEM & Supplier Collaboration"),
    CAREERS_OPPORTUNITIES(16, "Career & Professional Opportunities"),
    CONTACT_ENQUIRIES(17, "Contact & Enquiries"),
    LEGAL_PRIVACY_SUPPORT(18, "Legal, Privacy & Application Support")
}

data class FaqItem(
    val id: String,
    val category: FaqCategory,
    val question: String,
    val answer: String,
    val relatedIds: List<String> = emptyList()
)
