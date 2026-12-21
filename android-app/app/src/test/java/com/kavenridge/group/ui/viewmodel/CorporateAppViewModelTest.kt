package com.kavenridge.group.ui.viewmodel

import com.kavenridge.group.data.model.InquiryCategory
import com.kavenridge.group.data.model.InquirySubmissionState
import com.kavenridge.group.data.model.ThemePreference
import com.kavenridge.group.data.network.ContactSubmissionPayload
import com.kavenridge.group.data.network.ContactSubmissionReceipt
import com.kavenridge.group.data.network.ContactTimeoutException
import com.kavenridge.group.data.network.CorporateContactGateway
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.test.UnconfinedTestDispatcher
import kotlinx.coroutines.test.resetMain
import kotlinx.coroutines.test.runTest
import kotlinx.coroutines.test.setMain
import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Before
import org.junit.Test

@OptIn(ExperimentalCoroutinesApi::class)
class CorporateAppViewModelTest {

    private val testDispatcher = UnconfinedTestDispatcher()

    @Before
    fun setUp() {
        Dispatchers.setMain(testDispatcher)
    }

    @After
    fun tearDown() {
        Dispatchers.resetMain()
    }

    @Test
    fun `submitInquiry blocks invalid form and sets field errors`() = runTest {
        var gatewayCalled = false
        val vm = CorporateAppViewModel(
            contactGateway = object : CorporateContactGateway {
                override suspend fun submitInquiry(payload: ContactSubmissionPayload): Result<ContactSubmissionReceipt> {
                    gatewayCalled = true
                    return Result.success(ContactSubmissionReceipt("KR-123", "2026-12-20T00:00:00Z"))
                }
            }
        )

        vm.submitInquiry()
        assertTrue(vm.inquiryForm.value.fieldErrors.isNotEmpty())
        assertFalse(gatewayCalled)
        assertEquals(InquirySubmissionState.Idle, vm.inquiryForm.value.submissionState)
    }

    @Test
    fun `submitInquiry emits ServerAcknowledged and prevents identical duplicate submissions`() = runTest {
        var calls = 0
        val vm = CorporateAppViewModel(
            contactGateway = object : CorporateContactGateway {
                override suspend fun submitInquiry(payload: ContactSubmissionPayload): Result<ContactSubmissionReceipt> {
                    calls += 1
                    return Result.success(ContactSubmissionReceipt("KR-CONFIRMED-900", "2026-12-20T00:00:00Z"))
                }
            }
        )

        vm.updateFullName("Elena Vance")
        vm.updateOrganization("GridTech Partners")
        vm.updateEmail("elena@gridtech.example.com")
        vm.updateCountry("Germany")
        vm.selectCategory(InquiryCategory.ENERGY_RENEWABLE)
        vm.updateSubject("Solar Balance-of-Plant Discussion")
        vm.updateMessage("Interested in discussing solar photovoltaic balance-of-plant engineering.")
        vm.submitInquiry()

        val state = vm.inquiryForm.value.submissionState
        assertTrue(state is InquirySubmissionState.ServerAcknowledged)
        assertEquals("KR-CONFIRMED-900", (state as InquirySubmissionState.ServerAcknowledged).referenceId)
        assertEquals(1, calls)

        // Attempt identical duplicate click
        vm.submitInquiry()
        assertEquals(1, calls)
        assertTrue(vm.inquiryForm.value.duplicateBlockedNotice)
    }

    @Test
    fun `submitInquiry emits honest BackendUnavailableError with timeout flag`() = runTest {
        val vm = CorporateAppViewModel(
            contactGateway = object : CorporateContactGateway {
                override suspend fun submitInquiry(payload: ContactSubmissionPayload): Result<ContactSubmissionReceipt> {
                    return Result.failure(ContactTimeoutException("Request timed out"))
                }
            }
        )

        vm.updateFullName("Marcus Chen")
        vm.updateOrganization("Industrial Systems Corp")
        vm.updateEmail("mchen@industrial.example.com")
        vm.updateCountry("Singapore")
        vm.updateSubject("Automation Panel Inquiry")
        vm.updateMessage("Exploring industrial automation panel integration partnerships.")
        vm.submitInquiry()

        val state = vm.inquiryForm.value.submissionState
        assertTrue(state is InquirySubmissionState.BackendUnavailableError)
        val err = state as InquirySubmissionState.BackendUnavailableError
        assertTrue(err.isTimeout)
        assertTrue(err.canHandoffToEmail)
    }

    @Test
    fun `prepareDivisionInquiry configures matching category subject and prompt`() {
        val vm = CorporateAppViewModel()
        val solarDivision = KavenridgeCorporateData.divisions[1]

        vm.prepareDivisionInquiry(solarDivision)
        assertEquals(InquiryCategory.ENERGY_RENEWABLE, vm.inquiryForm.value.category)
        assertEquals(solarDivision.title, vm.inquiryForm.value.subject)
        assertTrue(vm.inquiryForm.value.message.contains("Renewable Energy & Solar Solutions"))
    }

    @Test
    fun `themePreference and haptics updates propagate when repository is absent`() {
        val vm = CorporateAppViewModel()
        assertEquals(ThemePreference.SYSTEM, vm.themePreference.value)
        assertTrue(vm.hapticsEnabled.value)

        vm.setThemePreference(ThemePreference.DARK)
        vm.setHapticsEnabled(false)
        assertEquals(ThemePreference.DARK, vm.themePreference.value)
        assertFalse(vm.hapticsEnabled.value)
    }
}
