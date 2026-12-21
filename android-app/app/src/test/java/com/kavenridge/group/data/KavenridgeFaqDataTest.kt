package com.kavenridge.group.data

import com.kavenridge.group.data.model.FaqCategory
import com.kavenridge.group.data.repository.KavenridgeFaqData
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class KavenridgeFaqDataTest {

    @Test
    fun `faq contains at least 100 items across all 18 categories`() {
        assertEquals(18, FaqCategory.entries.size)
        assertTrue(KavenridgeFaqData.allItems.size >= 100)
        assertEquals(108, KavenridgeFaqData.allItems.size)
        val distinctIds = KavenridgeFaqData.allItems.map { it.id }.toSet()
        assertEquals(KavenridgeFaqData.allItems.size, distinctIds.size)

        FaqCategory.entries.forEach { category ->
            val count = KavenridgeFaqData.allItems.count { it.category == category }
            assertTrue("Category ${category.title} should have items", count >= 5)
        }
    }

    @Test
    fun `search and category filters return accurate matches`() {
        val founderHits = KavenridgeFaqData.filterFaqItems(
            query = "Farhan Faiz",
            selectedCategory = null
        )
        assertTrue(founderHits.isNotEmpty())
        assertTrue(founderHits.all { it.question.contains("Farhan Faiz", ignoreCase = true) || it.answer.contains("Farhan Faiz", ignoreCase = true) })

        val solarOnly = KavenridgeFaqData.filterFaqItems(
            query = "",
            selectedCategory = FaqCategory.RENEWABLE_SOLAR
        )
        assertEquals(6, solarOnly.size)
        assertTrue(solarOnly.all { it.category == FaqCategory.RENEWABLE_SOLAR })

        val emptyResult = KavenridgeFaqData.filterFaqItems(
            query = "nonexistent-xyz-term-999",
            selectedCategory = null
        )
        assertTrue(emptyResult.isEmpty())
    }

    @Test
    fun `related questions resolve to valid faq items`() {
        KavenridgeFaqData.allItems.forEach { item ->
            val related = KavenridgeFaqData.getRelatedItems(item)
            assertEquals(item.relatedIds.size, related.size)
        }
    }
}
