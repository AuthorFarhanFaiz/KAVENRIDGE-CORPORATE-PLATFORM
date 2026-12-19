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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Language
import androidx.compose.material.icons.outlined.MailOutline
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
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.kavenridge.group.data.KavenridgeRepository

@Composable
fun OfficialMediaSection(
    horizontalPadding: Int = 20,
    onNavigateContact: (() -> Unit)? = null
) {
    val context = LocalContext.current
    val colors = MaterialTheme.colorScheme
    val sharp = RoundedCornerShape(2.dp)

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .background(colors.background)
            .padding(horizontal = horizontalPadding.dp, vertical = 24.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Text(
            text = "OFFICIAL MEDIA & SOCIAL",
            style = MaterialTheme.typography.labelMedium,
            color = colors.onSurfaceVariant
        )
        Text(
            text = "Official Corporate Film & Channels",
            style = MaterialTheme.typography.headlineMedium,
            color = colors.onSurface
        )

        // Official Corporate Film Showcase Card
        Surface(
            modifier = Modifier.fillMaxWidth(),
            color = colors.surface,
            shape = sharp,
            border = BorderStroke(1.dp, colors.outline)
        ) {
            Column(
                modifier = Modifier.padding(18.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                KavenridgeLogo(emblemSize = 28.dp, showSubtitle = true)
                Text(
                    text = "Official Corporate Film",
                    style = MaterialTheme.typography.titleLarge,
                    color = colors.onSurface
                )
                Text(
                    text = "${KavenridgeRepository.COMPANY_NAME} — ${KavenridgeRepository.TAGLINE}",
                    style = MaterialTheme.typography.bodyMedium,
                    color = colors.onSurfaceVariant
                )
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Button(
                        onClick = {
                            openExternalUri(context, KavenridgeRepository.YOUTUBE_SHORT_URL)
                        },
                        shape = sharp,
                        modifier = Modifier.weight(1f),
                        colors = ButtonDefaults.buttonColors(
                            containerColor = colors.primary,
                            contentColor = colors.onPrimary
                        )
                    ) {
                        YouTubePlatformLogo(
                            tint = colors.onPrimary,
                            cutoutColor = colors.primary,
                            size = 16.dp
                        )
                        Spacer(modifier = Modifier.size(8.dp))
                        Text("Watch on YouTube", maxLines = 1, fontWeight = FontWeight.SemiBold)
                    }

                    OutlinedButton(
                        onClick = {
                            openExternalUri(context, KavenridgeRepository.X_VIDEO_POST_URL)
                        },
                        shape = sharp,
                        border = BorderStroke(1.dp, colors.outline)
                    ) {
                        XPlatformLogo(tint = colors.onSurface, size = 14.dp)
                        Spacer(modifier = Modifier.size(8.dp))
                        Text("X Post", color = colors.onSurface, maxLines = 1)
                    }
                }
            }
        }

        // Official Social & Direct Corporate Destinations
        Surface(
            modifier = Modifier.fillMaxWidth(),
            color = colors.surface,
            shape = sharp,
            border = BorderStroke(1.dp, colors.outline)
        ) {
            Column(modifier = Modifier.fillMaxWidth()) {
                // Watch on YouTube
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { openExternalUri(context, KavenridgeRepository.YOUTUBE_CHANNEL_URL) }
                        .padding(horizontal = 16.dp, vertical = 14.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    YouTubePlatformLogo(
                        tint = colors.onSurface,
                        cutoutColor = colors.surface,
                        size = 18.dp
                    )
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = "Watch on YouTube",
                            style = MaterialTheme.typography.titleMedium,
                            color = colors.onSurface
                        )
                        Text(
                            text = "youtube.com/@kavenridge_group",
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onSurfaceVariant
                        )
                    }
                    Text(
                        text = "↗",
                        style = MaterialTheme.typography.titleMedium,
                        color = colors.onSurfaceVariant
                    )
                }

                HorizontalDivider(color = colors.outline)

                // Follow on X
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { openExternalUri(context, KavenridgeRepository.X_PROFILE_URL) }
                        .padding(horizontal = 16.dp, vertical = 14.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    XPlatformLogo(tint = colors.onSurface, size = 16.dp)
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = "Follow on X",
                            style = MaterialTheme.typography.titleMedium,
                            color = colors.onSurface
                        )
                        Text(
                            text = "@KavenridgeGroup · x.com/KavenridgeGroup",
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onSurfaceVariant
                        )
                    }
                    Text(
                        text = "↗",
                        style = MaterialTheme.typography.titleMedium,
                        color = colors.onSurfaceVariant
                    )
                }

                HorizontalDivider(color = colors.outline)

                // Visit Official Website
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { openExternalUri(context, KavenridgeRepository.WEBSITE_URL) }
                        .padding(horizontal = 16.dp, vertical = 14.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    Icon(
                        imageVector = Icons.Outlined.Language,
                        contentDescription = "Official Website",
                        tint = colors.onSurface,
                        modifier = Modifier.size(18.dp)
                    )
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = "Visit Official Website",
                            style = MaterialTheme.typography.titleMedium,
                            color = colors.onSurface
                        )
                        Text(
                            text = KavenridgeRepository.WEBSITE_URL,
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onSurfaceVariant
                        )
                    }
                    Text(
                        text = "↗",
                        style = MaterialTheme.typography.titleMedium,
                        color = colors.onSurfaceVariant
                    )
                }

                HorizontalDivider(color = colors.outline)

                // Contact Business Team
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable {
                            val opened = openBusinessEmail(context, KavenridgeRepository.CONTACT_EMAIL)
                            if (!opened) {
                                onNavigateContact?.invoke()
                            }
                        }
                        .padding(horizontal = 16.dp, vertical = 14.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    Icon(
                        imageVector = Icons.Outlined.MailOutline,
                        contentDescription = "Contact Business Team",
                        tint = colors.onSurface,
                        modifier = Modifier.size(18.dp)
                    )
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = "Contact Business Team",
                            style = MaterialTheme.typography.titleMedium,
                            color = colors.onSurface
                        )
                        Text(
                            text = KavenridgeRepository.CONTACT_EMAIL,
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onSurfaceVariant
                        )
                    }
                    Text(
                        text = "→",
                        style = MaterialTheme.typography.titleMedium,
                        color = colors.onSurfaceVariant
                    )
                }
            }
        }
    }
}
