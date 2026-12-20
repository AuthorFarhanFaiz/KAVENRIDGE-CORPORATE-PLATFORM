package com.kavenridge.group.ui.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.kavenridge.group.data.model.BusinessDivision
import com.kavenridge.group.data.model.InquiryCategory
import com.kavenridge.group.data.model.InquiryFormUiState
import com.kavenridge.group.data.model.InquirySubmissionState
import com.kavenridge.group.data.model.ThemePreference
import com.kavenridge.group.data.network.ContactSubmissionPayload
import com.kavenridge.group.data.network.CorporateContactGateway
import com.kavenridge.group.data.network.HttpsCorporateContactService
import com.kavenridge.group.data.preferences.ThemePreferencesRepository
import com.kavenridge.group.util.SecurityValidator
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

class CorporateAppViewModel(
    private val themePreferencesRepository: ThemePreferencesRepository? = null,
    private val contactGateway: CorporateContactGateway = HttpsCorporateContactService()
) : ViewModel() {

    private val fallbackTheme = MutableStateFlow(ThemePreference.SYSTEM)

    val themePreference: StateFlow<ThemePreference> =
        themePreferencesRepository?.themePreference?.stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = ThemePreference.SYSTEM
        ) ?: fallbackTheme.asStateFlow()

    private val _inquiryForm = MutableStateFlow(InquiryFormUiState())
    val inquiryForm: StateFlow<InquiryFormUiState> = _inquiryForm.asStateFlow()

    fun setThemePreference(preference: ThemePreference) {
        if (themePreferencesRepository != null) {
            viewModelScope.launch {
                themePreferencesRepository.setThemePreference(preference)
            }
        } else {
            fallbackTheme.value = preference
        }
    }

    fun updateFullName(value: String) {
        _inquiryForm.update { state ->
            state.copy(
                fullName = value,
                fieldErrors = state.fieldErrors - "fullName",
                submissionState = InquirySubmissionState.Idle
            )
        }
    }

    fun updateOrganization(value: String) {
        _inquiryForm.update { state ->
            state.copy(
                organization = value,
                fieldErrors = state.fieldErrors - "organization",
                submissionState = InquirySubmissionState.Idle
            )
        }
    }

    fun updateEmail(value: String) {
        _inquiryForm.update { state ->
            state.copy(
                email = value,
                fieldErrors = state.fieldErrors - "email",
                submissionState = InquirySubmissionState.Idle
            )
        }
    }

    fun selectCategory(category: InquiryCategory) {
        _inquiryForm.update { state ->
            state.copy(
                category = category,
                submissionState = InquirySubmissionState.Idle
            )
        }
    }

    fun updateMessage(value: String) {
        _inquiryForm.update { state ->
            state.copy(
                message = value,
                fieldErrors = state.fieldErrors - "message",
                submissionState = InquirySubmissionState.Idle
            )
        }
    }

    fun prepareDivisionInquiry(division: BusinessDivision) {
        _inquiryForm.update { state ->
            val prompt = if (state.message.isBlank()) {
                "Inquiry regarding ${division.title}: "
            } else {
                state.message
            }
            state.copy(
                category = division.defaultInquiryCategory,
                message = prompt,
                fieldErrors = emptyMap(),
                submissionState = InquirySubmissionState.Idle
            )
        }
    }

    fun prepareCategoryInquiry(category: InquiryCategory, topic: String? = null) {
        _inquiryForm.update { state ->
            val prompt = if (state.message.isBlank() && !topic.isNullOrBlank()) {
                "Inquiry regarding $topic: "
            } else {
                state.message
            }
            state.copy(
                category = category,
                message = prompt,
                fieldErrors = emptyMap(),
                submissionState = InquirySubmissionState.Idle
            )
        }
    }

    fun submitInquiry() {
        val current = _inquiryForm.value
        if (current.submissionState is InquirySubmissionState.Submitting) return

        val validation = SecurityValidator.validateInquiryForm(
            fullName = current.fullName,
            organization = current.organization,
            email = current.email,
            category = current.category,
            message = current.message
        )

        if (!validation.isValid) {
            _inquiryForm.update { it.copy(fieldErrors = validation.fieldErrors) }
            return
        }

        _inquiryForm.update {
            it.copy(
                fieldErrors = emptyMap(),
                submissionState = InquirySubmissionState.Submitting
            )
        }

        viewModelScope.launch {
            val subject = "${validation.category.displayName} — ${validation.sanitizedOrganization}"
            val result = contactGateway.submitInquiry(
                ContactSubmissionPayload(
                    fullName = validation.sanitizedFullName,
                    organization = validation.sanitizedOrganization,
                    email = validation.sanitizedEmail,
                    category = validation.category,
                    subject = subject,
                    message = validation.sanitizedMessage
                )
            )

            result.onSuccess { referenceId ->
                _inquiryForm.value = InquiryFormUiState(
                    category = validation.category,
                    submissionState = InquirySubmissionState.SubmittedSuccess(referenceId)
                )
            }.onFailure { error ->
                _inquiryForm.update {
                    it.copy(
                        submissionState = InquirySubmissionState.BackendUnavailableError(
                            message = error.message
                                ?: "Online submission could not be confirmed. Use Direct Email below to send via your mail app.",
                            canHandoffToEmail = true
                        )
                    )
                }
            }
        }
    }

    fun dismissStatus() {
        _inquiryForm.update { it.copy(submissionState = InquirySubmissionState.Idle) }
    }

    class Factory(
        private val themePreferencesRepository: ThemePreferencesRepository
    ) : ViewModelProvider.Factory {
        @Suppress("UNCHECKED_CAST")
        override fun <T : ViewModel> create(modelClass: Class<T>): T {
            return CorporateAppViewModel(
                themePreferencesRepository = themePreferencesRepository
            ) as T
        }
    }
}
