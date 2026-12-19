package com.kavenridge.group.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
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
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.kavenridge.group.data.BusinessSector
import com.kavenridge.group.data.KavenridgeRepository
import com.kavenridge.group.ui.components.KavenridgeLogo
import com.kavenridge.group.ui.components.OfficialMediaSection
import com.kavenridge.group.ui.components.openExternalUri

@Composable
fun HomeScreen(
    onNavigateSectors: () -> Unit,
    onNavigateContact: () -> Unit,
    onNavigateAbout: () -> Unit,
    onNavigateApproach: () -> Unit
) {
    val context = LocalContext.current
    val colors = MaterialTheme.colorScheme
    val sharp = RoundedCornerShape(2.dp)

    fun openWebsite(path: String = "") {
        openExternalUri(context, "${KavenridgeRepository.WEBSITE_URL}$path")
    }

    BoxWithConstraints(
        modifier = Modifier
            .fillMaxSize()
            .background(colors.background),
        contentAlignment = Alignment.TopCenter
    ) {
        val isTablet = maxWidth >= 600.dp

        LazyColumn(
            modifier = Modifier
                .widthIn(max = 1040.dp)
                .fillMaxSize(),
            contentPadding = PaddingValues(bottom = 32.dp)
        ) {
            // Hero Block
            item {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(colors.surface)
                        .padding(horizontal = if (isTablet) 32.dp else 20.dp, vertical = 32.dp),
                    verticalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    KavenridgeLogo(emblemSize = 36.dp, showSubtitle = true)
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = KavenridgeRepository.TAGLINE,
                        style = MaterialTheme.typography.displaySmall,
                        color = colors.onSurface
                    )
                    Text(
                        text = KavenridgeRepository.HERO_COPY,
                        style = MaterialTheme.typography.bodyLarge,
                        color = colors.onBackground
                    )
                    Row(
                        modifier = Modifier.padding(top = 6.dp),
                        horizontalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        Button(
                            onClick = onNavigateSectors,
                            shape = sharp,
                            colors = ButtonDefaults.buttonColors(
                                containerColor = colors.primary,
                                contentColor = colors.onPrimary
                            )
                        ) {
                            Text("Explore Business", fontWeight = FontWeight.SemiBold)
                        }
                        OutlinedButton(
                            onClick = onNavigateContact,
                            shape = sharp,
                            border = BorderStroke(1.dp, colors.outline)
                        ) {
                            Text("Contact Us", color = colors.onSurface)
                        }
                    }
                    Text(
                        text = "Official Website: kavenridge.site ↗",
                        style = MaterialTheme.typography.labelSmall,
                        color = colors.onSurfaceVariant,
                        modifier = Modifier
                            .padding(top = 4.dp)
                            .clickable { openWebsite() }
                    )
                }
                HorizontalDivider(color = colors.outline)
            }

            // Official Media & Social Section
            item {
                OfficialMediaSection(
                    horizontalPadding = if (isTablet) 32 else 20,
                    onNavigateContact = onNavigateContact
                )
                HorizontalDivider(color = colors.outline)
            }

            // Corporate Introduction
            item {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = if (isTablet) 32.dp else 20.dp, vertical = 24.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Text(
                        text = "CORPORATE MANDATE",
                        style = MaterialTheme.typography.labelMedium,
                        color = colors.onSurfaceVariant
                    )
                    Text(
                        text = "Building the Foundations of Industrial Progress",
                        style = MaterialTheme.typography.headlineMedium,
                        color = colors.onSurface
                    )
                    Text(
                        text = "KAVENRIDGE focuses on assembling engineering standards, technology alliances, and disciplined governance structures across electrical power, clean energy, automation, and infrastructure.",
                        style = MaterialTheme.typography.bodyMedium,
                        color = colors.onBackground
                    )
                    Row(
                        horizontalArrangement = Arrangement.spacedBy(20.dp),
                        modifier = Modifier.padding(top = 4.dp)
                    ) {
                        Text(
                            text = "About Us →",
                            style = MaterialTheme.typography.labelMedium,
                            color = colors.onSurface,
                            modifier = Modifier.clickable { onNavigateAbout() }
                        )
                        Text(
                            text = "Our Approach →",
                            style = MaterialTheme.typography.labelMedium,
                            color = colors.onSurface,
                            modifier = Modifier.clickable { onNavigateApproach() }
                        )
                    }
                }
                HorizontalDivider(color = colors.outline)
            }

            // Core Sectors Summary (Adaptive 2-column on Tablet, 1-column on Phone)
            item {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = if (isTablet) 32.dp else 20.dp, vertical = 24.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Text(
                        text = "SIX CORE SECTORS",
                        style = MaterialTheme.typography.labelMedium,
                        color = colors.onSurfaceVariant
                    )
                    val rows = if (isTablet) KavenridgeRepository.sectors.chunked(2) else KavenridgeRepository.sectors.chunked(1)
                    rows.forEach { rowItems ->
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(12.dp)
                        ) {
                            rowItems.forEach { sector ->
                                Surface(
                                    modifier = Modifier
                                        .weight(1f)
                                        .clickable { onNavigateSectors() },
                                    color = colors.surface,
                                    shape = sharp,
                                    border = BorderStroke(1.dp, colors.outline)
                                ) {
                                    Column(
                                        modifier = Modifier.padding(16.dp),
                                        verticalArrangement = Arrangement.spacedBy(6.dp)
                                    ) {
                                        Text(
                                            text = sector.index,
                                            style = MaterialTheme.typography.labelSmall,
                                            color = colors.onSurfaceVariant
                                        )
                                        Text(
                                            text = sector.title,
                                            style = MaterialTheme.typography.titleMedium,
                                            color = colors.onSurface
                                        )
                                        Text(
                                            text = sector.summary,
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
                }
            }

            // Principles
            item {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(colors.surface)
                        .padding(horizontal = if (isTablet) 32.dp else 20.dp, vertical = 24.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Text(
                        text = "OUR PRINCIPLES",
                        style = MaterialTheme.typography.labelMedium,
                        color = colors.onSurfaceVariant
                    )
                    KavenridgeRepository.principles.forEachIndexed { idx, principle ->
                        Text(
                            text = "0${idx + 1}. $principle",
                            style = MaterialTheme.typography.titleMedium,
                            color = colors.onSurface
                        )
                    }
                }
            }
        }
    }
}

@Composable
fun AboutScreen(onNavigateContact: () -> Unit) {
    val colors = MaterialTheme.colorScheme
    val sharp = RoundedCornerShape(2.dp)

    val sections = listOf(
        "01. Company Overview" to "KAVENRIDGE GROUP OF INDUSTRIES is an emerging engineering and industrial group structured around electrical engineering, power solutions, energy, renewable technologies, industrial automation, and infrastructure.",
        "02. Who We Are" to "An engineering-led industrial organization in its formative phase, operating with technical candor, disciplined planning, and respect for power and industrial rigor.",
        "03. Our Vision" to "To develop into a respected, internationally oriented engineering and industrial group recognized for technical integrity and resilient infrastructure thinking.",
        "04. Our Mission" to "To build meaningful industrial capabilities across power, clean energy, automation, and infrastructure through engineering standards and principled strategic partnerships.",
        "05. Our Philosophy" to "Industrial progress depends on sound engineering calculations, appropriate technology selection, safe execution, and honest communication.",
        "06. Strategic Direction" to "Selective capability building across six interconnected industrial sectors and formation of alliances with specialized OEMs and engineering professionals.",
        "07. Commitment to Quality" to "Quality begins in clear specifications, traceable documentation, safety-conscious design, and objective technical verification."
    )

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(colors.background),
        contentPadding = PaddingValues(20.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item {
            Text(
                text = "ABOUT US",
                style = MaterialTheme.typography.labelMedium,
                color = colors.onSurfaceVariant
            )
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = "Engineering-Led Foundation for Industrial Progress",
                style = MaterialTheme.typography.headlineMedium,
                color = colors.onSurface
            )
        }
        items(sections) { (title, body) ->
            Surface(
                modifier = Modifier.fillMaxWidth(),
                color = colors.surface,
                shape = sharp,
                border = BorderStroke(1.dp, colors.outline)
            ) {
                Column(
                    modifier = Modifier.padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Text(
                        text = title,
                        style = MaterialTheme.typography.titleLarge,
                        color = colors.onSurface
                    )
                    Text(
                        text = body,
                        style = MaterialTheme.typography.bodyMedium,
                        color = colors.onBackground
                    )
                }
            }
        }
        item {
            Button(
                onClick = onNavigateContact,
                shape = sharp,
                modifier = Modifier.fillMaxWidth(),
                colors = ButtonDefaults.buttonColors(
                    containerColor = colors.primary,
                    contentColor = colors.onPrimary
                )
            ) {
                Text("Connect with Corporate Office", fontWeight = FontWeight.SemiBold)
            }
        }
    }
}

