package com.kavenridge.group.ui.navigation

import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.outlined.ArrowBack
import androidx.compose.material.icons.outlined.BookmarkBorder
import androidx.compose.material.icons.outlined.Email
import androidx.compose.material.icons.outlined.Home
import androidx.compose.material.icons.outlined.Info
import androidx.compose.material.icons.outlined.Menu
import androidx.compose.material.icons.outlined.Settings
import androidx.compose.material3.DrawerValue
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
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
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.unit.dp
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.kavenridge.group.data.model.InquiryFormUiState
import com.kavenridge.group.data.model.ThemePreference
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import com.kavenridge.group.ui.components.CorporateIcons
import com.kavenridge.group.ui.components.CorporateSharpShape
import com.kavenridge.group.ui.components.KavenridgeLogo
import com.kavenridge.group.ui.screens.AboutScreen
import com.kavenridge.group.ui.screens.ContactPartnershipsScreen
import com.kavenridge.group.ui.screens.CorporateFilmScreen
import com.kavenridge.group.ui.screens.CorporateProfileScreen
import com.kavenridge.group.ui.screens.DivisionDetailScreen
import com.kavenridge.group.ui.screens.DivisionsScreen
import com.kavenridge.group.ui.screens.FaqScreen
import com.kavenridge.group.ui.screens.HomeScreen
import com.kavenridge.group.ui.screens.LeadershipScreen
import com.kavenridge.group.ui.screens.LegalDocumentScreen
import com.kavenridge.group.ui.screens.LegalDocumentType
import com.kavenridge.group.ui.screens.MobileWorkspaceScreen
import com.kavenridge.group.ui.screens.PartnershipsOemScreen
import com.kavenridge.group.ui.screens.SettingsScreen
import com.kavenridge.group.ui.screens.SolutionsScreen
import com.kavenridge.group.ui.viewmodel.CorporateAppViewModel
import kotlinx.coroutines.launch

enum class KavenridgeRoute(
    val route: String,
    val label: String,
    val icon: ImageVector
) {
    HOME("home", "Home", Icons.Outlined.Home),
    DIVISIONS("divisions", "Divisions", CorporateIcons.Business),
    SOLUTIONS("solutions", "Solutions", CorporateIcons.Architecture),
    PARTNERSHIPS("partnerships", "Partnerships & OEM", CorporateIcons.Partnerships),
    CORPORATE_FILM("corporate_film", "Film", CorporateIcons.PlayCircleOutline),
    FAQ("faq", "FAQ", CorporateIcons.HelpOutline),
    CORPORATE_PROFILE("corporate_profile", "Profile", CorporateIcons.CorporateBadge),
    ABOUT("about", "About Us", Icons.Outlined.Info),
    LEADERSHIP("leadership", "Leadership", CorporateIcons.Groups),
    CONTACT("contact", "Contact", Icons.Outlined.Email),
    WORKSPACE("workspace", "My Workspace", Icons.Outlined.BookmarkBorder),
    PRIVACY_POLICY("privacy_policy", "Privacy Policy", CorporateIcons.PrivacyShield),
    TERMS_OF_USE("terms_of_use", "Terms of Use", CorporateIcons.LegalDocument),
    SETTINGS("settings", "Settings", Icons.Outlined.Settings)
}

