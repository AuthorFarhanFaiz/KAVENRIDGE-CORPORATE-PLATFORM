package com.kavenridge.group.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material.icons.Icons
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.kavenridge.group.R
import com.kavenridge.group.data.model.BusinessDivision
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import com.kavenridge.group.ui.components.CorporateCard
import com.kavenridge.group.ui.components.CorporateIcons
import com.kavenridge.group.ui.components.CorporateSectionHeader
import com.kavenridge.group.ui.components.CorporateSharpShape
import com.kavenridge.group.ui.components.KavenridgeLogo
import com.kavenridge.group.ui.components.OfficialMediaSection
import com.kavenridge.group.ui.components.XPlatformLogo
import com.kavenridge.group.ui.components.YouTubePlatformLogo
import com.kavenridge.group.ui.components.openExternalUri
import com.kavenridge.group.ui.theme.MetallicSilver
import com.kavenridge.group.ui.theme.MidnightNavy
import com.kavenridge.group.ui.theme.PureWhite

@Composable
fun HomeScreen(
    onOpenDivisions: () -> Unit,
    onOpenDivisionDetail: (BusinessDivision) -> Unit,
    onOpenSolutions: () -> Unit,
    onOpenAbout: () -> Unit,
    onOpenCorporateProfile: () -> Unit,
    onOpenLeadership: () -> Unit,
    onOpenPartnerships: () -> Unit,
    onOpenFaq: () -> Unit,
    onOpenCorporateFilm: () -> Unit,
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
                .widthIn(max = 1040.dp)
                .fillMaxSize(),
            contentPadding = PaddingValues(bottom = 36.dp)
        ) {
            // 1. Hero Visual & Corporate Identity Introduction
            item {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(if (isTablet) 300.dp else 220.dp)
                ) {
                    Image(
                        painter = painterResource(id = R.drawable.img_hero_grid),
                        contentDescription = "Industrial electrical power grid and substation infrastructure",
                        contentScale = ContentScale.Crop,
                        modifier = Modifier.fillMaxSize()
                    )
                    Box(
                        modifier = Modifier
                            .fillMaxSize()
                            .background(
                                Brush.verticalGradient(
                                    colors = listOf(
                                        MidnightNavy.copy(alpha = 0.40f),
                                        MidnightNavy.copy(alpha = 0.90f)
                                    )
                                )
                            )
                    )
                    Column(
                        modifier = Modifier
                            .align(Alignment.BottomStart)
                            .padding(horizontal = hPad, vertical = 22.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Text(
                            text = KavenridgeCorporateData.COMPANY_NAME,
                            style = MaterialTheme.typography.labelMedium,
                            color = MetallicSilver
                        )
                        Text(
                            text = KavenridgeCorporateData.TAGLINE,
                            style = MaterialTheme.typography.displaySmall,
                            color = PureWhite
                        )
                    }
                }

                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(colors.surface)
                        .padding(horizontal = hPad, vertical = 22.dp),
                    verticalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    KavenridgeLogo(emblemSize = 30.dp, showSubtitle = true)
                    Text(
                        text = KavenridgeCorporateData.HERO_INTRO,
                        style = MaterialTheme.typography.bodyLarge,
                        color = colors.onBackground
                    )
                    Row(
                        horizontalArrangement = Arrangement.spacedBy(10.dp),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Button(
                            onClick = onOpenDivisions,
                            shape = CorporateSharpShape,
                            modifier = Modifier.weight(1f),
                            colors = ButtonDefaults.buttonColors(
                                containerColor = colors.primary,
                                contentColor = colors.onPrimary
                            )
                        ) {
                            Text("Business Divisions", maxLines = 1, fontWeight = FontWeight.SemiBold)
                        }
                        OutlinedButton(
                            onClick = onOpenContact,
                            shape = CorporateSharpShape,
                            modifier = Modifier.weight(1f),
                            border = BorderStroke(1.dp, colors.outline)
                        ) {
                            Text("Contact Business Team", maxLines = 1, color = colors.onSurface)
                        }
                    }
                }
                HorizontalDivider(color = colors.outline)
            }

            // 2. Corporate Film Preview
            item {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = hPad, vertical = 24.dp),
                    verticalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    CorporateSectionHeader(
                        eyebrow = "OFFICIAL CORPORATE FILM",
                        title = "Watch Our Corporate Introduction"
                    )
                    CorporateCard {
                        Column(modifier = Modifier.fillMaxWidth()) {
                            Box(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .aspectRatio(16f / 9f)
                                    .clickable { onOpenCorporateFilm() }
                            ) {
                                Image(
                                    painter = painterResource(id = R.drawable.img_corporate_film_thumb),
                                    contentDescription = "Official KAVENRIDGE corporate film preview",
                                    contentScale = ContentScale.Crop,
                                    modifier = Modifier.fillMaxSize()
                                )
                                Box(
                                    modifier = Modifier
                                        .fillMaxSize()
                                        .background(MidnightNavy.copy(alpha = 0.45f))
                                )
                                Surface(
                                    color = MidnightNavy.copy(alpha = 0.88f),
                                    shape = CorporateSharpShape,
                                    border = BorderStroke(1.dp, PureWhite.copy(alpha = 0.35f)),
                                    modifier = Modifier.align(Alignment.Center)
                                ) {
                                    Row(
                                        modifier = Modifier.padding(horizontal = 14.dp, vertical = 9.dp),
                                        verticalAlignment = Alignment.CenterVertically,
                                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                                    ) {
                                        Icon(
                                            imageVector = CorporateIcons.PlayCircleOutline,
                                            contentDescription = null,
                                            tint = PureWhite,
                                            modifier = Modifier.size(20.dp)
                                        )
                                        Text(
                                            text = "View Corporate Film",
                                            style = MaterialTheme.typography.labelMedium,
                                            color = PureWhite
                                        )
                                    }
                                }
                            }

                            Column(
                                modifier = Modifier.padding(16.dp),
                                verticalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                Text(
                                    text = KavenridgeCorporateData.FILM_SUBTITLE,
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = colors.onBackground
                                )
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                                ) {
                                    Button(
                                        onClick = {
                                            openExternalUri(context, KavenridgeCorporateData.YOUTUBE_SHORT_URL)
                                        },
                                        shape = CorporateSharpShape,
                                        modifier = Modifier.weight(1f),
                                        colors = ButtonDefaults.buttonColors(
                                            containerColor = colors.primary,
                                            contentColor = colors.onPrimary
                                        )
                                    ) {
                                        YouTubePlatformLogo(
                                            tint = colors.onPrimary,
                                            cutoutColor = colors.primary,
                                            size = 15.dp
                                        )
                                        Spacer(modifier = Modifier.width(6.dp))
                                        Text("Watch on YouTube", maxLines = 1)
                                    }
                                    OutlinedButton(
                                        onClick = {
                                            openExternalUri(context, KavenridgeCorporateData.X_VIDEO_POST_URL)
                                        },
                                        shape = CorporateSharpShape,
                                        border = BorderStroke(1.dp, colors.outline)
                                    ) {
                                        XPlatformLogo(tint = colors.onSurface, size = 14.dp)
                                        Spacer(modifier = Modifier.width(6.dp))
                                        Text("View on X", color = colors.onSurface)
                                    }
                                }
                            }
                        }
                    }
                }
                HorizontalDivider(color = colors.outline)
            }

            // 3. Five Strategic Business Divisions
            item {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = hPad, vertical = 24.dp),
                    verticalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.Bottom
                    ) {
                        CorporateSectionHeader(
                            eyebrow = "BUSINESS ARCHITECTURE",
                            title = "Five Strategic Divisions",
                            modifier = Modifier.weight(1f)
                        )
                        Text(
                            text = "View All →",
                            style = MaterialTheme.typography.labelMedium,
                            color = colors.onSurface,
                            modifier = Modifier
                                .padding(start = 12.dp)
                                .clickable { onOpenDivisions() }
                        )
                    }

                    val rows = KavenridgeCorporateData.divisions.chunked(if (isTablet) 2 else 1)
                    rows.forEach { rowItems ->
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(12.dp)
                        ) {
                            rowItems.forEach { division ->
                                CorporateCard(
                                    modifier = Modifier
                                        .weight(1f)
                                        .clickable { onOpenDivisionDetail(division) }
                                ) {
                                    Column(
                                        modifier = Modifier.padding(16.dp),
                                        verticalArrangement = Arrangement.spacedBy(6.dp)
                                    ) {
                                        Text(
                                            text = division.code,
                                            style = MaterialTheme.typography.labelSmall,
                                            color = colors.onSurfaceVariant
                                        )
                                        Text(
                                            text = division.title,
                                            style = MaterialTheme.typography.titleMedium,
                                            color = colors.onSurface
                                        )
                                        Text(
                                            text = division.summary,
                                            style = MaterialTheme.typography.bodyMedium,
                                            color = colors.onSurfaceVariant
                                        )
                                        Text(
                                            text = "Explore Division →",
                                            style = MaterialTheme.typography.labelMedium,
                                            color = colors.onSurface,
                                            modifier = Modifier.padding(top = 4.dp)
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
                HorizontalDivider(color = colors.outline)
            }

            // 4. Featured Engineering Areas & Solutions Preview
            item {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(colors.surface)
                        .padding(horizontal = hPad, vertical = 24.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    CorporateSectionHeader(
                        eyebrow = "FEATURED ENGINEERING AREAS",
                        title = "Structured Technical Focus",
                        subtitle = "Explore engineering, clean energy, automation, and infrastructure frameworks tailored for industrial collaboration."
                    )
                    KavenridgeCorporateData.solutions.take(3).forEach { domain ->
                        Surface(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clickable { onOpenSolutions() },
                            color = colors.background,
                            shape = CorporateSharpShape,
                            border = BorderStroke(1.dp, colors.outline)
                        ) {
                            Column(
                                modifier = Modifier.padding(14.dp),
                                verticalArrangement = Arrangement.spacedBy(4.dp)
                            ) {
                                Text(
                                    text = "${domain.index} · ${domain.category}",
                                    style = MaterialTheme.typography.labelSmall,
                                    color = colors.onSurfaceVariant
                                )
                                Text(
                                    text = domain.title,
                                    style = MaterialTheme.typography.titleMedium,
                                    color = colors.onSurface
                                )
                            }
                        }
                    }
                    OutlinedButton(
                        onClick = onOpenSolutions,
                        shape = CorporateSharpShape,
                        border = BorderStroke(1.dp, colors.outline)
                    ) {
                        Text("Explore Solutions & Capabilities →", color = colors.onSurface)
                    }
                }
                HorizontalDivider(color = colors.outline)
            }

            // 5. Strategic Vision & Corporate Governance
            item {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = hPad, vertical = 24.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    CorporateSectionHeader(
                        eyebrow = "STRATEGIC VISION",
                        title = "Building Credible Industrial Foundations",
                        subtitle = KavenridgeCorporateData.STRATEGIC_VISION_SUMMARY
                    )
                    Row(horizontalArrangement = Arrangement.spacedBy(18.dp)) {
                        Text(
                            text = "About Us →",
                            style = MaterialTheme.typography.labelMedium,
                            color = colors.onSurface,
                            modifier = Modifier.clickable { onOpenAbout() }
                        )
                        Text(
                            text = "Corporate Profile →",
                            style = MaterialTheme.typography.labelMedium,
                            color = colors.onSurface,
                            modifier = Modifier.clickable { onOpenCorporateProfile() }
                        )
                        Text(
                            text = "Leadership →",
                            style = MaterialTheme.typography.labelMedium,
                            color = colors.onSurface,
                            modifier = Modifier.clickable { onOpenLeadership() }
                        )
                    }
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        OutlinedButton(
                            onClick = onOpenPartnerships,
                            shape = CorporateSharpShape,
                            modifier = Modifier.weight(1f),
                            border = BorderStroke(1.dp, colors.outline)
                        ) {
                            Text("Partnerships & OEM →", color = colors.onSurface, maxLines = 1)
                        }
                        OutlinedButton(
                            onClick = onOpenFaq,
                            shape = CorporateSharpShape,
                            modifier = Modifier.weight(1f),
                            border = BorderStroke(1.dp, colors.outline)
                        ) {
                            Text("108-Q Corporate FAQ →", color = colors.onSurface, maxLines = 1)
                        }
                    }
                }
                HorizontalDivider(color = colors.outline)
            }

            // 6. Official Media & Social Connection + Contact Business Team
            item {
                OfficialMediaSection(
                    horizontalPadding = if (isTablet) 32 else 20,
                    showFilmPreviewCard = false,
                    onOpenCorporateFilm = onOpenCorporateFilm,
                    onNavigateContact = onOpenContact
                )
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = hPad)
                ) {
                    Button(
                        onClick = onOpenContact,
                        shape = CorporateSharpShape,
                        modifier = Modifier.fillMaxWidth(),
                        colors = ButtonDefaults.buttonColors(
                            containerColor = colors.primary,
                            contentColor = colors.onPrimary
                        )
                    ) {
                        Text(
                            text = "Open Partnerships & Business Inquiry Desk",
                            fontWeight = FontWeight.SemiBold
                        )
                    }
                }
            }
        }
    }
}
