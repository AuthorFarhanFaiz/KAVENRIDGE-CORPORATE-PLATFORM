package com.kavenridge.group.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable

private val DarkColorScheme = darkColorScheme(
    primary = PureWhite,
    onPrimary = MidnightNavy,
    secondary = MetallicSilver,
    onSecondary = MidnightNavy,
    background = MidnightNavy,
    onBackground = MetallicSilver,
    surface = DeepCorporateNavy,
    onSurface = PureWhite,
    surfaceVariant = Graphite,
    onSurfaceVariant = SteelGrey,
    outline = SubtleBorderDark
)

private val LightColorScheme = lightColorScheme(
    primary = DeepCorporateNavy,
    onPrimary = PureWhite,
    secondary = Graphite,
    onSecondary = PureWhite,
    background = PureWhite,
    onBackground = Graphite,
    surface = SoftBackground,
    onSurface = DeepCorporateNavy,
    surfaceVariant = SoftBackground,
    onSurfaceVariant = SlateTextLight,
    outline = SubtleBorderLight
)

@Composable
fun KavenridgeTheme(
    darkTheme: Boolean = true,
    content: @Composable () -> Unit
) {
    val colors = if (darkTheme) DarkColorScheme else LightColorScheme
    MaterialTheme(
        colorScheme = colors,
        typography = KavenridgeTypography,
        content = content
    )
}
