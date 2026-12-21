package com.kavenridge.group.ui.components

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.widget.Toast
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.kavenridge.group.util.SecurityValidator

@Composable
fun YouTubePlatformLogo(
    tint: Color,
    cutoutColor: Color,
    modifier: Modifier = Modifier,
    size: Dp = 18.dp
) {
    Canvas(modifier = modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val rectTop = h * 0.16f
        val rectH = h * 0.68f
        drawRoundRect(
            color = tint,
            topLeft = Offset(0f, rectTop),
            size = Size(w, rectH),
            cornerRadius = CornerRadius(w * 0.22f, w * 0.22f)
        )
        val playTriangle = Path().apply {
            moveTo(w * 0.40f, h * 0.34f)
            lineTo(w * 0.69f, h * 0.50f)
            lineTo(w * 0.40f, h * 0.66f)
            close()
        }
        drawPath(path = playTriangle, color = cutoutColor)
    }
}

@Composable
fun XPlatformLogo(
    tint: Color,
    modifier: Modifier = Modifier,
    size: Dp = 16.dp
) {
    Canvas(modifier = modifier.size(size)) {
        val s = this.size.minDimension / 24f
        val xPath = Path().apply {
            moveTo(18.244f * s, 2.25f * s)
            lineTo(21.552f * s, 2.25f * s)
            lineTo(14.325f * s, 10.51f * s)
            lineTo(22.827f * s, 21.75f * s)
            lineTo(16.17f * s, 21.75f * s)
            lineTo(10.956f * s, 14.933f * s)
            lineTo(4.99f * s, 21.75f * s)
            lineTo(1.68f * s, 21.75f * s)
            lineTo(9.41f * s, 12.915f * s)
            lineTo(1.254f * s, 2.25f * s)
            lineTo(8.08f * s, 2.25f * s)
            lineTo(12.793f * s, 8.481f * s)
            close()
        }
        drawPath(path = xPath, color = tint)
    }
}

fun openExternalUri(context: Context, rawUrl: String) {
    if (!SecurityValidator.isSafeExternalHttpsUrl(rawUrl)) {
        Toast.makeText(context, "Blocked unsafe external link.", Toast.LENGTH_SHORT).show()
        return
    }
    runCatching {
        val intent = Intent(Intent.ACTION_VIEW, Uri.parse(rawUrl)).apply {
            addCategory(Intent.CATEGORY_BROWSABLE)
        }
        context.startActivity(intent)
    }.onFailure {
        Toast.makeText(context, "No compatible browser application available.", Toast.LENGTH_SHORT).show()
    }
}

fun openBusinessEmail(
    context: Context,
    email: String,
    subject: String,
    body: String = ""
) {
    if (!SecurityValidator.isValidBusinessEmail(email)) return
    runCatching {
        val mailUri = Uri.parse("mailto:${Uri.encode(email)}")
        val intent = Intent(Intent.ACTION_SENDTO, mailUri).apply {
            putExtra(Intent.EXTRA_SUBJECT, SecurityValidator.sanitizeSingleLineInput(subject, 160))
            if (body.isNotBlank()) {
                putExtra(Intent.EXTRA_TEXT, SecurityValidator.sanitizeMessageInput(body, 4000))
            }
        }
        context.startActivity(Intent.createChooser(intent, "Contact Business Team"))
    }.onFailure {
        Toast.makeText(context, "No email application found on device.", Toast.LENGTH_SHORT).show()
    }
}

fun shareCorporateContent(context: Context, title: String, shareBody: String) {
    runCatching {
        val intent = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_SUBJECT, SecurityValidator.sanitizeSingleLineInput(title, 160))
            putExtra(Intent.EXTRA_TEXT, SecurityValidator.sanitizeMessageInput(shareBody, 4000))
        }
        context.startActivity(Intent.createChooser(intent, "Share via"))
    }.onFailure {
        Toast.makeText(context, "Unable to open share dialog.", Toast.LENGTH_SHORT).show()
    }
}

fun copyTextToClipboard(context: Context, label: String, text: String) {
    runCatching {
        val clipboard = context.getSystemService(Context.CLIPBOARD_SERVICE) as? ClipboardManager
        clipboard?.setPrimaryClip(ClipData.newPlainText(label, text))
        Toast.makeText(context, "Copied to clipboard.", Toast.LENGTH_SHORT).show()
    }
}
