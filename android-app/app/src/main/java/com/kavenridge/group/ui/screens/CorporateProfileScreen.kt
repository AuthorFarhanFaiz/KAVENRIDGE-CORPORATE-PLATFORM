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
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.kavenridge.group.BuildConfig
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import com.kavenridge.group.ui.components.CorporateCard
import com.kavenridge.group.ui.components.CorporateSectionHeader
import com.kavenridge.group.ui.components.CorporateSharpShape
import com.kavenridge.group.ui.components.KavenridgeLogo
import com.kavenridge.group.ui.components.openExternalUri

@Composable
fun CorporateProfileScreen(
    onOpenDivisions: () -> Unit,
    onOpenLeadership: () -> Unit,
    onOpenContact: () -> Unit
) {
    val context = LocalContext.current
    val colors = MaterialTheme.colorScheme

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
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            item {
                CorporateSectionHeader(
                    eyebrow = "CORPORATE PROFILE",
                    title = "Institutional Architecture & Disclosure Summary",
                    subtitle = "Factual corporate profile of KAVENRIDGE GROUP OF INDUSTRIES, presenting verified governance and emerging engineering scope."
                )
            }

            item {
                CorporateCard {
                    Column(
                        modifier = Modifier.padding(18.dp),
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        KavenridgeLogo(emblemSize = 32.dp, showSubtitle = true)
                        HorizontalDivider(color = colors.outline)

                        ProfileFactRow("Legal / Brand Identity", KavenridgeCorporateData.COMPANY_NAME)
                        ProfileFactRow("Official Tagline", KavenridgeCorporateData.TAGLINE)
                        ProfileFactRow("Founder & CEO", KavenridgeCorporateData.FOUNDER_NAME)
                        ProfileFactRow("Organizational Stage", "Emerging industrial & engineering group building OEM/EPC partnerships")
                        ProfileFactRow("Business Divisions", "5 core planned engineering & industrial divisions")
                        ProfileFactRow("Official Business Email", KavenridgeCorporateData.CONTACT_EMAIL)
                        ProfileFactRow("Live Corporate Platform", BuildConfig.WEBSITE_URL.removePrefix("https://"))
                        ProfileFactRow("Official Social Channels", "${KavenridgeCorporateData.YOUTUBE_HANDLE} · ${KavenridgeCorporateData.X_HANDLE}")
                    }
                }
            }

            item {
                CorporateCard {
                    Column(
                        modifier = Modifier.padding(18.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Text(
                            text = "TRANSPARENT DISCLOSURE NOTICE",
                            style = MaterialTheme.typography.labelMedium,
                            color = colors.onSurfaceVariant
                        )
                        Text(
                            text = "KAVENRIDGE GROUP OF INDUSTRIES does not fabricate corporate registrations, commercial awards, external audits, client logos, physical regional offices, or historical EPC project delivery. Planned engineering capabilities are explicitly separated from confirmed operational achievements.",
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
                        onClick = onOpenDivisions,
                        shape = CorporateSharpShape,
                        modifier = Modifier.weight(1f),
                        border = BorderStroke(1.dp, colors.outline)
                    ) {
                        Text("5 Divisions", color = colors.onSurface, maxLines = 1)
                    }
                    OutlinedButton(
                        onClick = onOpenLeadership,
                        shape = CorporateSharpShape,
                        modifier = Modifier.weight(1f),
                        border = BorderStroke(1.dp, colors.outline)
                    ) {
                        Text("Leadership", color = colors.onSurface, maxLines = 1)
                    }
                }
            }

            item {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    OutlinedButton(
                        onClick = { openExternalUri(context, KavenridgeCorporateData.WEBSITE_URL) },
                        shape = CorporateSharpShape,
                        modifier = Modifier.weight(1f),
                        border = BorderStroke(1.dp, colors.outline)
                    ) {
                        Text("Open Website ↗", color = colors.onSurface, maxLines = 1)
                    }
                    Button(
                        onClick = onOpenContact,
                        shape = CorporateSharpShape,
                        modifier = Modifier.weight(1f),
                        colors = ButtonDefaults.buttonColors(
                            containerColor = colors.primary,
                            contentColor = colors.onPrimary
                        )
                    ) {
                        Text("Business Inquiry", maxLines = 1, fontWeight = FontWeight.SemiBold)
                    }
                }
            }
        }
    }
}

@Composable
private fun ProfileFactRow(
    label: String,
    value: String
) {
    val colors = MaterialTheme.colorScheme
    Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
        Text(
            text = label.uppercase(),
            style = MaterialTheme.typography.labelSmall,
            color = colors.onSurfaceVariant
        )
        Text(
            text = value,
            style = MaterialTheme.typography.bodyMedium,
            color = colors.onSurface
        )
    }
}
