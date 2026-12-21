package com.kavenridge.group.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Email
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.kavenridge.group.data.repository.KavenridgeCorporateData

@Composable
fun OfficialMediaSection(
    horizontalPadding: Int = 20,
    showFilmPreviewCard: Boolean = true,
    onOpenCorporateFilm: (() -> Unit)? = null,
    onNavigateContact: (() -> Unit)? = null
) {
    val context = LocalContext.current
    val colors = MaterialTheme.colorScheme

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = horizontalPadding.dp, vertical = 20.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        CorporateSectionHeader(
            eyebrow = "OFFICIAL MEDIA & SOCIAL",
            title = "Verified Corporate Channels",
            subtitle = "Connect exclusively through official KAVENRIDGE GROUP OF INDUSTRIES channels."
        )

        CorporateCard {
            Column(modifier = Modifier.fillMaxWidth()) {
                if (showFilmPreviewCard && onOpenCorporateFilm != null) {
                    ChannelRow(
                        title = "Official Corporate Film",
                        detail = "Watch corporate introduction & media brief",
                        leading = {
                            Icon(
                                imageVector = CorporateIcons.PlayCircleOutline,
                                contentDescription = "Official Corporate Film",
                                tint = colors.onSurface,
                                modifier = Modifier.size(20.dp)
                            )
                        },
                        onClick = onOpenCorporateFilm
                    )
                    HorizontalDivider(color = colors.outline)
                }

                ChannelRow(
                    title = "Watch on YouTube",
                    detail = "Official Corporate Film (YouTube Shorts)",
                    leading = {
                        YouTubePlatformLogo(
                            tint = colors.onSurface,
                            cutoutColor = colors.surface,
                            size = 18.dp
                        )
                    },
                    onClick = { openExternalUri(context, KavenridgeCorporateData.YOUTUBE_SHORT_URL) }
                )
                HorizontalDivider(color = colors.outline)

                ChannelRow(
                    title = "Official YouTube Channel",
                    detail = KavenridgeCorporateData.YOUTUBE_HANDLE,
                    leading = {
                        YouTubePlatformLogo(
                            tint = colors.onSurfaceVariant,
                            cutoutColor = colors.surface,
                            size = 18.dp
                        )
                    },
                    onClick = { openExternalUri(context, KavenridgeCorporateData.YOUTUBE_CHANNEL_URL) }
                )
                HorizontalDivider(color = colors.outline)

                ChannelRow(
                    title = "Follow on X",
                    detail = KavenridgeCorporateData.X_HANDLE,
                    leading = {
                        XPlatformLogo(tint = colors.onSurface, size = 16.dp)
                    },
                    onClick = { openExternalUri(context, KavenridgeCorporateData.X_PROFILE_URL) }
                )
                HorizontalDivider(color = colors.outline)

                ChannelRow(
                    title = "Official Corporate Post on X",
                    detail = "View official announcement video post",
                    leading = {
                        XPlatformLogo(tint = colors.onSurfaceVariant, size = 16.dp)
                    },
                    onClick = { openExternalUri(context, KavenridgeCorporateData.X_VIDEO_POST_URL) }
                )
                HorizontalDivider(color = colors.outline)

                ChannelRow(
                    title = "Visit Official Website",
                    detail = KavenridgeCorporateData.WEBSITE_URL.removePrefix("https://"),
                    leading = {
                        KavenridgeEmblemMark(
                            emblemSize = 18.dp,
                            primaryColor = colors.onSurface,
                            mutedColor = colors.onSurfaceVariant
                        )
                    },
                    onClick = { openExternalUri(context, KavenridgeCorporateData.WEBSITE_URL) }
                )
                HorizontalDivider(color = colors.outline)

                ChannelRow(
                    title = "Contact Business Team",
                    detail = KavenridgeCorporateData.CONTACT_EMAIL,
                    leading = {
                        Icon(
                            imageVector = Icons.Outlined.Email,
                            contentDescription = "Email KAVENRIDGE Business Team",
                            tint = colors.onSurface,
                            modifier = Modifier.size(18.dp)
                        )
                    },
                    onClick = {
                        if (onNavigateContact != null) {
                            onNavigateContact()
                        } else {
                            openBusinessEmail(
                                context = context,
                                email = KavenridgeCorporateData.CONTACT_EMAIL,
                                subject = "Business Inquiry — KAVENRIDGE GROUP OF INDUSTRIES"
                            )
                        }
                    }
                )
            }
        }
    }
}

@Composable
private fun ChannelRow(
    title: String,
    detail: String,
    leading: @Composable () -> Unit,
    onClick: () -> Unit
) {
    val colors = MaterialTheme.colorScheme
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .background(colors.surface)
            .clickable(onClick = onClick)
            .padding(horizontal = 16.dp, vertical = 14.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Surface(
            color = colors.background,
            shape = CorporateSharpShape,
            border = BorderStroke(1.dp, colors.outline)
        ) {
            Row(
                modifier = Modifier.padding(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                leading()
            }
        }
        Spacer(modifier = Modifier.width(12.dp))
        Column(modifier = Modifier.weight(1f)) {
            Text(
                text = title,
                style = MaterialTheme.typography.titleMedium,
                color = colors.onSurface
            )
            Text(
                text = detail,
                style = MaterialTheme.typography.bodyMedium,
                color = colors.onSurfaceVariant
            )
        }
        Text(
            text = "↗",
            style = MaterialTheme.typography.labelMedium,
            fontWeight = FontWeight.SemiBold,
            color = colors.onSurfaceVariant
        )
    }
}
