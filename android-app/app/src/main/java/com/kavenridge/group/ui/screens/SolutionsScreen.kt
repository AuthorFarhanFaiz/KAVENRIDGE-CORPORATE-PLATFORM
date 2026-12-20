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
import com.kavenridge.group.data.model.SolutionDomain
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import com.kavenridge.group.ui.components.CorporateCard
import com.kavenridge.group.ui.components.CorporateSectionHeader
import com.kavenridge.group.ui.components.CorporateSharpShape
import com.kavenridge.group.ui.components.FocusAreaTags

@Composable
fun SolutionsScreen(
    onEnquireSolution: (SolutionDomain) -> Unit,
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
                    eyebrow = "SOLUTIONS & CAPABILITIES",
                    title = "Structured Engineering & Industrial Frameworks",
                    subtitle = "Focus areas designed around industrial power reliability, solar integration, automation control, OEM collaboration, and infrastructure coordination."
                )
            }

            items(KavenridgeCorporateData.solutions, key = { it.index }) { solution ->
                CorporateCard {
                    Column(
                        modifier = Modifier.padding(18.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Text(
                            text = "${solution.index} · ${solution.category.uppercase()}",
                            style = MaterialTheme.typography.labelSmall,
                            color = colors.onSurfaceVariant
                        )
                        Text(
                            text = solution.title,
                            style = MaterialTheme.typography.titleLarge,
                            color = colors.onSurface
                        )
                        Text(
                            text = solution.requirement,
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onSurfaceVariant
                        )
                        HorizontalDivider(color = colors.outline)
                        Text(
                            text = "KAVENRIDGE ENGINEERING APPROACH",
                            style = MaterialTheme.typography.labelSmall,
                            color = colors.onSurface
                        )
                        Text(
                            text = solution.approach,
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onBackground
                        )
                        FocusAreaTags(items = solution.applications)
                        OutlinedButton(
                            onClick = { onEnquireSolution(solution) },
                            shape = CorporateSharpShape,
                            border = BorderStroke(1.dp, colors.outline)
                        ) {
                            Text("Inquire About ${solution.title} →", color = colors.onSurface)
                        }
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
                    Text("Request Technical Collaboration", fontWeight = FontWeight.SemiBold)
                }
            }
        }
    }
}
