package com.kavenridge.group.util

import com.kavenridge.group.data.model.InquiryCategory
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class SecurityValidatorTest {

    @Test
    fun `isSafeExternalHttpsUrl accepts verified official links`() {
        assertTrue(SecurityValidator.isSafeExternalHttpsUrl("https://kavenridge-corporate-platform.farhanfaiz-author.workers.dev"))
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
        assertFalse(SecurityValidator.isSafeExternalHttpsUrl("file:///etc/passwd"))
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
    fun `validateInquiryForm flags all six validated fields and sanitizes valid submissions`() {
        val invalid = SecurityValidator.validateInquiryForm(
            fullName = "A",
            organization = "",
            email = "bad",
            country = "X",
            category = InquiryCategory.GENERAL_BUSINESS,
            subject = "Hi",
            message = "Too short"
        )
        assertFalse(invalid.isValid)
        assertEquals(6, invalid.fieldErrors.size)

        val valid = SecurityValidator.validateInquiryForm(
            fullName = "  Farhan Faiz\u0000 ",
            organization = "Partner Industrial Ltd ",
            email = " partner@industrial.com ",
            country = "  United Arab Emirates ",
            category = InquiryCategory.ENGINEERING_COLLABORATION,
            subject = " Substation Planning Inquiry ",
            message = "We would like to explore an electrical engineering collaboration."
        )
        assertTrue(valid.isValid)
        assertEquals("Farhan Faiz", valid.sanitizedFullName)
        assertEquals("partner@industrial.com", valid.sanitizedEmail)
        assertEquals("United Arab Emirates", valid.sanitizedCountry)
        assertEquals("Substation Planning Inquiry", valid.sanitizedSubject)
    }

    @Test
    fun `computeSubmissionSignature normalizes casing and distinguishes edits`() {
        val sigA = SecurityValidator.computeSubmissionSignature(
            fullName = "Elena Vance",
            organization = "GridTech Partners",
            email = "ELENA@gridtech.example.com",
            country = "Germany",
            category = InquiryCategory.ENERGY_RENEWABLE,
            subject = "Solar Balance of Plant",
            message = "Looking to evaluate solar balance-of-plant engineering support."
        )
        val sigB = SecurityValidator.computeSubmissionSignature(
            fullName = "elena vance",
            organization = "gridtech partners",
            email = "elena@gridtech.example.com",
            country = "germany",
            category = InquiryCategory.ENERGY_RENEWABLE,
            subject = "solar balance of plant",
            message = "Looking to evaluate solar balance-of-plant engineering support."
        )
        val sigEdited = SecurityValidator.computeSubmissionSignature(
            fullName = "elena vance",
            organization = "gridtech partners",
            email = "elena@gridtech.example.com",
            country = "germany",
            category = InquiryCategory.ENERGY_RENEWABLE,
            subject = "solar balance of plant phase 2",
            message = "Looking to evaluate solar balance-of-plant engineering support."
        )
        assertEquals(sigA, sigB)
        assertNotEquals(sigA, sigEdited)
    }

    @Test
    fun `resolveDeepLinkRoute accepts trusted origins and rejects arbitrary hosts or malformed URIs`() {
        assertEquals(
            "faq",
            SecurityValidator.resolveDeepLinkRoute("https://kavenridge-corporate-platform.farhanfaiz-author.workers.dev/faq")
        )
        assertEquals(
            "contact",
            SecurityValidator.resolveDeepLinkRoute("https://kavenridge.site/contact")
        )
        assertEquals(
            "partnerships",
            SecurityValidator.resolveDeepLinkRoute("https://kavenridge-corporate-platform.farhanfaiz-author.workers.dev/oem/")
        )
        assertEquals(
            "privacy_policy",
            SecurityValidator.resolveDeepLinkRoute("kavenridge://app/privacy-policy")
        )
        assertEquals(
            "division/electrical-power",
            SecurityValidator.resolveDeepLinkRoute("kavenridge://app/division/electrical-power")
        )
        assertEquals(null, SecurityValidator.resolveDeepLinkRoute("https://evil.example.com/faq"))
        assertEquals(null, SecurityValidator.resolveDeepLinkRoute("http://kavenridge-corporate-platform.farhanfaiz-author.workers.dev/faq"))
        assertEquals(null, SecurityValidator.resolveDeepLinkRoute("javascript:alert(1)"))
        assertEquals(null, SecurityValidator.resolveDeepLinkRoute("https://user:pass@kavenridge-corporate-platform.farhanfaiz-author.workers.dev/faq"))
        assertEquals(null, SecurityValidator.resolveDeepLinkRoute(""))
    }
}
