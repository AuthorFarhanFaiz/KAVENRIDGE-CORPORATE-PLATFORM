package com.kavenridge.group.ui.components

import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.net.Uri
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

fun openExternalUri(context: Context, uriString: String): Boolean {
    return try {
        val intent = Intent(Intent.ACTION_VIEW, Uri.parse(uriString)).apply {
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        context.startActivity(intent)
        true
    } catch (_: ActivityNotFoundException) {
        false
    } catch (_: Exception) {
        false
    }
}

fun openBusinessEmail(
    context: Context,
    email: String,
    subject: String = "Corporate Enquiry — KAVENRIDGE GROUP OF INDUSTRIES",
    body: String = ""
): Boolean {
    return try {
        val mailUri = Uri.parse("mailto:$email").buildUpon()
            .appendQueryParameter("subject", subject)
            .apply {
                if (body.isNotBlank()) {
                    appendQueryParameter("body", body)
                }
            }
            .build()
        val intent = Intent(Intent.ACTION_SENDTO, mailUri).apply {
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        context.startActivity(intent)
        true
    } catch (_: ActivityNotFoundException) {
        false
    } catch (_: Exception) {
        false
    }
}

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
        val boxTop = h * 0.14f
        val boxHeight = h * 0.72f
        val radius = w * 0.22f

        drawRoundRect(
            color = tint,
            topLeft = Offset(0f, boxTop),
            size = Size(w, boxHeight),
            cornerRadius = CornerRadius(radius, radius)
        )

        val playTriangle = Path().apply {
            moveTo(w * 0.40f, h * 0.34f)
            lineTo(w * 0.40f, h * 0.66f)
            lineTo(w * 0.68f, h * 0.50f)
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
        val sx = this.size.width / 24f
        val sy = this.size.height / 24f

        val outerLeft = Path().apply {
            moveTo(18.244f * sx, 2.25f * sy)
            lineTo(21.552f * sx, 2.25f * sy)
            lineTo(14.325f * sx, 10.51f * sy)
            lineTo(22.827f * sx, 21.75f * sy)
            lineTo(16.170f * sx, 21.75f * sy)
            lineTo(10.956f * sx, 14.933f * sy)
            lineTo(4.990f * sx, 21.75f * sy)
            lineTo(1.680f * sx, 21.75f * sy)
            lineTo(9.410f * sx, 12.915f * sy)
            lineTo(1.254f * sx, 2.25f * sy)
            lineTo(8.080f * sx, 2.25f * sy)
            lineTo(12.793f * sx, 8.481f * sy)
            close()
        }
        drawPath(path = outerLeft, color = tint)
    }
}
