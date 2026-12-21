package com.kavenridge.group.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.kavenridge.group.data.model.CorporateSection
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import com.kavenridge.group.ui.components.CorporateCard
import com.kavenridge.group.ui.components.CorporateSectionHeader
import com.kavenridge.group.ui.components.CorporateSharpShape
import com.kavenridge.group.ui.components.openBusinessEmail
import com.kavenridge.group.ui.components.openExternalUri

enum class LegalDocumentType {
    PRIVACY_POLICY,
    TERMS_OF_USE
}

@Composable
fun LegalDocumentScreen(
    documentType: LegalDocumentType,
    onOpenContact: () -> Unit
) {
    val context = LocalContext.current
    val colors = MaterialTheme.colorScheme

    val isPrivacy = documentType == LegalDocumentType.PRIVACY_POLICY
    val eyebrow = if (isPrivacy) "GOVERNANCE & PRIVACY" else "CORPORATE GOVERNANCE"
    val title = if (isPrivacy) "Privacy Policy" else "Terms of Use"
    val subtitle = if (isPrivacy) {
        "How ${KavenridgeCorporateData.COMPANY_NAME} handles user-submitted business enquiries, local preferences, and application security."
    } else {
        "Conditions governing informational use of the ${KavenridgeCorporateData.COMPANY_NAME} Android application and corporate disclosures."
    }
    val externalWebUrl = if (isPrivacy) {
        "${KavenridgeCorporateData.WEBSITE_URL}/privacy-policy"
    } else {
        "${KavenridgeCorporateData.WEBSITE_URL}/terms-of-use"
    }

    val sections = if (isPrivacy) {
        listOf(
            CorporateSection(
                index = "01",
                title = "Data Minimization & Zero Tracking",
                body = "This Android application collects zero background analytics, advertising identifiers, location telemetry, contacts, microphone, or camera data. Only the standard INTERNET permission is declared."
            ),
            CorporateSection(
                index = "02",
                title = "Voluntary Enquiry Submissions",
                body = "Information you intentionally type into the Business Enquiry form (Full Name, Organization, Business Email, Country, Category, Subject, Message) is transmitted strictly over HTTPS to ${KavenridgeCorporateData.WEBSITE_URL}/api/contact solely to respond to your correspondence."
            ),
            CorporateSection(
                index = "03",
                title = "Local Preferences & Backup Exclusion",
                body = "Your selected theme mode (System Default, Midnight Dark, or Corporate Light) and tactile confirmation toggle are stored locally on your device via Jetpack DataStore. Android cloud backup and device-to-device auto-transfer for application preferences are disabled in AndroidManifest.xml."
            ),
            CorporateSection(
                index = "04",
                title = "External Links & Communication",
                body = "External corporate links (website, YouTube, X) and email links open your chosen browser or email app only after validating clean HTTPS destinations or email syntax. Privacy questions may be sent to ${KavenridgeCorporateData.CONTACT_EMAIL}."
            )
        )
    } else {
        listOf(
            CorporateSection(
                index = "01",
                title = "Informational Purpose Only",
                body = "Content in this application provides factual corporate background on ${KavenridgeCorporateData.COMPANY_NAME}, its Founder & CEO (${KavenridgeCorporateData.FOUNDER_NAME}), and its five emerging industrial and engineering divisions."
            ),
            CorporateSection(
                index = "02",
                title = "Planned Capabilities vs. Executed Contracts",
                body = "Technical frameworks, solutions, and planned service descriptions represent areas under active corporate and partner development subject to licensing, jurisdictional codes, and project requirements. They do not constitute binding engineering offers, financial solicitations, or claims of completed projects."
            ),
            CorporateSection(
                index = "03",
                title = "Non-Binding Enquiries",
                body = "Submitting an enquiry through the online API or email does not create a contract, NDA, vendor approval, or employment relationship. Formal commercial engagements require separate written execution by authorized signatories."
            ),
            CorporateSection(
                index = "04",
                title = "Intellectual Property & Official Channels",
                body = "The KAVENRIDGE GROUP OF INDUSTRIES name, geometric 'K' emblem, 'Engineering Strength. Global Progress.' tagline, and corporate documentation remain proprietary. Verify official updates solely via ${KavenridgeCorporateData.CONTACT_EMAIL} or verified YouTube (${KavenridgeCorporateData.YOUTUBE_HANDLE}) and X (${KavenridgeCorporateData.X_HANDLE}) channels."
            )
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
                .widthIn(max = 920.dp)
                .fillMaxSize(),
            contentPadding = PaddingValues(horizontal = hPad, vertical = 24.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            item {
                CorporateSectionHeader(
                    eyebrow = eyebrow,
                    title = title,
                    subtitle = subtitle
                )
            }

            items(sections, key = { it.index }) { section ->
                CorporateCard {
                    Column(
                        modifier = Modifier.padding(18.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Text(
                            text = "${section.index} · ${section.title.uppercase()}",
                            style = MaterialTheme.typography.labelSmall,
                            color = colors.onSurfaceVariant
                        )
                        Text(
                            text = section.title,
                            style = MaterialTheme.typography.titleLarge,
                            color = colors.onSurface
                        )
                        Text(
                            text = section.body,
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onBackground
                        )
                    }
                }
            }

            item {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    OutlinedButton(
                        onClick = { openExternalUri(context, externalWebUrl) },
                        shape = CorporateSharpShape,
                        modifier = Modifier.weight(1f),
                        border = BorderStroke(1.dp, colors.outline)
                    ) {
                        Text("Web Version ↗", color = colors.onSurface, maxLines = 1)
                    }
                    OutlinedButton(
                        onClick = {
                            openBusinessEmail(
                                context = context,
                                email = KavenridgeCorporateData.CONTACT_EMAIL,
                                subject = "$title Question — ${KavenridgeCorporateData.COMPANY_NAME}"
                            )
                        },
                        shape = CorporateSharpShape,
                        modifier = Modifier.weight(1f),
                        border = BorderStroke(1.dp, colors.outline)
                    ) {
                        Text("Legal Email", color = colors.onSurface, maxLines = 1)
                    }
                }
            }

            item {
                Button(
                    onClick = onOpenContact,
                    shape = CorporateSharpShape,
                    modifier = Modifier.fillMaxWidth(),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = colors.primary,
                        contentColor = colors.onPrimary
                    )
                ) {
                    Text("Open Corporate Enquiry Desk", fontWeight = FontWeight.SemiBold)
                }
            }
        }
    }
}
