package com.kavenridge.group.data.repository

import com.kavenridge.group.data.model.FaqCategory
import com.kavenridge.group.data.model.FaqItem

object KavenridgeFaqData {

    val categories: List<FaqCategory> = FaqCategory.entries

    val allItems: List<FaqItem> = faqCategories1To9Items + faqCategories10To18Items

    fun filterFaqItems(
        query: String,
        selectedCategory: FaqCategory?
    ): List<FaqItem> {
        val cleanQuery = query.trim().lowercase()
        return allItems.filter { item ->
            val categoryMatch = selectedCategory == null || item.category == selectedCategory
            val queryMatch = cleanQuery.isEmpty() ||
                item.question.lowercase().contains(cleanQuery) ||
                item.answer.lowercase().contains(cleanQuery) ||
                item.category.title.lowercase().contains(cleanQuery)
            categoryMatch && queryMatch
        }
    }

    fun getRelatedItems(item: FaqItem): List<FaqItem> {
        if (item.relatedIds.isEmpty()) return emptyList()
        val lookup = allItems.associateBy { it.id }
        return item.relatedIds.mapNotNull { lookup[it] }
    }
}
