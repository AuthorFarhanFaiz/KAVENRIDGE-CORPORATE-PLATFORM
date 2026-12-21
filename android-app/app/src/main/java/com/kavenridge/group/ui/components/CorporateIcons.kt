package com.kavenridge.group.ui.components

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.PathFillType
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.graphics.vector.path
import androidx.compose.ui.unit.dp

/**
 * Lightweight 24dp corporate UI vector icons without pulling the large material-icons-extended library.
 */
object CorporateIcons {

    val Business: ImageVector by lazy {
        simpleIcon("Business") {
            moveTo(3f, 21f); verticalLineTo(7f); lineTo(12f, 3f); lineTo(21f, 7f)
            verticalLineTo(21f); close()
            moveTo(5f, 19f); horizontalLineTo(10f); verticalLineTo(15f); horizontalLineTo(14f)
            verticalLineTo(19f); horizontalLineTo(19f); verticalLineTo(8.3f)
            lineTo(12f, 5.2f); lineTo(5f, 8.3f); close()
        }
    }

    val PlayCircleOutline: ImageVector by lazy {
        simpleIcon("PlayCircleOutline") {
            moveTo(12f, 2f)
            curveTo(6.48f, 2f, 2f, 6.48f, 2f, 12f)
            curveTo(2f, 17.52f, 6.48f, 22f, 12f, 22f)
            curveTo(17.52f, 22f, 22f, 17.52f, 22f, 12f)
            curveTo(22f, 6.48f, 17.52f, 2f, 12f, 2f)
            close()
            moveTo(12f, 20f)
            curveTo(7.59f, 20f, 4f, 16.41f, 4f, 12f)
            curveTo(4f, 7.59f, 7.59f, 4f, 12f, 4f)
            curveTo(16.41f, 4f, 20f, 7.59f, 20f, 12f)
            curveTo(20f, 16.41f, 16.41f, 20f, 12f, 20f)
            close()
            moveTo(10f, 16.5f); lineTo(16f, 12f); lineTo(10f, 7.5f); close()
        }
    }

    val Architecture: ImageVector by lazy {
        simpleIcon("Architecture") {
            moveTo(4f, 20f); horizontalLineTo(20f); verticalLineTo(18f); horizontalLineTo(4f); close()
            moveTo(6f, 16f); horizontalLineTo(9f); verticalLineTo(8f); horizontalLineTo(6f); close()
            moveTo(11f, 16f); horizontalLineTo(14f); verticalLineTo(4f); horizontalLineTo(11f); close()
            moveTo(16f, 16f); horizontalLineTo(19f); verticalLineTo(10f); horizontalLineTo(16f); close()
        }
    }

    val Groups: ImageVector by lazy {
        simpleIcon("Groups") {
            moveTo(12f, 12f)
            curveTo(14.21f, 12f, 16f, 10.21f, 16f, 8f)
            curveTo(16f, 5.79f, 14.21f, 4f, 12f, 4f)
            curveTo(9.79f, 4f, 8f, 5.79f, 8f, 8f)
            curveTo(8f, 10.21f, 9.79f, 12f, 12f, 12f)
            close()
            moveTo(12f, 14f)
            curveTo(9.33f, 14f, 4f, 15.34f, 4f, 18f)
            verticalLineTo(20f); horizontalLineTo(20f); verticalLineTo(18f)
            curveTo(20f, 15.34f, 14.67f, 14f, 12f, 14f)
            close()
        }
    }

    val HelpOutline: ImageVector by lazy {
        simpleIcon("HelpOutline") {
            moveTo(11f, 18f); horizontalLineTo(13f); verticalLineTo(16f); horizontalLineTo(11f); close()
            moveTo(12f, 2f)
            curveTo(6.48f, 2f, 2f, 6.48f, 2f, 12f)
            curveTo(2f, 17.52f, 6.48f, 22f, 12f, 22f)
            curveTo(17.52f, 22f, 22f, 17.52f, 22f, 12f)
            curveTo(22f, 6.48f, 17.52f, 2f, 12f, 2f)
            close()
            moveTo(12f, 20f)
            curveTo(7.59f, 20f, 4f, 16.41f, 4f, 12f)
            curveTo(4f, 7.59f, 7.59f, 4f, 12f, 4f)
            curveTo(16.41f, 4f, 20f, 7.59f, 20f, 12f)
            curveTo(20f, 16.41f, 16.41f, 20f, 12f, 20f)
            close()
            moveTo(12f, 6f)
            curveTo(9.79f, 6f, 8f, 7.79f, 8f, 10f)
            horizontalLineTo(10f)
            curveTo(10f, 8.9f, 10.9f, 8f, 12f, 8f)
            curveTo(13.1f, 8f, 14f, 8.9f, 14f, 10f)
            curveTo(14f, 12f, 11f, 11.75f, 11f, 15f)
            horizontalLineTo(13f)
            curveTo(13f, 12.75f, 16f, 12.5f, 16f, 10f)
            curveTo(16f, 7.79f, 14.21f, 6f, 12f, 6f)
            close()
        }
    }

