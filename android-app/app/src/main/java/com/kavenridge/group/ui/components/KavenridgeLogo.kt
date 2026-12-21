package com.kavenridge.group.ui.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.size
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@Composable
fun KavenridgeEmblemMark(
    modifier: Modifier = Modifier,
    emblemSize: Dp = 32.dp,
    primaryColor: Color = MaterialTheme.colorScheme.onSurface,
    mutedColor: Color = MaterialTheme.colorScheme.onSurfaceVariant
) {
    Canvas(modifier = modifier.size(emblemSize)) {
        val sx = size.width / 40f
        val sy = size.height / 40f

        drawRect(
            color = primaryColor.copy(alpha = 0.35f),
            topLeft = Offset(1.5f * sx, 1.5f * sy),
            size = Size(37f * sx, 37f * sy),
            style = Stroke(width = 1.5f * sx)
        )

        drawLine(
            color = primaryColor,
            start = Offset(11f * sx, 9f * sy),
            end = Offset(11f * sx, 31f * sy),
            strokeWidth = 2.5f * sx,
            cap = StrokeCap.Square
        )

        val kArm = Path().apply {
            moveTo(28f * sx, 9f * sy)
            lineTo(15.5f * sx, 20f * sy)
            lineTo(28.5f * sx, 31f * sy)
        }
        drawPath(
            path = kArm,
            color = primaryColor,
            style = Stroke(width = 2.5f * sx, cap = StrokeCap.Square, join = StrokeJoin.Miter)
        )

        val bracket = Path().apply {
            moveTo(22f * sx, 9f * sy)
            lineTo(31f * sx, 9f * sy)
            lineTo(31f * sx, 13f * sy)
        }
        drawPath(
            path = bracket,
            color = mutedColor,
            style = Stroke(width = 1.5f * sx, cap = StrokeCap.Square)
        )
    }
}

@Composable
fun KavenridgeLogo(
    modifier: Modifier = Modifier,
    emblemSize: Dp = 28.dp,
    showSubtitle: Boolean = false
) {
    val colors = MaterialTheme.colorScheme
    Row(
        modifier = modifier,
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        KavenridgeEmblemMark(
            emblemSize = emblemSize,
            primaryColor = colors.onSurface,
            mutedColor = colors.onSurfaceVariant
        )
        Column {
            Text(
                text = "KAVENRIDGE",
                color = colors.onSurface,
                fontSize = 15.sp,
                fontWeight = FontWeight.SemiBold,
                letterSpacing = 2.4.sp,
                maxLines = 1
            )
            if (showSubtitle) {
                Text(
                    text = "GROUP OF INDUSTRIES",
                    color = colors.onSurfaceVariant,
                    fontSize = 9.sp,
                    fontWeight = FontWeight.Medium,
                    letterSpacing = 1.8.sp,
                    maxLines = 1
                )
            }
        }
    }
}