@Composable
fun SectorsScreen(onNavigateContact: () -> Unit) {
    val colors = MaterialTheme.colorScheme
    val sharp = RoundedCornerShape(2.dp)
    var selectedSector by remember { mutableStateOf<BusinessSector?>(null) }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(colors.background),
        contentPadding = PaddingValues(20.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Text(
                text = "BUSINESS SECTORS",
                style = MaterialTheme.typography.labelMedium,
                color = colors.onSurfaceVariant
            )
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = "Six Interconnected Industrial Divisions",
                style = MaterialTheme.typography.headlineMedium,
                color = colors.onSurface
            )
            Spacer(modifier = Modifier.height(8.dp))
            Text(
                text = "As an emerging group, KAVENRIDGE clearly distinguishes foundational corporate planning from commercial services under phased development.",
                style = MaterialTheme.typography.bodyMedium,
                color = colors.onSurfaceVariant
            )
        }

        items(KavenridgeRepository.sectors) { sector ->
            val expanded = selectedSector?.index == sector.index
            Surface(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable {
                        selectedSector = if (expanded) null else sector
                    },
                color = colors.surface,
                shape = sharp,
                border = BorderStroke(1.dp, colors.outline)
            ) {
                Column(
                    modifier = Modifier.padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Text(
                        text = "SECTOR ${sector.index}",
                        style = MaterialTheme.typography.labelSmall,
                        color = colors.onSurfaceVariant
                    )
                    Text(
                        text = sector.title,
                        style = MaterialTheme.typography.titleLarge,
                        color = colors.onSurface
                    )
                    Text(
                        text = sector.summary,
                        style = MaterialTheme.typography.bodyMedium,
                        color = colors.onBackground
                    )
                    Text(
                        text = sector.capabilityNote,
                        style = MaterialTheme.typography.bodyMedium,
                        color = colors.onSurfaceVariant
                    )

                    if (expanded) {
                        HorizontalDivider(
                            color = colors.outline,
                            modifier = Modifier.padding(vertical = 6.dp)
                        )
                        Text(
                            text = "RELEVANT TECHNOLOGIES",
                            style = MaterialTheme.typography.labelMedium,
                            color = colors.onSurface
                        )
                        sector.technologies.forEach { tech ->
                            Text(
                                text = "• $tech",
                                style = MaterialTheme.typography.bodyMedium,
                                color = colors.onBackground
                            )
                        }
                        Spacer(modifier = Modifier.height(6.dp))
                        Button(
                            onClick = onNavigateContact,
                            shape = sharp,
                            colors = ButtonDefaults.buttonColors(
                                containerColor = colors.primary,
                                contentColor = colors.onPrimary
                            )
                        ) {
                            Text("Discuss Partnership")
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun SolutionsScreen(onNavigateContact: () -> Unit) {
    val colors = MaterialTheme.colorScheme
    val sharp = RoundedCornerShape(2.dp)

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(colors.background),
        contentPadding = PaddingValues(20.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Text(
                text = "SOLUTIONS",
                style = MaterialTheme.typography.labelMedium,
                color = colors.onSurfaceVariant
            )
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = "Industry Solution Frameworks",
                style = MaterialTheme.typography.headlineMedium,
                color = colors.onSurface
            )
        }

        items(KavenridgeRepository.solutions) { solution ->
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(colors.surface, sharp)
                    .border(1.dp, colors.outline, sharp)
                    .padding(16.dp)
            ) {
                Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(
                        text = "${solution.index} · ${solution.category}",
                        style = MaterialTheme.typography.labelSmall,
                        color = colors.onSurfaceVariant
                    )
                    Text(
                        text = solution.title,
                        style = MaterialTheme.typography.titleLarge,
                        color = colors.onSurface
                    )
                    Text(
                        text = solution.description,
                        style = MaterialTheme.typography.bodyMedium,
                        color = colors.onBackground
                    )
                }
            }
        }

        item {
            Button(
                onClick = onNavigateContact,
                shape = sharp,
                modifier = Modifier.fillMaxWidth(),
                colors = ButtonDefaults.buttonColors(
                    containerColor = colors.primary,
                    contentColor = colors.onPrimary
                )
            ) {
                Text("Enquire About Solutions", fontWeight = FontWeight.SemiBold)
            }
        }
    }
}

@Composable
fun ApproachScreen(onNavigateContact: () -> Unit) {
    val colors = MaterialTheme.colorScheme
    val sharp = RoundedCornerShape(2.dp)

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(colors.background),
        contentPadding = PaddingValues(20.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Text(
                text = "OUR APPROACH",
                style = MaterialTheme.typography.labelMedium,
                color = colors.onSurfaceVariant
            )
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = "Intended Engineering Methodology",
                style = MaterialTheme.typography.headlineMedium,
                color = colors.onSurface
            )
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = "Seven structured stages governing how KAVENRIDGE intends to evaluate, plan, and execute industrial opportunities.",
                style = MaterialTheme.typography.bodyMedium,
                color = colors.onSurfaceVariant
            )
        }

        items(KavenridgeRepository.approachStages) { stage ->
            Surface(
                modifier = Modifier.fillMaxWidth(),
                color = colors.surface,
                shape = sharp,
                border = BorderStroke(1.dp, colors.outline)
            ) {
                Column(
                    modifier = Modifier.padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Text(
                        text = "STAGE ${stage.index}",
                        style = MaterialTheme.typography.labelSmall,
                        color = colors.onSurfaceVariant
                    )
                    Text(
                        text = stage.title,
                        style = MaterialTheme.typography.titleLarge,
                        color = colors.onSurface
                    )
                    Text(
                        text = stage.summary,
                        style = MaterialTheme.typography.bodyMedium,
                        color = colors.onBackground
                    )
                    HorizontalDivider(color = colors.outline, modifier = Modifier.padding(vertical = 4.dp))
                    stage.deliverables.forEach { item ->
                        Text(
                            text = "• $item",
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onSurfaceVariant
                        )
                    }
                }
            }
        }

        item {
            Button(
                onClick = onNavigateContact,
                shape = sharp,
                modifier = Modifier.fillMaxWidth(),
                colors = ButtonDefaults.buttonColors(
                    containerColor = colors.primary,
                    contentColor = colors.onPrimary
                )
            ) {
                Text("Engage Engineering Desk", fontWeight = FontWeight.SemiBold)
            }
        }
    }
}
