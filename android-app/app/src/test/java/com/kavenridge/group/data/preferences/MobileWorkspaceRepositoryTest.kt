package com.kavenridge.group.data.preferences

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class MobileWorkspaceRepositoryTest {
    @Test
    fun acceptsKavenridgeReferenceFormat() {
        assertTrue(MobileWorkspaceRepository.isValidEnquiryReference("KR-DCA11BB9"))
        assertTrue(MobileWorkspaceRepository.isValidEnquiryReference("kr-ABCD1234"))
    }

    @Test
    fun rejectsUntrustedOrMalformedReferences() {
        assertFalse(MobileWorkspaceRepository.isValidEnquiryReference(""))
        assertFalse(MobileWorkspaceRepository.isValidEnquiryReference("DCA11BB9"))
        assertFalse(MobileWorkspaceRepository.isValidEnquiryReference("KR-"))
        assertFalse(MobileWorkspaceRepository.isValidEnquiryReference("KR-<script>"))
    }
}
