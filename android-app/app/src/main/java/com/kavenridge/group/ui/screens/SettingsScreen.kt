package com.kavenridge.group.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.kavenridge.group.BuildConfig
import com.kavenridge.group.data.model.ThemePreference
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import com.kavenridge.group.ui.components.CorporateCard
import com.kavenridge.group.ui.components.CorporateSectionHeader
import com.kavenridge.group.ui.components.CorporateSharpShape
import com.kavenridge.group.ui.components.openBusinessEmail

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun SettingsScreen(
    themePreference: ThemePreference,
    hapticsEnabled: Boolean,
    onSelectTheme: (ThemePreference) -> Unit,
    onToggleHaptics: (Boolean) -> Unit,
    onOpenFaq: () -> Unit,
    onOpenPrivacyPolicy: () -> Unit,
    onOpenTermsOfUse: () -> Unit,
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
                .widthIn(max = 900.dp)
                .fillMaxSize(),
            contentPadding = PaddingValues(horizontal = hPad, vertical = 24.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            item {
                CorporateSectionHeader(
                    eyebrow = "PREFERENCES & SUPPORT",
                    title = "Application Settings",
                    subtitle = "Configure appearance theme, tactile feedback, and review security and corporate platform metadata."
                )
            }

            item {
                CorporateCard {
                    Column(
                        modifier = Modifier.padding(18.dp),
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        Text(
                            text = "APPEARANCE THEME",
                            style = MaterialTheme.typography.labelMedium,
                            color = colors.onSurfaceVariant
                        )
                        Text(
                            text = "Saved locally on device using Jetpack DataStore.",
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onBackground
                        )
                        FlowRow(
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            ThemePreference.entries.forEach { pref ->
                                FilterChip(
                                    selected = themePreference == pref,
                                    onClick = { onSelectTheme(pref) },
                                    label = { Text(pref.label) },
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

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Column(
                                modifier = Modifier.weight(1f),
                                verticalArrangement = Arrangement.spacedBy(2.dp)
                            ) {
                                Text(
                                    text = "Confirmation Haptics",
                                    style = MaterialTheme.typography.titleMedium,
                                    color = colors.onSurface
                                )
                                Text(
                                    text = "Provide subtle tactile confirmation when inquiries are acknowledged.",
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = colors.onSurfaceVariant
                                )
                            }
                            Switch(
                                checked = hapticsEnabled,
                                onCheckedChange = onToggleHaptics
                            )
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
                            text = "SECURITY & PRIVACY DESIGN",
                            style = MaterialTheme.typography.labelMedium,
                            color = colors.onSurfaceVariant
                        )
                        Text(
                            text = "• Strict HTTPS-only transport (cleartext traffic disabled)\n• External URL validation allowlisting https:// schemes\n• Minimal permission footprint (INTERNET only; zero tracking)\n• Cloud backup and device transfer disabled for local preferences",
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onBackground
                        )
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
                            text = "APPLICATION INFORMATION",
                            style = MaterialTheme.typography.labelMedium,
                            color = colors.onSurfaceVariant
                        )
                        Text(
                            text = "Application ID: ${BuildConfig.APPLICATION_ID}\nVersion: ${BuildConfig.VERSION_NAME} (Build ${BuildConfig.VERSION_CODE})\nAPI Origin: ${BuildConfig.API_BASE_URL}\nWebsite Destination: ${BuildConfig.WEBSITE_URL}",
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onBackground
                        )
                        HorizontalDivider(color = colors.outline, modifier = Modifier.padding(vertical = 4.dp))
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            OutlinedButton(
                                onClick = onOpenFaq,
                                shape = CorporateSharpShape,
                                modifier = Modifier.weight(1f),
                                border = BorderStroke(1.dp, colors.outline)
                            ) {
                                Text("Browse FAQ", color = colors.onSurface, maxLines = 1)
                            }
                            OutlinedButton(
                                onClick = onOpenPrivacyPolicy,
                                shape = CorporateSharpShape,
                                modifier = Modifier.weight(1f),
                                border = BorderStroke(1.dp, colors.outline)
                            ) {
                                Text("Privacy Policy", color = colors.onSurface, maxLines = 1)
                            }
                        }
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            OutlinedButton(
                                onClick = onOpenTermsOfUse,
                                shape = CorporateSharpShape,
                                modifier = Modifier.weight(1f),
                                border = BorderStroke(1.dp, colors.outline)
                            ) {
                                Text("Terms of Use", color = colors.onSurface, maxLines = 1)
                            }
                            OutlinedButton(
                                onClick = {
                                    openBusinessEmail(
                                        context = context,
                                        email = KavenridgeCorporateData.CONTACT_EMAIL,
                                        subject = "App Support — ${KavenridgeCorporateData.COMPANY_NAME}"
                                    )
                                },
                                shape = CorporateSharpShape,
                                modifier = Modifier.weight(1f),
                                border = BorderStroke(1.dp, colors.outline)
                            ) {
                                Text("Support Email", color = colors.onSurface, maxLines = 1)
                            }
                        }
                        Button(
                            onClick = onOpenContact,
                            shape = CorporateSharpShape,
                            modifier = Modifier.fillMaxWidth(),
                            colors = ButtonDefaults.buttonColors(
                                containerColor = colors.primary,
                                contentColor = colors.onPrimary
                            )
                        ) {
                            Text("Contact Desk", maxLines = 1, fontWeight = FontWeight.SemiBold)
                        }
                    }
                }
            }
        }
    }
}
