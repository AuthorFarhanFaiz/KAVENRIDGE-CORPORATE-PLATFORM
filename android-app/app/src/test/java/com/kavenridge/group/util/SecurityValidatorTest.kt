package com.kavenridge.group.util

import com.kavenridge.group.data.model.InquiryCategory
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class SecurityValidatorTest {

    @Test
    fun `isSafeExternalHttpsUrl accepts verified official links`() {
        assertTrue(SecurityValidator.isSafeExternalHttpsUrl("https://kavenridge.site"))
        assertTrue(SecurityValidator.isSafeExternalHttpsUrl("https://x.com/KavenridgeGroup"))
        assertTrue(
            SecurityValidator.isSafeExternalHttpsUrl(
                "https://youtube.com/shorts/2jBQbgywVec?si=oqTe00wtlXejLewL"
            )
        )
        assertTrue(
            SecurityValidator.isSafeExternalHttpsUrl(
                "https://x.com/KavenridgeGroup/status/2134234008619737555?a=7BEDQL3SqtlNxhPfpQg&s=19"
            )
        )
    }

    @Test
    fun `isSafeExternalHttpsUrl blocks insecure schemes and malformed inputs`() {
        assertFalse(SecurityValidator.isSafeExternalHttpsUrl("http://kavenridge.site"))
        assertFalse(SecurityValidator.isSafeExternalHttpsUrl("javascript:alert(1)"))
        assertFalse(SecurityValidator.isSafeExternalHttpsUrl("data:text/html,<script>"))
        assertFalse(SecurityValidator.isSafeExternalHttpsUrl("https://user:pass@kavenridge.site"))
        assertFalse(SecurityValidator.isSafeExternalHttpsUrl("https://kavenridge.site\nmalicious"))
        assertFalse(SecurityValidator.isSafeExternalHttpsUrl(""))
    }

    @Test
    fun `isValidBusinessEmail validates proper syntax`() {
        assertTrue(SecurityValidator.isValidBusinessEmail("kavenridge.group@gmail.com"))
        assertTrue(SecurityValidator.isValidBusinessEmail("partner@engineering-firm.co.uk"))
        assertFalse(SecurityValidator.isValidBusinessEmail("not-an-email"))
        assertFalse(SecurityValidator.isValidBusinessEmail("test@localhost"))
        assertFalse(SecurityValidator.isValidBusinessEmail(""))
    }

    @Test
    fun `validateInquiryForm flags invalid fields and sanitizes valid submissions`() {
        val invalid = SecurityValidator.validateInquiryForm(
            fullName = "A",
            organization = "",
            email = "bad",
            category = InquiryCategory.GENERAL_BUSINESS,
            message = "Too short"
        )
        assertFalse(invalid.isValid)
        assertEquals(4, invalid.fieldErrors.size)

        val valid = SecurityValidator.validateInquiryForm(
            fullName = "  Farhan Faiz\u0000 ",
            organization = "Partner Industrial Ltd ",
            email = " partner@industrial.com ",
            category = InquiryCategory.ENGINEERING_COLLABORATION,
            message = "We would like to explore an electrical engineering collaboration."
        )
        assertTrue(valid.isValid)
        assertEquals("Farhan Faiz", valid.sanitizedFullName)
        assertEquals("partner@industrial.com", valid.sanitizedEmail)
    }
}
