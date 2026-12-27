package com.kavenridge.group.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.CheckCircle
import androidx.compose.material.icons.outlined.Email
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import com.kavenridge.group.data.model.InquiryCategory
import com.kavenridge.group.data.model.InquiryFormUiState
import com.kavenridge.group.data.model.InquirySubmissionState
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import com.kavenridge.group.ui.components.CorporateCard
import com.kavenridge.group.ui.components.CorporateIcons
import com.kavenridge.group.ui.components.CorporateSectionHeader
import com.kavenridge.group.ui.components.CorporateSharpShape
import com.kavenridge.group.ui.components.OfficialMediaSection
import com.kavenridge.group.ui.components.openBusinessEmail
import com.kavenridge.group.ui.components.openExternalUri
import com.kavenridge.group.ui.theme.AmberNotice
import com.kavenridge.group.ui.theme.EmeraldVerified

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun ContactPartnershipsScreen(
    formState: InquiryFormUiState,
    hapticsEnabled: Boolean,
    onFullNameChange: (String) -> Unit,
    onOrganizationChange: (String) -> Unit,
    onEmailChange: (String) -> Unit,
    onCountryChange: (String) -> Unit,
    onSubjectChange: (String) -> Unit,
    onCategorySelect: (InquiryCategory) -> Unit,
    onMessageChange: (String) -> Unit,
    onSubmitInquiry: () -> Unit,
    onResetForm: () -> Unit,
    onOpenCorporateFilm: () -> Unit,
    onOpenPartnerships: () -> Unit,
    onOpenPrivacyPolicy: () -> Unit,
    onOpenTermsOfUse: () -> Unit
) {
    val context = LocalContext.current
    val haptics = LocalHapticFeedback.current
    val colors = MaterialTheme.colorScheme

    LaunchedEffect(formState.submissionState, hapticsEnabled) {
        if (hapticsEnabled && formState.submissionState is InquirySubmissionState.ServerAcknowledged) {
            haptics.performHapticFeedback(HapticFeedbackType.LongPress)
        }
    }

    fun launchPreFilledEmail(referenceId: String? = null) {
        val body = buildString {
            appendLine("Inquiry Category: ${formState.category.workerEnquiryType}")
            if (referenceId != null) appendLine("Online Reference: $referenceId")
            if (formState.fullName.isNotBlank()) appendLine("Name: ${formState.fullName.trim()}")
            if (formState.organization.isNotBlank()) appendLine("Company / Organization: ${formState.organization.trim()}")
            if (formState.email.isNotBlank()) appendLine("Business Email: ${formState.email.trim()}")
            if (formState.country.isNotBlank()) appendLine("Country / Region: ${formState.country.trim()}")
            if (formState.subject.isNotBlank()) appendLine("Subject: ${formState.subject.trim()}")
            if (formState.message.isNotBlank()) {
                appendLine()
                appendLine(formState.message.trim())
            }
        }
        val mailSubject = formState.subject.trim().ifBlank {
            "${formState.category.displayName} — KAVENRIDGE GROUP OF INDUSTRIES"
        }
        openBusinessEmail(
            context = context,
            email = KavenridgeCorporateData.CONTACT_EMAIL,
            subject = mailSubject,
            body = body
        )
    }

    BoxWithConstraints(
        modifier = Modifier
            .fillMaxSize()
            .background(colors.background),
        contentAlignment = Alignment.TopCenter
    ) {
        val isTablet = maxWidth >= 600.dp
        val hPad = if (isTablet) 32.dp else 20.dp

        LazyColumn(
            modifier = Modifier
                .widthIn(max = 960.dp)
                .fillMaxSize(),
            contentPadding = PaddingValues(horizontal = hPad, vertical = 24.dp),
            verticalArrangement = Arrangement.spacedBy(18.dp)
        ) {
            item {
                CorporateSectionHeader(
                    eyebrow = "PARTNERSHIPS & GLOBAL PRESENCE",
                    title = "Business Inquiries & Official Contacts",
                    subtitle = "Connect with KAVENRIDGE GROUP OF INDUSTRIES for engineering collaborations, industrial partnerships, renewable solutions, and corporate communications."
                )
            }

            item {
                CorporateCard {
                    Column(
                        modifier = Modifier.padding(18.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Text(
                            text = "DIRECT CORPORATE DESK",
                            style = MaterialTheme.typography.labelMedium,
                            color = colors.onSurfaceVariant
                        )
                        Text(
                            text = KavenridgeCorporateData.CONTACT_EMAIL,
                            style = MaterialTheme.typography.titleMedium,
                            color = colors.onSurface,
                            modifier = Modifier.clickable { launchPreFilledEmail() }
                        )
                        Text(
                            text = "Official Website: ${KavenridgeCorporateData.WEBSITE_URL}",
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onSurfaceVariant,
                            modifier = Modifier.clickable {
                                openExternalUri(context, KavenridgeCorporateData.WEBSITE_URL)
                            }
                        )
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            OutlinedButton(
                                onClick = { launchPreFilledEmail() },
                                shape = CorporateSharpShape,
                                modifier = Modifier.weight(1f),
                                border = BorderStroke(1.dp, colors.outline)
                            ) {
                                Icon(
                                    imageVector = Icons.Outlined.Email,
                                    contentDescription = null,
                                    tint = colors.onSurface,
                                    modifier = Modifier.size(16.dp)
                                )
                                Spacer(modifier = Modifier.width(6.dp))
                                Text("Compose Email", color = colors.onSurface, maxLines = 1)
                            }
                            OutlinedButton(
                                onClick = {
                                    openExternalUri(context, KavenridgeCorporateData.WEBSITE_URL)
                                },
                                shape = CorporateSharpShape,
                                border = BorderStroke(1.dp, colors.outline)
                            ) {
                                Text("Website ↗", color = colors.onSurface)
                            }
                        }
                        OutlinedButton(
                            onClick = onOpenPartnerships,
                            shape = CorporateSharpShape,
                            modifier = Modifier.fillMaxWidth(),
                            border = BorderStroke(1.dp, colors.outline)
                        ) {
                            Text("Explore Partnerships & OEM Tracks →", color = colors.onSurface)
                        }
                    }
                }
            }

            item {
                CorporateCard {
                    Column(
                        modifier = Modifier.padding(18.dp),
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        Text(
                            text = "INQUIRY CATEGORY",
                            style = MaterialTheme.typography.labelMedium,
                            color = colors.onSurfaceVariant
                        )
                        FlowRow(
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            InquiryCategory.entries.forEach { category ->
                                val selected = formState.category == category
                                FilterChip(
                                    selected = selected,
                                    onClick = { onCategorySelect(category) },
                                    label = {
                                        Text(
                                            text = category.displayName,
                                            style = MaterialTheme.typography.labelSmall
                                        )
                                    },
                                    shape = CorporateSharpShape,
                                    colors = FilterChipDefaults.filterChipColors(
                                        selectedContainerColor = colors.primary,
                                        selectedLabelColor = colors.onPrimary,
                                        containerColor = colors.background,
                                        labelColor = colors.onBackground
                                    )
                                )
                            }
                        }

                        HorizontalDivider(color = colors.outline)

                        OutlinedTextField(
                            value = formState.fullName,
                            onValueChange = onFullNameChange,
                            label = { Text("Full Name *") },
                            isError = formState.fieldErrors.containsKey("fullName"),
                            supportingText = formState.fieldErrors["fullName"]?.let { err -> { Text(err) } },
                            singleLine = true,
                            keyboardOptions = KeyboardOptions(
                                capitalization = KeyboardCapitalization.Words,
                                imeAction = ImeAction.Next
                            ),
                            modifier = Modifier.fillMaxWidth()
                        )

                        OutlinedTextField(
                            value = formState.organization,
                            onValueChange = onOrganizationChange,
                            label = { Text("Organization / Company *") },
                            isError = formState.fieldErrors.containsKey("organization"),
                            supportingText = formState.fieldErrors["organization"]?.let { err -> { Text(err) } },
                            singleLine = true,
                            keyboardOptions = KeyboardOptions(
                                capitalization = KeyboardCapitalization.Words,
                                imeAction = ImeAction.Next
                            ),
                            modifier = Modifier.fillMaxWidth()
                        )

                        OutlinedTextField(
                            value = formState.email,
                            onValueChange = onEmailChange,
                            label = { Text("Business Email *") },
                            isError = formState.fieldErrors.containsKey("email"),
                            supportingText = formState.fieldErrors["email"]?.let { err -> { Text(err) } },
                            singleLine = true,
                            keyboardOptions = KeyboardOptions(
                                keyboardType = KeyboardType.Email,
                                imeAction = ImeAction.Next
                            ),
                            modifier = Modifier.fillMaxWidth()
                        )

                        OutlinedTextField(
                            value = formState.country,
                            onValueChange = onCountryChange,
                            label = { Text("Country / Region *") },
                            isError = formState.fieldErrors.containsKey("country"),
                            supportingText = formState.fieldErrors["country"]?.let { err -> { Text(err) } },
                            singleLine = true,
                            keyboardOptions = KeyboardOptions(
                                capitalization = KeyboardCapitalization.Words,
                                imeAction = ImeAction.Next
                            ),
                            modifier = Modifier.fillMaxWidth()
                        )

                        OutlinedTextField(
                            value = formState.subject,
                            onValueChange = onSubjectChange,
                            label = { Text("Subject (min 4 characters) *") },
                            isError = formState.fieldErrors.containsKey("subject"),
                            supportingText = formState.fieldErrors["subject"]?.let { err -> { Text(err) } },
                            singleLine = true,
                            keyboardOptions = KeyboardOptions(
                                capitalization = KeyboardCapitalization.Sentences,
                                imeAction = ImeAction.Next
                            ),
                            modifier = Modifier.fillMaxWidth()
                        )

                        OutlinedTextField(
                            value = formState.message,
                            onValueChange = onMessageChange,
                            label = { Text("Inquiry Message (min 20 characters) *") },
                            isError = formState.fieldErrors.containsKey("message"),
                            supportingText = formState.fieldErrors["message"]?.let { err -> { Text(err) } },
                            minLines = 4,
                            keyboardOptions = KeyboardOptions(
                                capitalization = KeyboardCapitalization.Sentences,
                                imeAction = ImeAction.Default
                            ),
                            modifier = Modifier.fillMaxWidth()
                        )

                        when (val status = formState.submissionState) {
                            is InquirySubmissionState.ServerAcknowledged -> {
                                Surface(
                                    color = EmeraldVerified.copy(alpha = 0.12f),
                                    shape = CorporateSharpShape,
                                    border = BorderStroke(1.dp, EmeraldVerified.copy(alpha = 0.55f))
                                ) {
                                    Column(
                                        modifier = Modifier.padding(14.dp),
                                        verticalArrangement = Arrangement.spacedBy(8.dp)
                                    ) {
                                        Row(
                                            verticalAlignment = Alignment.CenterVertically,
                                            horizontalArrangement = Arrangement.spacedBy(10.dp)
                                        ) {
                                            Icon(
                                                imageVector = Icons.Outlined.CheckCircle,
                                                contentDescription = null,
                                                tint = EmeraldVerified
                                            )
                                            Text(
                                                text = if (formState.duplicateBlockedNotice) {
                                                    "Duplicate Submission Prevented (Reference: ${status.referenceId})"
                                                } else {
                                                    "Server Reference Issued: ${status.referenceId}"
                                                },
                                                style = MaterialTheme.typography.titleMedium,
                                                color = colors.onSurface
                                            )
                                        }
                                        Text(
                                            text = if (status.confirmationEmailDelivered) {
                                                "Your enquiry has been securely recorded and delivered to our official corporate desk. An acknowledgement was sent to ${formState.email}. For follow-up, email contact@kavenridge.site and quote ${status.referenceId}."
                                            } else {
                                                "Your enquiry has been securely recorded and delivered to our official corporate desk, but the automatic acknowledgement email could not be sent. For follow-up, email contact@kavenridge.site and quote ${status.referenceId}."
                                            },
                                            style = MaterialTheme.typography.bodyMedium,
                                            color = colors.onBackground
                                        )
                                        Row(
                                            modifier = Modifier.fillMaxWidth(),
                                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                                        ) {
                                            OutlinedButton(
                                                onClick = { launchPreFilledEmail(status.referenceId) },
                                                shape = CorporateSharpShape,
                                                modifier = Modifier.weight(1f),
                                                border = BorderStroke(1.dp, colors.outline)
                                            ) {
                                                Text("Send Email Copy", color = colors.onSurface, maxLines = 1)
                                            }
                                            OutlinedButton(
                                                onClick = onResetForm,
                                                shape = CorporateSharpShape,
                                                border = BorderStroke(1.dp, colors.outline)
                                            ) {
                                                Text("New Inquiry", color = colors.onSurface, maxLines = 1)
                                            }
                                        }
                                    }
                                }
                            }

                            is InquirySubmissionState.BackendUnavailableError -> {
                                Surface(
                                    color = AmberNotice.copy(alpha = 0.12f),
                                    shape = CorporateSharpShape,
                                    border = BorderStroke(1.dp, AmberNotice.copy(alpha = 0.55f))
                                ) {
                                    Column(
                                        modifier = Modifier.padding(12.dp),
                                        verticalArrangement = Arrangement.spacedBy(8.dp)
                                    ) {
                                        Row(
                                            verticalAlignment = Alignment.CenterVertically,
                                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                                        ) {
                                            Icon(
                                                imageVector = CorporateIcons.ErrorOutline,
                                                contentDescription = null,
                                                tint = AmberNotice
                                            )
                                            Text(
                                                text = if (status.isTimeout) {
                                                    "Request Timed Out"
                                                } else {
                                                    "Online Submission Not Confirmed"
                                                },
                                                style = MaterialTheme.typography.titleMedium,
                                                color = colors.onSurface
                                            )
                                        }
                                        Text(
                                            text = "${status.message} Your inquiry was NOT saved remotely. Use Email Handoff below to transmit it directly to ${KavenridgeCorporateData.CONTACT_EMAIL}.",
                                            style = MaterialTheme.typography.bodyMedium,
                                            color = colors.onBackground
                                        )
                                        OutlinedButton(
                                            onClick = { launchPreFilledEmail() },
                                            shape = CorporateSharpShape,
                                            border = BorderStroke(1.dp, colors.outline)
                                        ) {
                                            Text("Send via Email App →", color = colors.onSurface)
                                        }
                                    }
                                }
                            }

                            else -> Unit
                        }

                        val isSubmitting = formState.submissionState is InquirySubmissionState.Submitting
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            Button(
                                enabled = !isSubmitting,
                                onClick = onSubmitInquiry,
                                shape = CorporateSharpShape,
                                modifier = Modifier.weight(1f),
                                colors = ButtonDefaults.buttonColors(
                                    containerColor = colors.primary,
                                    contentColor = colors.onPrimary
                                )
                            ) {
                                if (isSubmitting) {
                                    CircularProgressIndicator(
                                        modifier = Modifier.size(16.dp),
                                        strokeWidth = 2.dp,
                                        color = colors.onPrimary
                                    )
                                    Spacer(modifier = Modifier.width(8.dp))
                                    Text("Submitting...")
                                } else {
                                    Text("Submit Inquiry", fontWeight = FontWeight.SemiBold)
                                }
                            }

                            OutlinedButton(
                                enabled = !isSubmitting,
                                onClick = { launchPreFilledEmail() },
                                shape = CorporateSharpShape,
                                border = BorderStroke(1.dp, colors.outline)
                            ) {
                                Text("Email App", color = colors.onSurface)
                            }
                        }

                        Row(
                            modifier = Modifier.padding(top = 4.dp),
                            horizontalArrangement = Arrangement.spacedBy(16.dp)
                        ) {
                            Text(
                                text = "Privacy Policy →",
                                style = MaterialTheme.typography.labelSmall,
                                color = colors.onSurfaceVariant,
                                modifier = Modifier.clickable { onOpenPrivacyPolicy() }
                            )
                            Text(
                                text = "Terms of Use →",
                                style = MaterialTheme.typography.labelSmall,
                                color = colors.onSurfaceVariant,
                                modifier = Modifier.clickable { onOpenTermsOfUse() }
                            )
                        }
                    }
                }
            }

            item {
                OfficialMediaSection(
                    horizontalPadding = 0,
                    showFilmPreviewCard = false,
                    onOpenCorporateFilm = onOpenCorporateFilm
                )
            }
        }
    }
}
