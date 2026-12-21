package com.kavenridge.group.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.kavenridge.group.data.model.InquiryCategory
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import com.kavenridge.group.ui.components.CorporateCard
import com.kavenridge.group.ui.components.CorporateSectionHeader
import com.kavenridge.group.ui.components.CorporateSharpShape
import com.kavenridge.group.ui.components.FocusAreaTags

@Composable
fun PartnershipsOemScreen(
    onOpenPartnershipInquiry: (InquiryCategory, String) -> Unit
) {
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
                    eyebrow = "BUSINESS PARTNERSHIPS & OEM COLLABORATION",
                    title = "Strategic Alliances & Supplier Alignment",
                    subtitle = "KAVENRIDGE collaborates with EPC contractors, engineering consultancies, industrial technology providers, equipment OEMs, and long-horizon capital partners."
                )
            }

            items(KavenridgeCorporateData.partnershipTracks, key = { it.index }) { track ->
                CorporateCard {
                    Column(
                        modifier = Modifier.padding(18.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Text(
                            text = "TRACK ${track.index} · ${track.audience.uppercase()}",
                            style = MaterialTheme.typography.labelSmall,
                            color = colors.onSurfaceVariant
                        )
                        Text(
                            text = track.title,
                            style = MaterialTheme.typography.titleLarge,
                            color = colors.onSurface
                        )
                        Text(
                            text = track.description,
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onBackground
                        )
                        FocusAreaTags(items = track.collaborationScope)
                        OutlinedButton(
                            onClick = { onOpenPartnershipInquiry(track.inquiryCategory, track.title) },
                            shape = CorporateSharpShape,
                            border = BorderStroke(1.dp, colors.outline)
                        ) {
                            Text("Discuss ${track.title} →", color = colors.onSurface)
                        }
                    }
                }
            }

            item {
                HorizontalDivider(
                    color = colors.outline,
                    modifier = Modifier.padding(vertical = 4.dp)
                )
                CorporateSectionHeader(
                    eyebrow = "OEM & SUPPLIER COLLABORATION",
                    title = "Industrial Equipment Qualification Focus",
                    subtitle = "Equipment qualification emphasizes traceable genuine hardware, published type-test standards, reliable warranty support, and spare-parts continuity."
                )
            }

            items(KavenridgeCorporateData.oemCategories, key = { it.code }) { oem ->
                CorporateCard {
                    Column(
                        modifier = Modifier.padding(18.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Text(
                            text = oem.code,
                            style = MaterialTheme.typography.labelSmall,
                            color = colors.onSurfaceVariant
                        )
                        Text(
                            text = oem.category,
                            style = MaterialTheme.typography.titleLarge,
                            color = colors.onSurface
                        )
                        Text(
                            text = oem.equipmentScope,
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onBackground
                        )
                        HorizontalDivider(color = colors.outline)
                        Text(
                            text = "QUALIFICATION EXPECTATIONS",
                            style = MaterialTheme.typography.labelSmall,
                            color = colors.onSurfaceVariant
                        )
                        oem.qualificationExpectations.forEach { req ->
                            Text(
                                text = "• $req",
                                style = MaterialTheme.typography.bodyMedium,
                                color = colors.onBackground
                            )
                        }
                    }
                }
            }

            item {
                Button(
                    onClick = {
                        onOpenPartnershipInquiry(
                            InquiryCategory.TECHNOLOGY_PARTNERSHIPS,
                            "OEM & Supplier Onboarding Collaboration"
                        )
                    },
                    shape = CorporateSharpShape,
                    modifier = Modifier.fillMaxWidth(),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = colors.primary,
                        contentColor = colors.onPrimary
                    )
                ) {
                    Text("Submit OEM / Partnership Proposal", fontWeight = FontWeight.SemiBold)
                }
            }
        }
    }
}
