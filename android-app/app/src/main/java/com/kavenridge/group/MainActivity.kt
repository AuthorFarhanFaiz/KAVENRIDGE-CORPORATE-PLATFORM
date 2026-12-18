package com.kavenridge.group

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Architecture
import androidx.compose.material.icons.outlined.Article
import androidx.compose.material.icons.outlined.Business
import androidx.compose.material.icons.outlined.DarkMode
import androidx.compose.material.icons.outlined.Engineering
import androidx.compose.material.icons.outlined.Groups
import androidx.compose.material.icons.outlined.Home
import androidx.compose.material.icons.outlined.Info
import androidx.compose.material.icons.outlined.LightMode
import androidx.compose.material.icons.outlined.MailOutline
import androidx.compose.material.icons.outlined.Menu
import androidx.compose.material3.DrawerValue
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalDrawerSheet
import androidx.compose.material3.ModalNavigationDrawer
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationDrawerItem
import androidx.compose.material3.NavigationRail
import androidx.compose.material3.NavigationRailItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.material3.rememberDrawerState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.unit.dp
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.kavenridge.group.ui.components.KavenridgeLogo
import com.kavenridge.group.ui.screens.AboutScreen
import com.kavenridge.group.ui.screens.ApproachScreen
import com.kavenridge.group.ui.screens.ContactScreen
import com.kavenridge.group.ui.screens.HomeScreen
import com.kavenridge.group.ui.screens.InsightsScreen
import com.kavenridge.group.ui.screens.LeadershipScreen
import com.kavenridge.group.ui.screens.SectorsScreen
import com.kavenridge.group.ui.screens.SolutionsScreen
import com.kavenridge.group.ui.theme.KavenridgeTheme
import kotlinx.coroutines.launch

