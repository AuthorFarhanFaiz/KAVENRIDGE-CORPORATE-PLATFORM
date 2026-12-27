package com.kavenridge.group.ui.screens

import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Share
import androidx.compose.material3.Button
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import com.kavenridge.group.ui.components.CorporateCard
import com.kavenridge.group.ui.components.CorporateSectionHeader
import com.kavenridge.group.ui.components.CorporateSharpShape
import com.kavenridge.group.ui.components.KavenridgeLogo
import com.kavenridge.group.ui.components.shareCorporateContent

private const val CORPORATE_FILM_EMBED_URL =
    "https://www.youtube-nocookie.com/embed/2jBQbgywVec?rel=0&playsinline=1&modestbranding=1"

@Composable
fun CorporateFilmScreen(
    onOpenContact: () -> Unit
) {
    val context = LocalContext.current
    val colors = MaterialTheme.colorScheme

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .widthIn(max = 960.dp),
        contentPadding = PaddingValues(horizontal = 20.dp, vertical = 24.dp),
        verticalArrangement = Arrangement.spacedBy(18.dp)
    ) {
        item {
            CorporateSectionHeader(
                eyebrow = "OFFICIAL CORPORATE FILM",
                title = KavenridgeCorporateData.FILM_TITLE,
                subtitle = KavenridgeCorporateData.FILM_SUBTITLE
            )
        }

        item {
            CorporateCard {
                Column(
                    modifier = Modifier.padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    KavenridgeLogo(showSubtitle = true)
                    Text(
                        text = "Official Corporate Film",
                        style = MaterialTheme.typography.titleLarge,
                        color = colors.onSurface
                    )
                    AndroidView(
                        modifier = Modifier
                            .fillMaxWidth()
                            .aspectRatio(16f / 9f),
                        factory = { viewContext ->
                            WebView(viewContext).apply {
                                settings.javaScriptEnabled = true
                                settings.domStorageEnabled = true
                                settings.mediaPlaybackRequiresUserGesture = true
                                settings.allowFileAccess = false
                                settings.allowContentAccess = false
                                settings.mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
                                settings.javaScriptCanOpenWindowsAutomatically = false
                                settings.setSupportMultipleWindows(false)
                                webChromeClient = WebChromeClient()
                                webViewClient = object : WebViewClient() {
                                    override fun shouldOverrideUrlLoading(
                                        view: WebView?,
                                        request: WebResourceRequest?
                                    ): Boolean {
                                        val host = request?.url?.host?.lowercase() ?: return true
                                        return host != "www.youtube-nocookie.com" &&
                                            host != "youtube-nocookie.com" &&
                                            host != "www.youtube.com" &&
                                            host != "youtube.com"
                                    }
                                }
                                setDownloadListener { _, _, _, _, _ -> /* Downloads intentionally disabled. */ }
                                setOnLongClickListener { true }
                                loadUrl(CORPORATE_FILM_EMBED_URL)
                            }
                        },
                        update = { view ->
                            if (view.url.isNullOrBlank()) view.loadUrl(CORPORATE_FILM_EMBED_URL)
                        }
                    )
                    Text(
                        text = "The film plays inside the KAVENRIDGE app. Video downloads and external video redirects are not provided.",
                        style = MaterialTheme.typography.bodySmall,
                        color = colors.onSurfaceVariant
                    )
                    Button(
                        onClick = {
                            shareCorporateContent(
                                context = context,
                                title = "${KavenridgeCorporateData.COMPANY_NAME} — Official Corporate Film",
                                shareBody = buildString {
                                    appendLine("Watch the official corporate film of ${KavenridgeCorporateData.COMPANY_NAME}.")
                                    appendLine(KavenridgeCorporateData.TAGLINE)
                                    appendLine(KavenridgeCorporateData.WEBSITE_URL.trimEnd('/') + "/corporate-film")
                                }
                            )
                        },
                        shape = CorporateSharpShape,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Icon(imageVector = Icons.Outlined.Share, contentDescription = null)
                        Text(
                            text = "Share Official Film",
                            modifier = Modifier.padding(start = 8.dp),
                            fontWeight = FontWeight.SemiBold
                        )
                    }
                    Button(
                        onClick = onOpenContact,
                        shape = CorporateSharpShape,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text("Contact KAVENRIDGE")
                    }
                }
            }
        }
    }
}
