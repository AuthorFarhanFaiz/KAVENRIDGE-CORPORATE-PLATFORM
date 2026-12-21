package com.kavenridge.group.data

import com.kavenridge.group.data.model.InquiryCategory
import com.kavenridge.group.data.network.ContactSubmissionPayload
import com.kavenridge.group.data.network.HttpsCorporateContactService
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class ContactRequestMappingTest {

    @Test
    fun `buildContactJsonPayload produces exact Worker contact schema fields`() {
        val payload = ContactSubmissionPayload(
            fullName = "Marcus Chen",
            organization = "GridWorks Engineering",
            email = "mchen@gridworks.example.com",
            country = "Singapore",
            category = InquiryCategory.TECHNOLOGY_PARTNERSHIPS,
            subject = "OEM Switchgear Evaluation",
            message = "Interested in discussing switchgear OEM technical collaboration."
        )

        val json = HttpsCorporateContactService.buildContactJsonPayload(payload)
        assertEquals("Marcus Chen", json.getString("fullName"))
        assertEquals("GridWorks Engineering", json.getString("company"))
        assertEquals("mchen@gridworks.example.com", json.getString("email"))
        assertEquals("Singapore", json.getString("country"))
        assertEquals("Supplier / OEM Enquiry", json.getString("enquiryType"))
        assertEquals("Supplier & OEM Collaboration", json.getString("category"))
        assertEquals("OEM Switchgear Evaluation", json.getString("subject"))
        assertEquals("Interested in discussing switchgear OEM technical collaboration.", json.getString("message"))
        assertTrue(json.getLong("formStartedAt") > 0L)
    }
}
