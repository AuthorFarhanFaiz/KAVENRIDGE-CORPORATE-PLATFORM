package com.kavenridge.group.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.kavenridge.group.data.model.InquiryCategory
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import com.kavenridge.group.ui.components.CorporateCard
import com.kavenridge.group.ui.components.CorporateSectionHeader
import com.kavenridge.group.ui.components.CorporateSharpShape
import com.kavenridge.group.ui.components.KavenridgeEmblemMark
import com.kavenridge.group.ui.components.openBusinessEmail

@Composable
fun LeadershipScreen(
    onOpenCorporateInquiry: (InquiryCategory, String) -> Unit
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
                .widthIn(max = 900.dp)
                .fillMaxSize(),
            contentPadding = PaddingValues(horizontal = hPad, vertical = 24.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            item {
                CorporateSectionHeader(
                    eyebrow = "EXECUTIVE LEADERSHIP",
                    title = "Verified Corporate Stewardship",
                    subtitle = "KAVENRIDGE GROUP OF INDUSTRIES publishes verified executive leadership exclusively."
                )
            }

            item {
                CorporateCard {
                    Column(
                        modifier = Modifier.padding(22.dp),
                        verticalArrangement = Arrangement.spacedBy(14.dp)
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(14.dp)
                        ) {
                            Surface(
                                color = colors.background,
                                shape = CorporateSharpShape,
                                border = BorderStroke(1.dp, colors.outline)
                            ) {
                                KavenridgeEmblemMark(
                                    emblemSize = 46.dp,
                                    modifier = Modifier.padding(10.dp)
                                )
                            }
                            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                                Text(
                                    text = "FOUNDER & CEO",
                                    style = MaterialTheme.typography.labelSmall,
                                    color = colors.onSurfaceVariant
                                )
                                Text(
                                    text = KavenridgeCorporateData.FOUNDER_NAME,
                                    style = MaterialTheme.typography.headlineMedium,
                                    color = colors.onSurface
                                )
                                Text(
                                    text = KavenridgeCorporateData.COMPANY_NAME,
                                    style = MaterialTheme.typography.labelMedium,
                                    color = colors.onSurfaceVariant
                                )
                            }
                        }

                        HorizontalDivider(color = colors.outline)

                        Text(
                            text = "${KavenridgeCorporateData.FOUNDER_NAME} leads the strategic direction, corporate architecture, industrial partner development, and governance framework of ${KavenridgeCorporateData.COMPANY_NAME}.",
                            style = MaterialTheme.typography.bodyLarge,
                            color = colors.onBackground
                        )

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            Button(
                                onClick = {
                                    onOpenCorporateInquiry(
                                        InquiryCategory.CORPORATE_COMMUNICATION,
                                        "Executive & Corporate Communication"
                                    )
                                },
                                shape = CorporateSharpShape,
                                modifier = Modifier.weight(1f),
                                colors = ButtonDefaults.buttonColors(
                                    containerColor = colors.primary,
                                    contentColor = colors.onPrimary
                                )
                            ) {
                                Text("Corporate Communication", maxLines = 1, fontWeight = FontWeight.SemiBold)
                            }
                            OutlinedButton(
                                onClick = {
                                    openBusinessEmail(
                                        context = context,
                                        email = KavenridgeCorporateData.CONTACT_EMAIL,
                                        subject = "Executive Communication — KAVENRIDGE GROUP OF INDUSTRIES"
                                    )
                                },
                                shape = CorporateSharpShape,
                                border = BorderStroke(1.dp, colors.outline)
                            ) {
                                Text("Direct Email", color = colors.onSurface)
                            }
                        }
                    }
                }
            }

            item {
                CorporateCard {
                    Column(
                        modifier = Modifier.padding(18.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Text(
                            text = "GOVERNANCE & DISCLOSURE STANDARD",
                            style = MaterialTheme.typography.labelMedium,
                            color = colors.onSurfaceVariant
                        )
                        Spacer(modifier = Modifier.height(2.dp))
                        Text(
                            text = KavenridgeCorporateData.LEADERSHIP_GOVERNANCE_NOTE,
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onBackground
                        )
                    }
                }
            }
        }
    }
}
