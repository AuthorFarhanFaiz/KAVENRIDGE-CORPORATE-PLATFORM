package com.kavenridge.group.data.model

import androidx.annotation.DrawableRes

enum class ThemePreference(val label: String) {
    SYSTEM("System Default"),
    DARK("Midnight Dark"),
    LIGHT("Corporate Light")
}

/**
 * Business inquiry categories mapped 1:1 to Worker ENQUIRY_TYPES in worker/index.ts.
 */
enum class InquiryCategory(
    val displayName: String,
    val workerEnquiryType: String
) {
    GENERAL_BUSINESS("General Business Inquiry", "General Business Enquiry"),
    INDUSTRIAL_PARTNERSHIPS("Strategic Partnership", "Strategic Partnership"),
    INVESTMENT_CORPORATE("Investment Discussion", "Investment Discussion"),
    ENGINEERING_COLLABORATION("Engineering Collaboration", "Engineering Collaboration"),
    TECHNOLOGY_PARTNERSHIPS("Supplier / OEM Collaboration", "Supplier / OEM Enquiry"),
    ENERGY_RENEWABLE("Project Discussion", "Project Discussion"),
    OTHER("Other Inquiry", "Other")
}

data class BusinessDivision(
    val id: String,
    val code: String,
    val title: String,
    val shortTitle: String,
    val summary: String,
    val overview: String,
    @DrawableRes val imageResId: Int,
    val imageDescription: String,
    val focusAreas: List<String>,
    val emergingStageNote: String,
    val plannedServices: List<String>,
    val plannedActivities: List<String>,
    val futureDirection: List<String>,
    val defaultInquiryCategory: InquiryCategory
)

data class SolutionDomain(
    val index: String,
    val title: String,
    val category: String,
    val requirement: String,
    val approach: String,
    val applications: List<String>,
    val inquiryCategory: InquiryCategory
)

data class CorporateSection(
    val index: String,
    val title: String,
    val body: String
)

data class CorporateValue(
    val index: String,
    val title: String,
    val description: String
)

data class PartnershipTrack(
    val index: String,
    val title: String,
    val audience: String,
    val description: String,
    val collaborationScope: List<String>,
    val inquiryCategory: InquiryCategory
)

data class OemCategoryFocus(
    val code: String,
    val category: String,
    val equipmentScope: String,
    val qualificationExpectations: List<String>
)

sealed interface InquirySubmissionState {
    data object Idle : InquirySubmissionState
    data object Submitting : InquirySubmissionState
    data class ServerAcknowledged(
        val referenceId: String,
        val submittedAt: String,
        val confirmationEmailDelivered: Boolean = false
    ) : InquirySubmissionState
    data class BackendUnavailableError(
        val message: String,
        val isTimeout: Boolean = false,
        val canHandoffToEmail: Boolean = true
    ) : InquirySubmissionState
}

data class InquiryFormUiState(
    val fullName: String = "",
    val organization: String = "",
    val email: String = "",
    val country: String = "",
    val subject: String = "",
    val category: InquiryCategory = InquiryCategory.GENERAL_BUSINESS,
    val message: String = "",
    val fieldErrors: Map<String, String> = emptyMap(),
    val submissionState: InquirySubmissionState = InquirySubmissionState.Idle,
    val duplicateBlockedNotice: Boolean = false
)