private const val DIVISION_DETAIL_ROUTE = "division/{divisionId}"

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun KavenridgeAppShell(
    themePreference: ThemePreference,
    hapticsEnabled: Boolean,
    inquiryFormState: InquiryFormUiState,
    viewModel: CorporateAppViewModel,
    initialDeepLinkRoute: String? = null
) {
    val navController = rememberNavController()
    val drawerState = rememberDrawerState(DrawerValue.Closed)
    val scope = rememberCoroutineScope()
    val backStack by navController.currentBackStackEntryAsState()
    val currentRoute = backStack?.destination?.route ?: KavenridgeRoute.HOME.route
    val isDetailRoute = currentRoute.startsWith("division/")
    val colors = MaterialTheme.colorScheme

    fun navigateTopLevel(route: String) {
        navController.navigate(route) {
            popUpTo(KavenridgeRoute.HOME.route) { saveState = true }
            launchSingleTop = true
            restoreState = true
        }
        scope.launch { drawerState.close() }
    }

    LaunchedEffect(initialDeepLinkRoute) {
        val target = initialDeepLinkRoute ?: return@LaunchedEffect
        if (target.startsWith("division/")) {
            val divisionId = target.removePrefix("division/")
            val valid = KavenridgeCorporateData.divisions.any { it.id == divisionId }
            if (valid) {
                navController.navigate(target) { launchSingleTop = true }
            } else {
                navigateTopLevel(KavenridgeRoute.DIVISIONS.route)
            }
        } else if (KavenridgeRoute.entries.any { it.route == target } && target != KavenridgeRoute.HOME.route) {
            navigateTopLevel(target)
        }
    }

    val bottomItems = listOf(
        KavenridgeRoute.HOME,
        KavenridgeRoute.DIVISIONS,
        KavenridgeRoute.WORKSPACE,
        KavenridgeRoute.FAQ,
        KavenridgeRoute.CONTACT
    )

    val railItems = listOf(
        KavenridgeRoute.HOME,
        KavenridgeRoute.DIVISIONS,
        KavenridgeRoute.SOLUTIONS,
        KavenridgeRoute.FAQ,
        KavenridgeRoute.CORPORATE_FILM,
        KavenridgeRoute.CONTACT,
        KavenridgeRoute.WORKSPACE,
        KavenridgeRoute.SETTINGS
    )

    BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
        val useRail = maxWidth >= 600.dp

        ModalNavigationDrawer(
            drawerState = drawerState,
            gesturesEnabled = !isDetailRoute,
            drawerContent = {
                ModalDrawerSheet(
                    drawerContainerColor = colors.surface,
                    drawerContentColor = colors.onSurface
                ) {
                    Column(
                        modifier = Modifier
                            .fillMaxHeight()
                            .verticalScroll(rememberScrollState())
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
                                onClick = { navigateTopLevel(dest.route) },
                                icon = { Icon(dest.icon, contentDescription = null) },
                                modifier = Modifier.padding(horizontal = 12.dp)
                            )
                        }

                        Spacer(modifier = Modifier.height(16.dp))
                        HorizontalDivider(color = colors.outline)
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(horizontal = 20.dp, vertical = 16.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Text(
                                text = "APPEARANCE",
                                style = MaterialTheme.typography.labelSmall,
                                color = colors.onSurfaceVariant
                            )
                            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                ThemePreference.entries.forEach { pref ->
                                    FilterChip(
                                        selected = themePreference == pref,
                                        onClick = { viewModel.setThemePreference(pref) },
                                        label = {
                                            Text(
                                                text = when (pref) {
                                                    ThemePreference.SYSTEM -> "Auto"
                                                    ThemePreference.DARK -> "Dark"
                                                    ThemePreference.LIGHT -> "Light"
                                                },
                                                style = MaterialTheme.typography.labelSmall
                                            )
                                        },
                                        shape = CorporateSharpShape
                                    )
                                }
                            }
                        }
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
                            if (isDetailRoute) {
                                IconButton(onClick = { navController.popBackStack() }) {
                                    Icon(
                                        imageVector = Icons.AutoMirrored.Outlined.ArrowBack,
                                        contentDescription = "Navigate back"
                                    )
                                }
                            } else {
                                IconButton(onClick = { scope.launch { drawerState.open() } }) {
                                    Icon(
                                        imageVector = Icons.Outlined.Menu,
                                        contentDescription = "Open navigation menu"
                                    )
                                }
                            }
                        },
                        title = {
                            KavenridgeLogo(emblemSize = 26.dp)
                        },
                        actions = {
                            if (!isDetailRoute && currentRoute != KavenridgeRoute.SETTINGS.route) {
                                IconButton(onClick = { navigateTopLevel(KavenridgeRoute.SETTINGS.route) }) {
                                    Icon(
                                        imageVector = Icons.Outlined.Settings,
                                        contentDescription = "Open Settings"
                                    )
                                }
                            }
                        }
                    )
                },
                bottomBar = {
                    if (!useRail && !isDetailRoute) {
                        NavigationBar(
                            containerColor = colors.surface,
                            contentColor = colors.onSurface
                        ) {
                            bottomItems.forEach { item ->
                                NavigationBarItem(
                                    selected = currentRoute == item.route,
                                    onClick = { navigateTopLevel(item.route) },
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
                            railItems.forEach { item ->
                                NavigationRailItem(
                                    selected = currentRoute == item.route,
                                    onClick = { navigateTopLevel(item.route) },
                                    icon = { Icon(item.icon, contentDescription = item.label) },
                                    label = { Text(item.label, maxLines = 1) }
                                )
                            }
                        }
                    }

                    NavHost(
                        navController = navController,
                        startDestination = KavenridgeRoute.HOME.route,
                        enterTransition = { fadeIn(animationSpec = tween(220)) },
                        exitTransition = { fadeOut(animationSpec = tween(180)) },
                        popEnterTransition = { fadeIn(animationSpec = tween(220)) },
                        popExitTransition = { fadeOut(animationSpec = tween(180)) },
                        modifier = Modifier.weight(1f)
                    ) {
                        composable(KavenridgeRoute.HOME.route) {
                            HomeScreen(
                                onOpenDivisions = { navigateTopLevel(KavenridgeRoute.DIVISIONS.route) },
                                onOpenDivisionDetail = { division ->
                                    navController.navigate("division/${division.id}")
                                },
                                onOpenSolutions = { navigateTopLevel(KavenridgeRoute.SOLUTIONS.route) },
                                onOpenAbout = { navigateTopLevel(KavenridgeRoute.ABOUT.route) },
                                onOpenCorporateProfile = { navigateTopLevel(KavenridgeRoute.CORPORATE_PROFILE.route) },
                                onOpenLeadership = { navigateTopLevel(KavenridgeRoute.LEADERSHIP.route) },
                                onOpenPartnerships = { navigateTopLevel(KavenridgeRoute.PARTNERSHIPS.route) },
                                onOpenFaq = { navigateTopLevel(KavenridgeRoute.FAQ.route) },
                                onOpenCorporateFilm = { navigateTopLevel(KavenridgeRoute.CORPORATE_FILM.route) },
                                onOpenContact = { navigateTopLevel(KavenridgeRoute.CONTACT.route) }
                            )
                        }

                        composable(KavenridgeRoute.ABOUT.route) {
                            AboutScreen(
                                onOpenContact = { navigateTopLevel(KavenridgeRoute.CONTACT.route) }
                            )
                        }

                        composable(KavenridgeRoute.CORPORATE_PROFILE.route) {
                            CorporateProfileScreen(
                                onOpenDivisions = { navigateTopLevel(KavenridgeRoute.DIVISIONS.route) },
                                onOpenLeadership = { navigateTopLevel(KavenridgeRoute.LEADERSHIP.route) },
                                onOpenContact = { navigateTopLevel(KavenridgeRoute.CONTACT.route) }
                            )
                        }

                        composable(KavenridgeRoute.DIVISIONS.route) {
                            DivisionsScreen(
                                onOpenDivisionDetail = { division ->
                                    navController.navigate("division/${division.id}")
                                },
                                onEnquireDivision = { division ->
                                    viewModel.prepareDivisionInquiry(division)
                                    navigateTopLevel(KavenridgeRoute.CONTACT.route)
                                }
                            )
                        }

                        composable(
                            route = DIVISION_DETAIL_ROUTE,
                            arguments = listOf(navArgument("divisionId") { type = NavType.StringType })
                        ) { entry ->
                            val divisionId = entry.arguments?.getString("divisionId")
                            val division = KavenridgeCorporateData.divisions.firstOrNull { it.id == divisionId }
                                ?: KavenridgeCorporateData.divisions.first()
                            DivisionDetailScreen(
                                division = division,
                                onBack = { navController.popBackStack() },
                                onEnquireDivision = { selected ->
                                    viewModel.prepareDivisionInquiry(selected)
                                    navigateTopLevel(KavenridgeRoute.CONTACT.route)
                                }
                            )
                        }

                        composable(KavenridgeRoute.SOLUTIONS.route) {
                            SolutionsScreen(
                                onEnquireSolution = { domain ->
                                    viewModel.prepareCategoryInquiry(domain.inquiryCategory, domain.title)
                                    navigateTopLevel(KavenridgeRoute.CONTACT.route)
                                },
                                onOpenContact = { navigateTopLevel(KavenridgeRoute.CONTACT.route) }
                            )
                        }

                        composable(KavenridgeRoute.FAQ.route) {
                            FaqScreen(
                                onOpenContactSupport = { category, topic ->
                                    viewModel.prepareCategoryInquiry(category, topic)
                                    navigateTopLevel(KavenridgeRoute.CONTACT.route)
                                }
                            )
                        }

                        composable(KavenridgeRoute.LEADERSHIP.route) {
                            LeadershipScreen(
                                onOpenCorporateInquiry = { category, topic ->
                                    viewModel.prepareCategoryInquiry(category, topic)
                                    navigateTopLevel(KavenridgeRoute.CONTACT.route)
                                }
                            )
                        }

                        composable(KavenridgeRoute.CORPORATE_FILM.route) {
                            CorporateFilmScreen(
                                onOpenContact = { navigateTopLevel(KavenridgeRoute.CONTACT.route) }
                            )
                        }

                        composable(KavenridgeRoute.PARTNERSHIPS.route) {
                            PartnershipsOemScreen(
                                onOpenPartnershipInquiry = { category, topic ->
                                    viewModel.prepareCategoryInquiry(category, topic)
                                    navigateTopLevel(KavenridgeRoute.CONTACT.route)
                                }
                            )
                        }

                        composable(KavenridgeRoute.CONTACT.route) {
                            ContactPartnershipsScreen(
                                formState = inquiryFormState,
                                hapticsEnabled = hapticsEnabled,
                                onFullNameChange = viewModel::updateFullName,
                                onOrganizationChange = viewModel::updateOrganization,
                                onEmailChange = viewModel::updateEmail,
                                onCountryChange = viewModel::updateCountry,
                                onSubjectChange = viewModel::updateSubject,
                                onCategorySelect = viewModel::selectCategory,
                                onMessageChange = viewModel::updateMessage,
                                onSubmitInquiry = viewModel::submitInquiry,
                                onResetForm = viewModel::resetInquiryForm,
                                onOpenCorporateFilm = { navigateTopLevel(KavenridgeRoute.CORPORATE_FILM.route) },
                                onOpenPartnerships = { navigateTopLevel(KavenridgeRoute.PARTNERSHIPS.route) },
                                onOpenPrivacyPolicy = { navigateTopLevel(KavenridgeRoute.PRIVACY_POLICY.route) },
                                onOpenTermsOfUse = { navigateTopLevel(KavenridgeRoute.TERMS_OF_USE.route) }
                            )
                        }

                        composable(KavenridgeRoute.PRIVACY_POLICY.route) {
                            LegalDocumentScreen(
                                documentType = LegalDocumentType.PRIVACY_POLICY,
                                onOpenContact = { navigateTopLevel(KavenridgeRoute.CONTACT.route) }
                            )
                        }

                        composable(KavenridgeRoute.TERMS_OF_USE.route) {
                            LegalDocumentScreen(
                                documentType = LegalDocumentType.TERMS_OF_USE,
                                onOpenContact = { navigateTopLevel(KavenridgeRoute.CONTACT.route) }
                            )
                        }

                        composable(KavenridgeRoute.WORKSPACE.route) {
                            MobileWorkspaceScreen(
                                onOpenContact = { navigateTopLevel(KavenridgeRoute.CONTACT.route) }
                            )
                        }

                        composable(KavenridgeRoute.SETTINGS.route) {
                            SettingsScreen(
                                themePreference = themePreference,
                                hapticsEnabled = hapticsEnabled,
                                onSelectTheme = viewModel::setThemePreference,
                                onToggleHaptics = viewModel::setHapticsEnabled,
                                onOpenFaq = { navigateTopLevel(KavenridgeRoute.FAQ.route) },
                                onOpenPrivacyPolicy = { navigateTopLevel(KavenridgeRoute.PRIVACY_POLICY.route) },
                                onOpenTermsOfUse = { navigateTopLevel(KavenridgeRoute.TERMS_OF_USE.route) },
                                onOpenContact = { navigateTopLevel(KavenridgeRoute.CONTACT.route) }
                            )
                        }
                    }
                }
            }
        }
    }
}
