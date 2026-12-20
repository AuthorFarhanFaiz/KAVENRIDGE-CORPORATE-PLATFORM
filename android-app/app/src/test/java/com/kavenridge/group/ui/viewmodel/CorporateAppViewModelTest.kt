package com.kavenridge.group.ui.viewmodel

import com.kavenridge.group.data.model.InquiryCategory
import com.kavenridge.group.data.model.InquirySubmissionState
import com.kavenridge.group.data.network.ContactSubmissionPayload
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
                override suspend fun submitInquiry(payload: ContactSubmissionPayload): Result<String> {
                    gatewayCalled = true
                    return Result.success("KR-123")
                }
            }
        )

        vm.submitInquiry()
        assertTrue(vm.inquiryForm.value.fieldErrors.isNotEmpty())
        assertTrue(!gatewayCalled)
        assertEquals(InquirySubmissionState.Idle, vm.inquiryForm.value.submissionState)
    }

    @Test
    fun `submitInquiry emits SubmittedSuccess only when gateway returns confirmed reference`() = runTest {
        val vm = CorporateAppViewModel(
            contactGateway = object : CorporateContactGateway {
                override suspend fun submitInquiry(payload: ContactSubmissionPayload): Result<String> {
                    return Result.success("KR-CONFIRMED-900")
                }
            }
        )

        vm.updateFullName("Elena Vance")
        vm.updateOrganization("GridTech Partners")
        vm.updateEmail("elena@gridtech.example.com")
        vm.selectCategory(InquiryCategory.ENERGY_RENEWABLE)
        vm.updateMessage("Interested in discussing solar photovoltaic balance-of-plant engineering.")
        vm.submitInquiry()

        val state = vm.inquiryForm.value.submissionState
        assertTrue(state is InquirySubmissionState.SubmittedSuccess)
        assertEquals("KR-CONFIRMED-900", (state as InquirySubmissionState.SubmittedSuccess).referenceId)
    }

    @Test
    fun `submitInquiry emits honest BackendUnavailableError instead of fake success on failure`() = runTest {
        val vm = CorporateAppViewModel(
            contactGateway = object : CorporateContactGateway {
                override suspend fun submitInquiry(payload: ContactSubmissionPayload): Result<String> {
                    return Result.failure(IllegalStateException("Network unavailable"))
                }
            }
        )

        vm.updateFullName("Marcus Chen")
        vm.updateOrganization("Industrial Systems Corp")
        vm.updateEmail("mchen@industrial.example.com")
        vm.updateMessage("Exploring industrial automation panel integration partnerships.")
        vm.submitInquiry()

        val state = vm.inquiryForm.value.submissionState
        assertTrue(state is InquirySubmissionState.BackendUnavailableError)
        assertTrue((state as InquirySubmissionState.BackendUnavailableError).canHandoffToEmail)
    }

    @Test
    fun `prepareDivisionInquiry configures matching category and topic prompt`() {
        val vm = CorporateAppViewModel()
        val solarDivision = KavenridgeCorporateData.divisions[1]

        vm.prepareDivisionInquiry(solarDivision)
        assertEquals(InquiryCategory.ENERGY_RENEWABLE, vm.inquiryForm.value.category)
        assertTrue(vm.inquiryForm.value.message.contains("Renewable Energy & Solar Solutions"))
    }
}
