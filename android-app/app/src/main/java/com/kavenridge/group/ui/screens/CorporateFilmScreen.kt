package com.kavenridge.group.ui.screens

import android.net.Uri
import android.widget.MediaController
import android.widget.VideoView
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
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
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.PlayCircleOutline
import androidx.compose.material.icons.outlined.Share
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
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
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import com.kavenridge.group.R
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import com.kavenridge.group.ui.components.CorporateCard
import com.kavenridge.group.ui.components.CorporateSectionHeader
import com.kavenridge.group.ui.components.CorporateSharpShape
import com.kavenridge.group.ui.components.KavenridgeLogo
import com.kavenridge.group.ui.components.OfficialMediaSection
import com.kavenridge.group.ui.components.XPlatformLogo
import com.kavenridge.group.ui.components.YouTubePlatformLogo
import com.kavenridge.group.ui.components.openExternalUri
import com.kavenridge.group.ui.components.shareCorporateContent
import com.kavenridge.group.ui.theme.MidnightNavy
import com.kavenridge.group.ui.theme.PureWhite
import com.kavenridge.group.util.SecurityValidator

@Composable
fun CorporateFilmScreen(
    onOpenContact: () -> Unit
) {
    val context = LocalContext.current
    val colors = MaterialTheme.colorScheme
    val hasProductionMp4 = SecurityValidator.isSafeExternalHttpsUrl(
        KavenridgeCorporateData.CORPORATE_FILM_MP4_URL
    )
    var playInlineMp4 by remember { mutableStateOf(false) }
    var mp4Loading by remember { mutableStateOf(false) }
    var mp4Error by remember { mutableStateOf<String?>(null) }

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
            verticalArrangement = Arrangement.spacedBy(18.dp)
        ) {
            item {
                CorporateSectionHeader(
                    eyebrow = "OFFICIAL CORPORATE FILM",
                    title = KavenridgeCorporateData.FILM_TITLE
                )
            }

            item {
                CorporateCard {
                    Column(modifier = Modifier.fillMaxWidth()) {
                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .aspectRatio(16f / 9f)
                                .background(MidnightNavy)
                        ) {
                            if (playInlineMp4 && hasProductionMp4) {
                                AndroidView(
                                    modifier = Modifier.fillMaxSize(),
                                    factory = { ctx ->
                                        VideoView(ctx).apply {
                                            val controller = MediaController(ctx)
                                            controller.setAnchorView(this)
                                            setMediaController(controller)
                                            setVideoURI(Uri.parse(KavenridgeCorporateData.CORPORATE_FILM_MP4_URL))
                                            setOnPreparedListener { mp ->
                                                mp4Loading = false
                                                mp4Error = null
                                                mp.isLooping = false
                                                start()
                                            }
                                            setOnErrorListener { _, _, _ ->
                                                mp4Loading = false
                                                mp4Error = "Unable to stream MP4 on this connection. Watch via official YouTube or X links below."
                                                playInlineMp4 = false
                                                true
                                            }
                                        }
                                    }
                                )
                                if (mp4Loading) {
                                    CircularProgressIndicator(
                                        color = PureWhite,
                                        modifier = Modifier.align(Alignment.Center)
                                    )
                                }
                            } else {
                                Image(
                                    painter = painterResource(id = R.drawable.img_corporate_film_thumb),
                                    contentDescription = "KAVENRIDGE GROUP OF INDUSTRIES Official Corporate Film Thumbnail",
                                    contentScale = ContentScale.Crop,
                                    modifier = Modifier.fillMaxSize()
                                )
                                Box(
                                    modifier = Modifier
                                        .fillMaxSize()
                                        .background(
                                            Brush.verticalGradient(
                                                colors = listOf(
                                                    MidnightNavy.copy(alpha = 0.20f),
                                                    MidnightNavy.copy(alpha = 0.78f)
                                                )
                                            )
                                        )
                                )
                                Surface(
                                    color = MidnightNavy.copy(alpha = 0.85f),
                                    shape = CorporateSharpShape,
                                    border = BorderStroke(1.dp, PureWhite.copy(alpha = 0.28f)),
                                    modifier = Modifier
                                        .align(Alignment.TopStart)
                                        .padding(14.dp)
                                ) {
                                    Text(
                                        text = "KAVENRIDGE · OFFICIAL RELEASE",
                                        style = MaterialTheme.typography.labelSmall,
                                        color = PureWhite,
                                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 5.dp)
                                    )
                                }
                            }
                        }

                        Column(
                            modifier = Modifier.padding(18.dp),
                            verticalArrangement = Arrangement.spacedBy(12.dp)
                        ) {
                            KavenridgeLogo(emblemSize = 30.dp, showSubtitle = true)

                            Text(
                                text = "Corporate Introduction",
                                style = MaterialTheme.typography.titleLarge,
                                color = colors.onSurface
                            )

                            Text(
                                text = "${KavenridgeCorporateData.FILM_SUBTITLE} Experience our vision across electrical power infrastructure, solar energy, plant automation, and industrial engineering.",
                                style = MaterialTheme.typography.bodyMedium,
                                color = colors.onBackground
                            )

                            if (mp4Error != null) {
                                Text(
                                    text = mp4Error!!,
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = colors.onSurfaceVariant
                                )
                            }

                            HorizontalDivider(color = colors.outline)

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
                                        size = 16.dp
                                    )
                                    Spacer(modifier = Modifier.width(8.dp))
                                    Text("Watch on YouTube", maxLines = 1, fontWeight = FontWeight.SemiBold)
                                }

                                OutlinedButton(
                                    onClick = {
                                        openExternalUri(context, KavenridgeCorporateData.X_VIDEO_POST_URL)
                                    },
                                    shape = CorporateSharpShape,
                                    modifier = Modifier.weight(1f),
                                    border = BorderStroke(1.dp, colors.outline)
                                ) {
                                    XPlatformLogo(tint = colors.onSurface, size = 14.dp)
                                    Spacer(modifier = Modifier.width(8.dp))
                                    Text("View on X", color = colors.onSurface, maxLines = 1)
                                }
                            }

                            if (hasProductionMp4 && !playInlineMp4) {
                                OutlinedButton(
                                    onClick = {
                                        mp4Loading = true
                                        mp4Error = null
                                        playInlineMp4 = true
                                    },
                                    shape = CorporateSharpShape,
                                    modifier = Modifier.fillMaxWidth(),
                                    border = BorderStroke(1.dp, colors.outline)
                                ) {
                                    Icon(
                                        imageVector = Icons.Outlined.PlayCircleOutline,
                                        contentDescription = null,
                                        tint = colors.onSurface,
                                        modifier = Modifier.size(18.dp)
                                    )
                                    Spacer(modifier = Modifier.width(8.dp))
                                    Text("Stream Full HD Master In-App", color = colors.onSurface)
                                }
                            }

                            OutlinedButton(
                                onClick = {
                                    shareCorporateContent(
                                        context = context,
                                        title = "KAVENRIDGE GROUP OF INDUSTRIES — Official Corporate Film",
                                        shareBody = buildString {
                                            appendLine("Watch the Official Corporate Film of ${KavenridgeCorporateData.COMPANY_NAME}")
                                            appendLine(KavenridgeCorporateData.TAGLINE)
                                            appendLine()
                                            appendLine("YouTube: ${KavenridgeCorporateData.YOUTUBE_SHORT_URL}")
                                            appendLine("X Video: ${KavenridgeCorporateData.X_VIDEO_POST_URL}")
                                            appendLine("Official Website: ${KavenridgeCorporateData.WEBSITE_URL}")
                                        }
                                    )
                                },
                                shape = CorporateSharpShape,
                                modifier = Modifier.fillMaxWidth(),
                                border = BorderStroke(1.dp, colors.outline)
                            ) {
                                Icon(
                                    imageVector = Icons.Outlined.Share,
                                    contentDescription = null,
                                    tint = colors.onSurface,
                                    modifier = Modifier.size(18.dp)
                                )
                                Spacer(modifier = Modifier.width(8.dp))
                                Text("Share Corporate Film", color = colors.onSurface)
                            }
                        }
                    }
                }
            }

            item {
                OfficialMediaSection(
                    horizontalPadding = 0,
                    showFilmPreviewCard = false,
                    onNavigateContact = onOpenContact
                )
            }
        }
    }
}
