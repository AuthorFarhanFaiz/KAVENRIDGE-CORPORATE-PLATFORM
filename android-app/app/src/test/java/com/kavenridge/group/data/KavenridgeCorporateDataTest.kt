package com.kavenridge.group.data

import com.kavenridge.group.data.model.InquiryCategory
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class KavenridgeCorporateDataTest {

    @Test
    fun `verified corporate constants match official brand specifications`() {
        assertEquals("KAVENRIDGE GROUP OF INDUSTRIES", KavenridgeCorporateData.COMPANY_NAME)
        assertEquals("Engineering Strength. Global Progress.", KavenridgeCorporateData.TAGLINE)
        assertEquals("Farhan Faiz", KavenridgeCorporateData.FOUNDER_NAME)
        assertEquals("kavenridge.group@gmail.com", KavenridgeCorporateData.CONTACT_EMAIL)
        assertEquals("https://x.com/KavenridgeGroup", KavenridgeCorporateData.X_PROFILE_URL)
        assertEquals("https://youtube.com/@kavenridge_group", KavenridgeCorporateData.YOUTUBE_CHANNEL_URL)
        assertEquals(
            "https://youtube.com/shorts/2jBQbgywVec?si=oqTe00wtlXejLewL",
            KavenridgeCorporateData.YOUTUBE_SHORT_URL
        )
        assertEquals(
            "https://x.com/KavenridgeGroup/status/2134234008619737555?a=7BEDQL3SqtlNxhPfpQg&s=19",
            KavenridgeCorporateData.X_VIDEO_POST_URL
        )
        assertEquals(
            "https://kavenridge-corporate-platform.farhanfaiz-author.workers.dev",
            KavenridgeCorporateData.WEBSITE_URL
        )
        assertFalse(KavenridgeCorporateData.WEBSITE_URL.contains("kavenridge.site"))
    }

    @Test
    fun `exactly five strategic divisions are defined with planned services`() {
        assertEquals(5, KavenridgeCorporateData.divisions.size)
        val titles = KavenridgeCorporateData.divisions.map { it.title }
        assertTrue(titles.contains("Electrical Engineering & Power Systems"))
        assertTrue(titles.contains("Renewable Energy & Solar Solutions"))
        assertTrue(titles.contains("Industrial Automation & Control Systems"))
        assertTrue(titles.contains("Industrial Infrastructure & Engineering"))
        assertTrue(titles.contains("Energy Management & Technical Services"))
        KavenridgeCorporateData.divisions.forEach { div ->
            assertTrue("Division ${div.id} must define plannedServices", div.plannedServices.isNotEmpty())
            assertTrue("Division ${div.id} must define plannedActivities", div.plannedActivities.isNotEmpty())
        }
    }

    @Test
    fun `all seven business inquiry categories map cleanly to Worker ENQUIRY_TYPES`() {
        assertEquals(7, InquiryCategory.entries.size)
        val allowedWorkerTypes = setOf(
            "General Business Enquiry",
            "Strategic Partnership",
            "Investment Discussion",
            "Engineering Collaboration",
            "Supplier / OEM Enquiry",
            "Project Discussion",
            "Other"
        )
        InquiryCategory.entries.forEach { category ->
            assertTrue(
                "Invalid workerEnquiryType: ${category.workerEnquiryType}",
                allowedWorkerTypes.contains(category.workerEnquiryType)
            )
        }
    }

    @Test
    fun `partnership tracks and OEM categories are populated completely`() {
        assertEquals(6, KavenridgeCorporateData.partnershipTracks.size)
        assertEquals(3, KavenridgeCorporateData.oemCategories.size)
        KavenridgeCorporateData.partnershipTracks.forEach { track ->
            assertTrue(track.title.isNotBlank())
            assertTrue(track.collaborationScope.isNotEmpty())
        }
        KavenridgeCorporateData.oemCategories.forEach { oem ->
            assertTrue(oem.category.isNotBlank())
            assertTrue(oem.qualificationExpectations.isNotEmpty())
        }
    }
}
