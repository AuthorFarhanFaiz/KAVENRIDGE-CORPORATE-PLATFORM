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
import com.kavenridge.group.data.network.ContactTimeoutException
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
    private val fallbackHaptics = MutableStateFlow(true)

    val themePreference: StateFlow<ThemePreference> =
        themePreferencesRepository?.themePreference?.stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = ThemePreference.SYSTEM
        ) ?: fallbackTheme.asStateFlow()

    val hapticsEnabled: StateFlow<Boolean> =
        themePreferencesRepository?.hapticsEnabled?.stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = true
        ) ?: fallbackHaptics.asStateFlow()

    private val _inquiryForm = MutableStateFlow(InquiryFormUiState())
    val inquiryForm: StateFlow<InquiryFormUiState> = _inquiryForm.asStateFlow()

    private var lastSubmittedSignature: String? = null
    private var lastReferenceId: String? = null
    private var lastSubmittedAt: String? = null
    private var lastConfirmationEmailDelivered: Boolean = false

    fun setThemePreference(preference: ThemePreference) {
        if (themePreferencesRepository != null) {
            viewModelScope.launch {
                themePreferencesRepository.setThemePreference(preference)
            }
        } else {
            fallbackTheme.value = preference
        }
    }

    fun setHapticsEnabled(enabled: Boolean) {
        if (themePreferencesRepository != null) {
            viewModelScope.launch {
                themePreferencesRepository.setHapticsEnabled(enabled)
            }
        } else {
            fallbackHaptics.value = enabled
        }
    }

    fun updateFullName(value: String) {
        _inquiryForm.update { state ->
            state.copy(
                fullName = value,
                fieldErrors = state.fieldErrors - "fullName",
                submissionState = InquirySubmissionState.Idle,
                duplicateBlockedNotice = false
            )
        }
    }

    fun updateOrganization(value: String) {
        _inquiryForm.update { state ->
            state.copy(
                organization = value,
                fieldErrors = state.fieldErrors - "organization",
                submissionState = InquirySubmissionState.Idle,
                duplicateBlockedNotice = false
            )
        }
    }

    fun updateEmail(value: String) {
        _inquiryForm.update { state ->
            state.copy(
                email = value,
                fieldErrors = state.fieldErrors - "email",
                submissionState = InquirySubmissionState.Idle,
                duplicateBlockedNotice = false
            )
        }
    }

    fun updateCountry(value: String) {
        _inquiryForm.update { state ->
            state.copy(
                country = value,
                fieldErrors = state.fieldErrors - "country",
                submissionState = InquirySubmissionState.Idle,
                duplicateBlockedNotice = false
            )
        }
    }

    fun updateSubject(value: String) {
        _inquiryForm.update { state ->
            state.copy(
                subject = value,
                fieldErrors = state.fieldErrors - "subject",
                submissionState = InquirySubmissionState.Idle,
                duplicateBlockedNotice = false
            )
        }
    }

    fun selectCategory(category: InquiryCategory) {
        _inquiryForm.update { state ->
            state.copy(
                category = category,
                submissionState = InquirySubmissionState.Idle,
                duplicateBlockedNotice = false
            )
        }
    }

    fun updateMessage(value: String) {
        _inquiryForm.update { state ->
            state.copy(
                message = value,
                fieldErrors = state.fieldErrors - "message",
                submissionState = InquirySubmissionState.Idle,
                duplicateBlockedNotice = false
            )
        }
    }

    fun prepareDivisionInquiry(division: BusinessDivision) {
        _inquiryForm.update { state ->
            val subject = if (state.subject.isBlank()) division.title else state.subject
            val prompt = if (state.message.isBlank()) {
                "Inquiry regarding ${division.title}: "
            } else {
                state.message
            }
            state.copy(
                category = division.defaultInquiryCategory,
                subject = subject,
                message = prompt,
                fieldErrors = emptyMap(),
                submissionState = InquirySubmissionState.Idle,
                duplicateBlockedNotice = false
            )
        }
    }

    fun prepareCategoryInquiry(category: InquiryCategory, topic: String? = null) {
        _inquiryForm.update { state ->
            val subject = if (state.subject.isBlank() && !topic.isNullOrBlank()) topic else state.subject
            val prompt = if (state.message.isBlank() && !topic.isNullOrBlank()) {
                "Inquiry regarding $topic: "
            } else {
                state.message
            }
            state.copy(
                category = category,
                subject = subject,
                message = prompt,
                fieldErrors = emptyMap(),
                submissionState = InquirySubmissionState.Idle,
                duplicateBlockedNotice = false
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
            country = current.country,
            category = current.category,
            subject = current.subject,
            message = current.message
        )

        if (!validation.isValid) {
            _inquiryForm.update {
                it.copy(
                    fieldErrors = validation.fieldErrors,
                    duplicateBlockedNotice = false
                )
            }
            return
        }

        val signature = SecurityValidator.computeSubmissionSignature(
            fullName = validation.sanitizedFullName,
            organization = validation.sanitizedOrganization,
            email = validation.sanitizedEmail,
            country = validation.sanitizedCountry,
            category = validation.category,
            subject = validation.sanitizedSubject,
            message = validation.sanitizedMessage
        )

        if (signature == lastSubmittedSignature && lastReferenceId != null) {
            _inquiryForm.update {
                it.copy(
                    duplicateBlockedNotice = true,
                    submissionState = InquirySubmissionState.ServerAcknowledged(
                        referenceId = lastReferenceId!!,
                        submittedAt = lastSubmittedAt.orEmpty(),
                        confirmationEmailDelivered = lastConfirmationEmailDelivered
                    )
                )
            }
            return
        }

        _inquiryForm.update {
            it.copy(
                fieldErrors = emptyMap(),
                duplicateBlockedNotice = false,
                submissionState = InquirySubmissionState.Submitting
            )
        }

        viewModelScope.launch {
            val result = contactGateway.submitInquiry(
                ContactSubmissionPayload(
                    fullName = validation.sanitizedFullName,
                    organization = validation.sanitizedOrganization,
                    email = validation.sanitizedEmail,
                    country = validation.sanitizedCountry,
                    category = validation.category,
                    subject = validation.sanitizedSubject,
                    message = validation.sanitizedMessage
                )
            )

            result.onSuccess { receipt ->
                lastSubmittedSignature = signature
                lastReferenceId = receipt.referenceId
                lastSubmittedAt = receipt.submittedAt
                lastConfirmationEmailDelivered = receipt.confirmationEmailDelivered
                _inquiryForm.update {
                    it.copy(
                        submissionState = InquirySubmissionState.ServerAcknowledged(
                            referenceId = receipt.referenceId,
                            submittedAt = receipt.submittedAt,
                            confirmationEmailDelivered = receipt.confirmationEmailDelivered
                        )
                    )
                }
            }.onFailure { error ->
                val isTimeout = error is ContactTimeoutException
                _inquiryForm.update {
                    it.copy(
                        submissionState = InquirySubmissionState.BackendUnavailableError(
                            message = error.message
                                ?: "Online submission could not be confirmed. Use Direct Email below to send via your mail app.",
                            isTimeout = isTimeout,
                            canHandoffToEmail = true
                        )
                    )
                }
            }
        }
    }

    fun resetInquiryForm() {
        _inquiryForm.value = InquiryFormUiState(category = _inquiryForm.value.category)
    }

    fun dismissStatus() {
        _inquiryForm.update {
            it.copy(
                submissionState = InquirySubmissionState.Idle,
                duplicateBlockedNotice = false
            )
        }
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