    val CorporateBadge: ImageVector by lazy {
        simpleIcon("CorporateBadge") {
            moveTo(12f, 2f); lineTo(4f, 5f); verticalLineTo(11f)
            curveTo(4f, 16.55f, 7.41f, 21.74f, 12f, 23f)
            curveTo(16.59f, 21.74f, 20f, 16.55f, 20f, 11f)
            verticalLineTo(5f); close()
            moveTo(18f, 11f)
            curveTo(18f, 15.42f, 15.44f, 19.62f, 12f, 20.89f)
            curveTo(8.56f, 19.62f, 6f, 15.42f, 6f, 11f)
            verticalLineTo(6.39f); lineTo(12f, 4.14f); lineTo(18f, 6.39f); close()
        }
    }

    val ExpandMore: ImageVector by lazy {
        simpleIcon("ExpandMore") {
            moveTo(16.59f, 8.59f); lineTo(12f, 13.17f); lineTo(7.41f, 8.59f)
            lineTo(6f, 10f); lineTo(12f, 16f); lineTo(18f, 10f); close()
        }
    }

    val ExpandLess: ImageVector by lazy {
        simpleIcon("ExpandLess") {
            moveTo(12f, 8f); lineTo(6f, 14f); lineTo(7.41f, 15.41f)
            lineTo(12f, 10.83f); lineTo(16.59f, 15.41f); lineTo(18f, 14f); close()
        }
    }

    val ContentCopy: ImageVector by lazy {
        simpleIcon("ContentCopy") {
            moveTo(16f, 1f); horizontalLineTo(4f)
            curveTo(2.9f, 1f, 2f, 1.9f, 2f, 3f)
            verticalLineTo(17f); horizontalLineTo(4f); verticalLineTo(3f)
            horizontalLineTo(16f); close()
            moveTo(19f, 5f); horizontalLineTo(8f)
            curveTo(6.9f, 5f, 6f, 5.9f, 6f, 7f)
            verticalLineTo(21f)
            curveTo(6f, 22.1f, 6.9f, 23f, 8f, 23f)
            horizontalLineTo(19f)
            curveTo(20.1f, 23f, 21f, 22.1f, 21f, 21f)
            verticalLineTo(7f)
            curveTo(21f, 5.9f, 20.1f, 5f, 19f, 5f); close()
            moveTo(19f, 21f); horizontalLineTo(8f); verticalLineTo(7f); horizontalLineTo(19f); close()
        }
    }

    val ErrorOutline: ImageVector by lazy {
        simpleIcon("ErrorOutline") {
            moveTo(11f, 15f); horizontalLineTo(13f); verticalLineTo(17f); horizontalLineTo(11f); close()
            moveTo(11f, 7f); horizontalLineTo(13f); verticalLineTo(13f); horizontalLineTo(11f); close()
            moveTo(11.99f, 2f)
            curveTo(6.47f, 2f, 2f, 6.48f, 2f, 12f)
            curveTo(2f, 17.52f, 6.47f, 22f, 11.99f, 22f)
            curveTo(17.52f, 22f, 22f, 17.52f, 22f, 12f)
            curveTo(22f, 6.48f, 17.52f, 2f, 11.99f, 2f); close()
            moveTo(12f, 20f)
            curveTo(7.58f, 20f, 4f, 16.42f, 4f, 12f)
            curveTo(4f, 7.58f, 7.58f, 4f, 12f, 4f)
            curveTo(16.42f, 4f, 20f, 7.58f, 20f, 12f)
            curveTo(20f, 16.42f, 16.42f, 20f, 12f, 20f); close()
        }
    }

