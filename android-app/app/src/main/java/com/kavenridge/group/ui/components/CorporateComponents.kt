package com.kavenridge.group.ui.components

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import com.kavenridge.group.ui.theme.DeepCorporateNavy
import com.kavenridge.group.ui.theme.MetallicSilver
import com.kavenridge.group.ui.theme.MidnightNavy
import com.kavenridge.group.ui.theme.PureWhite
import com.kavenridge.group.ui.theme.SteelGrey
import kotlinx.coroutines.delay

val CorporateSharpShape = RoundedCornerShape(3.dp)

@Composable
fun CorporateSectionHeader(
    eyebrow: String,
    title: String,
    subtitle: String? = null,
    modifier: Modifier = Modifier
) {
    val colors = MaterialTheme.colorScheme
    Column(
        modifier = modifier,
        verticalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        Text(
            text = eyebrow.uppercase(),
            style = MaterialTheme.typography.labelMedium,
            color = colors.onSurfaceVariant
        )
        Text(
            text = title,
            style = MaterialTheme.typography.headlineMedium,
            color = colors.onSurface
        )
        if (!subtitle.isNullOrBlank()) {
            Text(
                text = subtitle,
                style = MaterialTheme.typography.bodyMedium,
                color = colors.onBackground
            )
        }
    }
}

@Composable
fun CorporateCard(
    modifier: Modifier = Modifier,
    surfaceColor: Color = MaterialTheme.colorScheme.surface,
    content: @Composable () -> Unit
) {
    Surface(
        modifier = modifier.fillMaxWidth(),
        color = surfaceColor,
        shape = CorporateSharpShape,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
    ) {
        content()
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun FocusAreaTags(
    items: List<String>,
    modifier: Modifier = Modifier
) {
    val colors = MaterialTheme.colorScheme
    FlowRow(
        modifier = modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        items.forEach { label ->
            Surface(
                color = colors.background,
                shape = CorporateSharpShape,
                border = BorderStroke(1.dp, colors.outline)
            ) {
                Text(
                    text = label,
                    style = MaterialTheme.typography.labelSmall,
                    color = colors.onBackground,
                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp)
                )
            }
        }
    }
}

@Composable
fun CorporateSplashOverlay(
    visible: Boolean,
    onSplashFinished: () -> Unit
) {
    val emblemAlpha = remember { Animatable(0f) }
    val emblemScale = remember { Animatable(0.92f) }
    val lineFraction = remember { Animatable(0f) }

    LaunchedEffect(visible) {
        if (visible) {
            emblemAlpha.animateTo(1f, animationSpec = tween(420, easing = FastOutSlowInEasing))
            emblemScale.animateTo(1f, animationSpec = tween(420, easing = FastOutSlowInEasing))
            lineFraction.animateTo(1f, animationSpec = tween(450, easing = FastOutSlowInEasing))
            delay(480)
            onSplashFinished()
        }
    }

    AnimatedVisibility(
        visible = visible,
        exit = fadeOut(animationSpec = tween(320))
    ) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(
                    Brush.verticalGradient(
                        colors = listOf(MidnightNavy, DeepCorporateNavy, MidnightNavy)
                    )
                )
                .clickable(onClick = onSplashFinished)
                .padding(horizontal = 32.dp),
            contentAlignment = Alignment.Center
        ) {
            Column(
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.Center,
                modifier = Modifier
                    .alpha(emblemAlpha.value)
                    .graphicsLayer(
                        scaleX = emblemScale.value,
                        scaleY = emblemScale.value
                    )
            ) {
                KavenridgeEmblemMark(
                    emblemSize = 72.dp,
                    primaryColor = PureWhite,
                    mutedColor = SteelGrey
                )

                Spacer(modifier = Modifier.height(24.dp))

                Text(
                    text = KavenridgeCorporateData.COMPANY_NAME,
                    color = PureWhite,
                    fontSize = 16.sp,
                    fontWeight = FontWeight.SemiBold,
                    letterSpacing = 2.8.sp,
                    textAlign = TextAlign.Center
                )

                Spacer(modifier = Modifier.height(12.dp))

                HorizontalDivider(
                    modifier = Modifier.width((160f * lineFraction.value).dp),
                    thickness = 1.dp,
                    color = MetallicSilver.copy(alpha = 0.45f)
                )

                Spacer(modifier = Modifier.height(12.dp))

                Text(
                    text = KavenridgeCorporateData.TAGLINE.uppercase(),
                    color = MetallicSilver,
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Medium,
                    letterSpacing = 2.2.sp,
                    textAlign = TextAlign.Center
                )
            }
        }
    }
}
