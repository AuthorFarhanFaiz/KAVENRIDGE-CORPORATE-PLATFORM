package com.kavenridge.group

import android.content.Intent
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.kavenridge.group.data.preferences.ThemePreferencesRepository
import com.kavenridge.group.ui.components.CorporateSplashOverlay
import com.kavenridge.group.ui.navigation.KavenridgeAppShell
import com.kavenridge.group.ui.theme.KavenridgeTheme
import com.kavenridge.group.ui.viewmodel.CorporateAppViewModel
import com.kavenridge.group.util.SecurityValidator

class MainActivity : ComponentActivity() {

    private val preferencesRepository by lazy {
        ThemePreferencesRepository(applicationContext)
    }

    private val corporateViewModel: CorporateAppViewModel by viewModels {
        CorporateAppViewModel.Factory(preferencesRepository)
    }

    private var deepLinkRouteState by mutableStateOf<String?>(null)

    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        enableEdgeToEdge()
        super.onCreate(savedInstanceState)

        deepLinkRouteState = SecurityValidator.resolveDeepLinkRoute(intent?.dataString)

        setContent {
            val themePreference by corporateViewModel.themePreference.collectAsStateWithLifecycle()
            val hapticsEnabled by corporateViewModel.hapticsEnabled.collectAsStateWithLifecycle()
            val inquiryFormState by corporateViewModel.inquiryForm.collectAsStateWithLifecycle()
            var showBrandIntro by rememberSaveable { mutableStateOf(deepLinkRouteState == null) }

            KavenridgeTheme(themePreference = themePreference) {
                Box(modifier = Modifier.fillMaxSize()) {
                    KavenridgeAppShell(
                        themePreference = themePreference,
                        hapticsEnabled = hapticsEnabled,
                        inquiryFormState = inquiryFormState,
                        viewModel = corporateViewModel,
                        initialDeepLinkRoute = deepLinkRouteState
                    )

                    CorporateSplashOverlay(
                        visible = showBrandIntro,
                        onSplashFinished = { showBrandIntro = false }
                    )
                }
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        deepLinkRouteState = SecurityValidator.resolveDeepLinkRoute(intent.dataString)
    }
}