enum class KavenridgeRoute(
    val route: String,
    val label: String,
    val icon: ImageVector
) {
    HOME("home", "Home", Icons.Outlined.Home),
    ABOUT("about", "About Us", Icons.Outlined.Info),
    SECTORS("sectors", "Sectors", Icons.Outlined.Business),
    SOLUTIONS("solutions", "Solutions", Icons.Outlined.Architecture),
    APPROACH("approach", "Approach", Icons.Outlined.Engineering),
    LEADERSHIP("leadership", "Leadership", Icons.Outlined.Groups),
    INSIGHTS("insights", "Insights", Icons.Outlined.Article),
    CONTACT("contact", "Contact", Icons.Outlined.MailOutline)
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            var isDarkTheme by rememberSaveable { mutableStateOf(true) }
            KavenridgeTheme(darkTheme = isDarkTheme) {
                KavenridgeAppShell(
                    isDarkTheme = isDarkTheme,
                    onToggleTheme = { isDarkTheme = !isDarkTheme }
                )
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun KavenridgeAppShell(
    isDarkTheme: Boolean,
    onToggleTheme: () -> Unit
) {
    val navController = rememberNavController()
    val drawerState = rememberDrawerState(DrawerValue.Closed)
    val scope = rememberCoroutineScope()
    val backStack by navController.currentBackStackEntryAsState()
    val currentRoute = backStack?.destination?.route ?: KavenridgeRoute.HOME.route
    val colors = MaterialTheme.colorScheme

    fun navigateTo(route: String) {
        navController.navigate(route) {
            popUpTo(KavenridgeRoute.HOME.route) { saveState = true }
            launchSingleTop = true
            restoreState = true
        }
        scope.launch { drawerState.close() }
    }

    val bottomItems = listOf(
        KavenridgeRoute.HOME,
        KavenridgeRoute.SECTORS,
        KavenridgeRoute.SOLUTIONS,
        KavenridgeRoute.INSIGHTS,
        KavenridgeRoute.CONTACT
    )

    BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
        val useRail = maxWidth >= 600.dp

        ModalNavigationDrawer(
            drawerState = drawerState,
            drawerContent = {
                ModalDrawerSheet(
                    drawerContainerColor = colors.surface,
                    drawerContentColor = colors.onSurface
                ) {
                    Spacer(modifier = Modifier.height(20.dp))
                    KavenridgeLogo(
                        modifier = Modifier.padding(horizontal = 20.dp),
                        emblemSize = 30.dp,
                        showSubtitle = true
                    )
                    Spacer(modifier = Modifier.height(16.dp))
                    HorizontalDivider(color = colors.outline)
                    Spacer(modifier = Modifier.height(8.dp))
                    KavenridgeRoute.entries.forEach { dest ->
                        NavigationDrawerItem(
                            label = { Text(dest.label) },
                            selected = currentRoute == dest.route,
                            onClick = { navigateTo(dest.route) },
                            icon = { Icon(dest.icon, contentDescription = null) },
                            modifier = Modifier.padding(horizontal = 12.dp)
                        )
                    }
                }
            }
        ) {
            Scaffold(
                modifier = Modifier.fillMaxSize(),
                containerColor = colors.background,
                topBar = {
                    TopAppBar(
                        colors = TopAppBarDefaults.topAppBarColors(
                            containerColor = colors.background,
                            titleContentColor = colors.onSurface
                        ),
                        navigationIcon = {
                            IconButton(onClick = { scope.launch { drawerState.open() } }) {
                                Icon(
                                    imageVector = Icons.Outlined.Menu,
                                    contentDescription = "Open navigation menu"
                                )
                            }
                        },
                        title = {
                            KavenridgeLogo(emblemSize = 26.dp)
                        },
                        actions = {
                            IconButton(onClick = onToggleTheme) {
                                Icon(
                                    imageVector = if (isDarkTheme) Icons.Outlined.LightMode else Icons.Outlined.DarkMode,
                                    contentDescription = if (isDarkTheme) "Switch to light mode" else "Switch to dark mode"
                                )
                            }
                        }
                    )
                },
                bottomBar = {
                    if (!useRail) {
                        NavigationBar(
                            containerColor = colors.surface,
                            contentColor = colors.onSurface
                        ) {
                            bottomItems.forEach { item ->
                                NavigationBarItem(
                                    selected = currentRoute == item.route,
                                    onClick = { navigateTo(item.route) },
                                    icon = { Icon(item.icon, contentDescription = item.label) },
                                    label = { Text(item.label, maxLines = 1) }
                                )
                            }
                        }
                    }
                }
            ) { innerPadding ->
                Row(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(innerPadding)
                ) {
                    if (useRail) {
                        NavigationRail(
                            modifier = Modifier.fillMaxHeight(),
                            containerColor = colors.surface,
                            contentColor = colors.onSurface
                        ) {
                            KavenridgeRoute.entries.forEach { item ->
                                NavigationRailItem(
                                    selected = currentRoute == item.route,
                                    onClick = { navigateTo(item.route) },
                                    icon = { Icon(item.icon, contentDescription = item.label) },
                                    label = { Text(item.label, maxLines = 1) }
                                )
                            }
                        }
                    }

                    NavHost(
                        navController = navController,
                        startDestination = KavenridgeRoute.HOME.route,
                        modifier = Modifier.weight(1f)
                    ) {
                        composable(KavenridgeRoute.HOME.route) {
                            HomeScreen(
                                onNavigateSectors = { navigateTo(KavenridgeRoute.SECTORS.route) },
                                onNavigateContact = { navigateTo(KavenridgeRoute.CONTACT.route) },
                                onNavigateAbout = { navigateTo(KavenridgeRoute.ABOUT.route) },
                                onNavigateApproach = { navigateTo(KavenridgeRoute.APPROACH.route) }
                            )
                        }
                        composable(KavenridgeRoute.ABOUT.route) {
                            AboutScreen(onNavigateContact = { navigateTo(KavenridgeRoute.CONTACT.route) })
                        }
                        composable(KavenridgeRoute.SECTORS.route) {
                            SectorsScreen(onNavigateContact = { navigateTo(KavenridgeRoute.CONTACT.route) })
                        }
                        composable(KavenridgeRoute.SOLUTIONS.route) {
                            SolutionsScreen(onNavigateContact = { navigateTo(KavenridgeRoute.CONTACT.route) })
                        }
                        composable(KavenridgeRoute.APPROACH.route) {
                            ApproachScreen(onNavigateContact = { navigateTo(KavenridgeRoute.CONTACT.route) })
                        }
                        composable(KavenridgeRoute.LEADERSHIP.route) {
                            LeadershipScreen(onNavigateContact = { navigateTo(KavenridgeRoute.CONTACT.route) })
                        }
                        composable(KavenridgeRoute.INSIGHTS.route) {
                            InsightsScreen()
                        }
                        composable(KavenridgeRoute.CONTACT.route) {
                            ContactScreen()
                        }
                    }
                }
            }
        }
    }
}
