package com.kavenridge.group.ui.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@Composable
fun KavenridgeLogo(
    modifier: Modifier = Modifier,
    emblemSize: Dp = 30.dp,
    showSubtitle: Boolean = false
) {
    val primaryColor = MaterialTheme.colorScheme.onSurface
    val mutedColor = MaterialTheme.colorScheme.onSurfaceVariant
    val frameColor = primaryColor.copy(alpha = 0.35f)

    Row(
        modifier = modifier,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Canvas(modifier = Modifier.size(emblemSize)) {
            val scaleX = size.width / 40f
            val scaleY = size.height / 40f

            drawRect(
                color = frameColor,
                topLeft = Offset(1.5f * scaleX, 1.5f * scaleY),
                size = Size(37f * scaleX, 37f * scaleY),
                style = Stroke(width = 1.5f * scaleX)
            )

            drawLine(
                color = primaryColor,
                start = Offset(11f * scaleX, 9f * scaleY),
                end = Offset(11f * scaleX, 31f * scaleY),
                strokeWidth = 2.5f * scaleX,
                cap = StrokeCap.Square
            )

            val kArm = Path().apply {
                moveTo(28f * scaleX, 9f * scaleY)
                lineTo(15.5f * scaleX, 20f * scaleY)
                lineTo(28.5f * scaleX, 31f * scaleY)
            }
            drawPath(
                path = kArm,
                color = primaryColor,
                style = Stroke(
                    width = 2.5f * scaleX,
                    cap = StrokeCap.Square,
                    join = StrokeJoin.Miter
                )
            )

            val cornerAccent = Path().apply {
                moveTo(22f * scaleX, 9f * scaleY)
                lineTo(31f * scaleX, 9f * scaleY)
                lineTo(31f * scaleX, 13f * scaleY)
            }
            drawPath(
                path = cornerAccent,
                color = mutedColor,
                style = Stroke(width = 1.5f * scaleX, cap = StrokeCap.Square)
            )
        }

        Spacer(modifier = Modifier.width(10.dp))

        Column {
            Text(
                text = "KAVENRIDGE",
                color = primaryColor,
                fontSize = 15.sp,
                fontWeight = FontWeight.SemiBold,
                letterSpacing = 2.4.sp,
                maxLines = 1
            )
            if (showSubtitle) {
                Text(
                    text = "GROUP OF INDUSTRIES",
                    color = mutedColor,
                    fontSize = 9.sp,
                    fontWeight = FontWeight.Medium,
                    letterSpacing = 1.8.sp,
                    maxLines = 1
                )
            }
        }
    }
}
