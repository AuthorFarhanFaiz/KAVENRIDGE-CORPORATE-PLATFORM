package com.kavenridge.group

import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onAllNodesWithText
import androidx.compose.ui.test.onFirst
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performTextInput
import com.kavenridge.group.data.network.ContactSubmissionPayload
import com.kavenridge.group.data.network.ContactSubmissionReceipt
import com.kavenridge.group.data.network.CorporateContactGateway
import com.kavenridge.group.ui.navigation.KavenridgeAppShell
import com.kavenridge.group.ui.theme.KavenridgeTheme
import com.kavenridge.group.ui.viewmodel.CorporateAppViewModel
import org.junit.Rule
import org.junit.Test

class KavenridgeAppUiTest {

    @get:Rule
    val composeRule = createComposeRule()

    private fun launchTestShell(): CorporateAppViewModel {
        val vm = CorporateAppViewModel(
            contactGateway = object : CorporateContactGateway {
                override suspend fun submitInquiry(payload: ContactSubmissionPayload): Result<ContactSubmissionReceipt> {
                    return Result.failure(IllegalStateException("Offline test mode"))
                }
            }
        )
        composeRule.setContent {
            val theme by vm.themePreference.collectAsState()
            val haptics by vm.hapticsEnabled.collectAsState()
            val formState by vm.inquiryForm.collectAsState()
            KavenridgeTheme(themePreference = theme) {
                KavenridgeAppShell(
                    themePreference = theme,
                    hapticsEnabled = haptics,
                    inquiryFormState = formState,
                    viewModel = vm
                )
            }
        }
        return vm
    }

    @Test
    fun homeAndNavigationAcrossCoreScreensAndFaqWorks() {
        launchTestShell()

        composeRule.onNodeWithText("Engineering Strength. Global Progress.").assertIsDisplayed()

        // Navigate to Divisions via bottom bar / rail
        composeRule.onAllNodesWithText("Divisions").onFirst().performClick()
        composeRule.onNodeWithText("Electrical Engineering & Power Systems").assertIsDisplayed()

        // Navigate to FAQ and verify search works
        composeRule.onAllNodesWithText("FAQ").onFirst().performClick()
        composeRule.onNodeWithText("Frequently Asked Questions").assertIsDisplayed()
        composeRule.onNodeWithText("Search questions, divisions, or keywords").performTextInput("Farhan Faiz")
        composeRule.onNodeWithText("Who is the Founder and CEO of KAVENRIDGE GROUP OF INDUSTRIES?").assertIsDisplayed()

        // Navigate to Official Corporate Film
        composeRule.onAllNodesWithText("Film").onFirst().performClick()
        composeRule.onNodeWithText("Official Corporate Introduction Film").assertIsDisplayed()
        composeRule.onNodeWithText("Watch on YouTube").assertIsDisplayed()
        composeRule.onNodeWithText("View on X").assertIsDisplayed()

        // Navigate via Drawer to Leadership and confirm verified Founder & CEO Farhan Faiz
        composeRule.onNodeWithContentDescription("Open navigation menu").performClick()
        composeRule.onNodeWithText("Leadership").performClick()
        composeRule.onNodeWithText("Farhan Faiz").assertIsDisplayed()

        // Navigate via Drawer to Partnerships & OEM
        composeRule.onNodeWithContentDescription("Open navigation menu").performClick()
        composeRule.onNodeWithText("Partnerships & OEM").performClick()
        composeRule.onNodeWithText("Strategic Alliances & Supplier Alignment").assertIsDisplayed()

        // Navigate via Drawer to Privacy Policy
        composeRule.onNodeWithContentDescription("Open navigation menu").performClick()
        composeRule.onNodeWithText("Privacy Policy").performClick()
        composeRule.onNodeWithText("Data Minimization & Zero Tracking").assertIsDisplayed()

        // Navigate to Contact & verify validation prevents empty submission
        composeRule.onAllNodesWithText("Contact").onFirst().performClick()
        composeRule.onNodeWithText("Submit Inquiry").performClick()
        composeRule.onNodeWithText("Please enter your full name (at least 2 characters).").assertIsDisplayed()
    }
}
