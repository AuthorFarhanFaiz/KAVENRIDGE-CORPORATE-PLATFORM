package com.kavenridge.group.data

import com.kavenridge.group.data.model.InquiryCategory
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import org.junit.Assert.assertEquals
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
    }

    @Test
    fun `exactly five strategic divisions are defined`() {
        assertEquals(5, KavenridgeCorporateData.divisions.size)
        val titles = KavenridgeCorporateData.divisions.map { it.title }
        assertTrue(titles.contains("Electrical Engineering & Power Systems"))
        assertTrue(titles.contains("Renewable Energy & Solar Solutions"))
        assertTrue(titles.contains("Industrial Automation & Control Systems"))
        assertTrue(titles.contains("Industrial Infrastructure & Engineering"))
        assertTrue(titles.contains("Energy Management & Technical Services"))
    }

    @Test
    fun `all six business inquiry categories are present`() {
        assertEquals(6, InquiryCategory.entries.size)
    }
}
