package com.kavenridge.group.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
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
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import com.kavenridge.group.ui.components.CorporateCard
import com.kavenridge.group.ui.components.CorporateSectionHeader
import com.kavenridge.group.ui.components.CorporateSharpShape

@Composable
fun AboutScreen(
    onOpenContact: () -> Unit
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
                    eyebrow = "ABOUT KAVENRIDGE",
                    title = "An Emerging International Engineering & Industrial Enterprise",
                    subtitle = "Built on transparent corporate positioning, realistic capability framing, and long-term industrial discipline."
                )
            }

            items(KavenridgeCorporateData.aboutSections) { section ->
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
                HorizontalDivider(
                    color = colors.outline,
                    modifier = Modifier.padding(vertical = 4.dp)
                )
                CorporateSectionHeader(
                    eyebrow = "OUR VALUES",
                    title = "Six Principles Governing Every Engagement"
                )
            }

            val valueRows = KavenridgeCorporateData.values.chunked(if (isTablet) 2 else 1)
            items(valueRows) { rowItems ->
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    rowItems.forEach { value ->
                        CorporateCard(modifier = Modifier.weight(1f)) {
                            Column(
                                modifier = Modifier.padding(16.dp),
                                verticalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                Text(
                                    text = value.index,
                                    style = MaterialTheme.typography.labelSmall,
                                    color = colors.onSurfaceVariant
                                )
                                Text(
                                    text = value.title,
                                    style = MaterialTheme.typography.titleMedium,
                                    color = colors.onSurface
                                )
                                Text(
                                    text = value.description,
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = colors.onSurfaceVariant
                                )
                            }
                        }
                    }
                    if (isTablet && rowItems.size == 1) {
                        Spacer(modifier = Modifier.weight(1f))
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
                    Text("Connect with KAVENRIDGE Business Team", fontWeight = FontWeight.SemiBold)
                }
            }
        }
    }
}