    val Tune: ImageVector by lazy {
        simpleIcon("Tune") {
            moveTo(3f, 17f); verticalLineTo(19f); horizontalLineTo(9f); verticalLineTo(17f); close()
            moveTo(3f, 5f); verticalLineTo(7f); horizontalLineTo(13f); verticalLineTo(5f); close()
            moveTo(13f, 21f); verticalLineTo(19f); horizontalLineTo(21f); verticalLineTo(17f)
            horizontalLineTo(13f); verticalLineTo(15f); horizontalLineTo(11f); verticalLineTo(21f); close()
            moveTo(7f, 9f); verticalLineTo(11f); horizontalLineTo(3f); verticalLineTo(13f)
            horizontalLineTo(7f); verticalLineTo(15f); horizontalLineTo(9f); verticalLineTo(9f); close()
            moveTo(21f, 13f); verticalLineTo(11f); horizontalLineTo(11f); verticalLineTo(13f); close()
            moveTo(15f, 9f); horizontalLineTo(17f); verticalLineTo(7f); horizontalLineTo(21f)
            verticalLineTo(5f); horizontalLineTo(17f); verticalLineTo(3f); horizontalLineTo(15f); close()
        }
    }

    val Partnerships: ImageVector by lazy {
        simpleIcon("Partnerships") {
            moveTo(16f, 11f)
            curveTo(17.66f, 11f, 18.99f, 9.66f, 18.99f, 8f)
            curveTo(18.99f, 6.34f, 17.66f, 5f, 16f, 5f)
            curveTo(14.34f, 5f, 13f, 6.34f, 13f, 8f)
            curveTo(13f, 9.66f, 14.34f, 11f, 16f, 11f); close()
            moveTo(8f, 11f)
            curveTo(9.66f, 11f, 10.99f, 9.66f, 10.99f, 8f)
            curveTo(10.99f, 6.34f, 9.66f, 5f, 8f, 5f)
            curveTo(6.34f, 5f, 5f, 6.34f, 5f, 8f)
            curveTo(5f, 9.66f, 6.34f, 11f, 8f, 11f); close()
            moveTo(8f, 13f)
            curveTo(5.67f, 13f, 1f, 14.17f, 1f, 16.5f)
            verticalLineTo(19f); horizontalLineTo(15f); verticalLineTo(16.5f)
            curveTo(15f, 14.17f, 10.33f, 13f, 8f, 13f); close()
            moveTo(16f, 13f)
            curveTo(15.71f, 13f, 15.38f, 13.02f, 15.03f, 13.05f)
            curveTo(16.19f, 13.89f, 17f, 15.02f, 17f, 16.5f)
            verticalLineTo(19f); horizontalLineTo(23f); verticalLineTo(16.5f)
            curveTo(23f, 14.17f, 18.33f, 13f, 16f, 13f); close()
        }
    }

    val PrivacyShield: ImageVector by lazy {
        simpleIcon("PrivacyShield") {
            moveTo(12f, 1f); lineTo(3f, 5f); verticalLineTo(11f)
            curveTo(3f, 16.55f, 6.84f, 21.74f, 12f, 23f)
            curveTo(17.16f, 21.74f, 21f, 16.55f, 21f, 11f)
            verticalLineTo(5f); close()
            moveTo(12f, 11.99f); horizontalLineTo(19f)
            curveTo(18.47f, 16.11f, 15.72f, 19.78f, 12f, 20.93f)
            verticalLineTo(12f); horizontalLineTo(5f); verticalLineTo(6.3f)
            lineTo(12f, 3.19f); verticalLineTo(11.99f); close()
        }
    }

    val LegalDocument: ImageVector by lazy {
        simpleIcon("LegalDocument") {
            moveTo(14f, 2f); horizontalLineTo(6f)
            curveTo(4.9f, 2f, 4f, 2.9f, 4f, 4f)
            verticalLineTo(20f)
            curveTo(4f, 21.1f, 4.9f, 22f, 6f, 22f)
            horizontalLineTo(18f)
            curveTo(19.1f, 22f, 20f, 21.1f, 20f, 20f)
            verticalLineTo(8f); close()
            moveTo(16f, 18f); horizontalLineTo(8f); verticalLineTo(16f); horizontalLineTo(16f); close()
            moveTo(16f, 14f); horizontalLineTo(8f); verticalLineTo(12f); horizontalLineTo(16f); close()
            moveTo(13f, 9f); verticalLineTo(3.5f); lineTo(18.5f, 9f); close()
        }
    }

    private fun simpleIcon(
        name: String,
        build: androidx.compose.ui.graphics.vector.PathBuilder.() -> Unit
    ): ImageVector = ImageVector.Builder(
        name = name,
        defaultWidth = 24.dp,
        defaultHeight = 24.dp,
        viewportWidth = 24f,
        viewportHeight = 24f
    ).path(
        fill = SolidColor(Color.Black),
        pathFillType = PathFillType.NonZero,
        strokeLineCap = StrokeCap.Butt,
        strokeLineJoin = StrokeJoin.Miter,
        pathBuilder = build
    ).build()
}
