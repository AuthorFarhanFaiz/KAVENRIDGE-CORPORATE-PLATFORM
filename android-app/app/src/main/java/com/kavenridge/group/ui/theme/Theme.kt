package com.kavenridge.group.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import com.kavenridge.group.data.model.ThemePreference

private val DarkColorScheme = darkColorScheme(
    primary = MetallicSilver,
    onPrimary = MidnightNavy,
    primaryContainer = DeepCorporateNavy,
    onPrimaryContainer = PureWhite,
    secondary = SteelGrey,
    onSecondary = MidnightNavy,
    background = MidnightNavy,
    onBackground = PureWhite,
    surface = DeepCorporateNavy,
    onSurface = PureWhite,
    surfaceVariant = SteelNavySurface,
    onSurfaceVariant = MetallicSilver,
    outline = SubtleBorderDark
)

private val LightColorScheme = lightColorScheme(
    primary = MidnightNavy,
    onPrimary = PureWhite,
    primaryContainer = SoftAlabaster,
    onPrimaryContainer = MidnightNavy,
    secondary = Graphite,
    onSecondary = PureWhite,
    background = SoftAlabaster,
    onBackground = SlateInk,
    surface = PureWhite,
    onSurface = MidnightNavy,
    surfaceVariant = SoftAlabaster,
    onSurfaceVariant = Graphite,
    outline = SubtleBorderLight
)

@Composable
fun KavenridgeTheme(
    themePreference: ThemePreference = ThemePreference.SYSTEM,
    content: @Composable () -> Unit
) {
    val useDark = when (themePreference) {
        ThemePreference.SYSTEM -> isSystemInDarkTheme()
        ThemePreference.DARK -> true
        ThemePreference.LIGHT -> false
    }

    MaterialTheme(
        colorScheme = if (useDark) DarkColorScheme else LightColorScheme,
        typography = KavenridgeTypography,
        content = content
    )
}
