package com.kavenridge.group.ui.screens

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.expandVertically
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.shrinkVertically
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Clear
import androidx.compose.material.icons.outlined.Email
import androidx.compose.material.icons.outlined.Search
import androidx.compose.material.icons.outlined.Share
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.dp
import com.kavenridge.group.data.model.FaqCategory
import com.kavenridge.group.data.model.FaqItem
import com.kavenridge.group.data.model.InquiryCategory
import com.kavenridge.group.data.repository.KavenridgeCorporateData
import com.kavenridge.group.data.repository.KavenridgeFaqData
import com.kavenridge.group.ui.components.CorporateCard
import com.kavenridge.group.ui.components.CorporateIcons
import com.kavenridge.group.ui.components.CorporateSectionHeader
import com.kavenridge.group.ui.components.CorporateSharpShape
import com.kavenridge.group.ui.components.copyTextToClipboard
import com.kavenridge.group.ui.components.shareCorporateContent
import kotlinx.coroutines.launch

@Composable
fun FaqScreen(
    onOpenContactSupport: (InquiryCategory, String) -> Unit
) {
    val context = LocalContext.current
    val focusManager = LocalFocusManager.current
    val colors = MaterialTheme.colorScheme
    val listState = rememberLazyListState()
    val scope = rememberCoroutineScope()

    var searchQuery by rememberSaveable { mutableStateOf("") }
    var selectedCategory by rememberSaveable { mutableStateOf<FaqCategory?>(null) }
    var expandedIds by rememberSaveable { mutableStateOf(listOf(KavenridgeFaqData.allItems.first().id)) }

    val filteredItems = remember(searchQuery, selectedCategory) {
        KavenridgeFaqData.filterFaqItems(
            query = searchQuery,
            selectedCategory = selectedCategory
        )
    }

    fun jumpToRelatedQuestion(relatedItem: FaqItem) {
        val nextCategory = if (selectedCategory != null && selectedCategory != relatedItem.category) {
            null
        } else {
            selectedCategory
        }
        val queryMatches = searchQuery.isBlank() ||
            relatedItem.question.contains(searchQuery, ignoreCase = true) ||
            relatedItem.answer.contains(searchQuery, ignoreCase = true)
        val nextQuery = if (queryMatches) searchQuery else ""

        selectedCategory = nextCategory
        searchQuery = nextQuery
        if (!expandedIds.contains(relatedItem.id)) {
            expandedIds = expandedIds + relatedItem.id
        }
        val targetList = KavenridgeFaqData.filterFaqItems(
            query = nextQuery,
            selectedCategory = nextCategory
        )
        val itemIndex = targetList.indexOfFirst { it.id == relatedItem.id }
        if (itemIndex >= 0) {
            scope.launch {
                // Header occupies first 3 items in LazyColumn
                listState.animateScrollToItem(index = itemIndex + 3)
            }
        }
    }

    BoxWithConstraints(
        modifier = Modifier
            .fillMaxSize()
            .background(colors.background),
        contentAlignment = Alignment.TopCenter
    ) {
        val isTablet = maxWidth >= 600.dp
        val hPad = if (isTablet) 32.dp else 20.dp

        LazyColumn(
            state = listState,
            modifier = Modifier
                .widthIn(max = 980.dp)
                .fillMaxSize(),
            contentPadding = PaddingValues(horizontal = hPad, vertical = 24.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            // Item 0: Section Header
            item {
                CorporateSectionHeader(
                    eyebrow = "KNOWLEDGE BASE · ${KavenridgeFaqData.categories.size} CATEGORIES · ${KavenridgeFaqData.allItems.size} QUESTIONS",
                    title = "Frequently Asked Questions",
                    subtitle = "Factual technical and corporate answers explaining KAVENRIDGE divisions, planned engineering capabilities, partnerships, and enquiry procedures.",
                    modifier = Modifier.semantics { heading() }
                )
            }

            // Item 1: Search & Category Filters
            item {
                Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    OutlinedTextField(
                        value = searchQuery,
                        onValueChange = { searchQuery = it },
                        label = { Text("Search questions, divisions, or keywords") },
                        leadingIcon = {
                            Icon(
                                imageVector = Icons.Outlined.Search,
                                contentDescription = "Search FAQ"
                            )
                        },
                        trailingIcon = {
                            if (searchQuery.isNotEmpty()) {
                                IconButton(onClick = { searchQuery = "" }) {
                                    Icon(
                                        imageVector = Icons.Outlined.Clear,
                                        contentDescription = "Clear search query"
                                    )
                                }
                            }
                        },
                        singleLine = true,
                        keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
                        keyboardActions = KeyboardActions(onSearch = { focusManager.clearFocus() }),
                        modifier = Modifier.fillMaxWidth()
                    )

                    LazyRow(
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        item {
                            FilterChip(
                                selected = selectedCategory == null,
                                onClick = { selectedCategory = null },
                                label = { Text("All (${KavenridgeFaqData.allItems.size})") },
                                shape = CorporateSharpShape,
                                colors = FilterChipDefaults.filterChipColors(
                                    selectedContainerColor = colors.primary,
                                    selectedLabelColor = colors.onPrimary,
                                    containerColor = colors.surface,
                                    labelColor = colors.onSurface
                                )
                            )
                        }
                        items(KavenridgeFaqData.categories, key = { it.name }) { category ->
                            val isSelected = selectedCategory == category
                            FilterChip(
                                selected = isSelected,
                                onClick = {
                                    selectedCategory = if (isSelected) null else category
                                },
                                label = { Text("${category.number}. ${category.title}") },
                                shape = CorporateSharpShape,
                                colors = FilterChipDefaults.filterChipColors(
                                    selectedContainerColor = colors.primary,
                                    selectedLabelColor = colors.onPrimary,
                                    containerColor = colors.surface,
                                    labelColor = colors.onSurface
                                )
                            )
                        }
                    }
                }
            }

            // Item 2: Results count & Expand All / Collapse All bar
            item {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "${filteredItems.size} ${if (filteredItems.size == 1) "question" else "questions"} shown",
                        style = MaterialTheme.typography.labelMedium,
                        color = colors.onSurfaceVariant,
                        modifier = Modifier.semantics { liveRegion = LiveRegionMode.Polite }
                    )
                    if (filteredItems.isNotEmpty()) {
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            OutlinedButton(
                                onClick = { expandedIds = filteredItems.map { it.id } },
                                shape = CorporateSharpShape,
                                border = BorderStroke(1.dp, colors.outline),
                                contentPadding = PaddingValues(horizontal = 12.dp, vertical = 6.dp)
                            ) {
                                Text(
                                    text = "Expand All",
                                    style = MaterialTheme.typography.labelSmall,
                                    color = colors.onSurface
                                )
                            }
                            OutlinedButton(
                                onClick = { expandedIds = emptyList() },
                                shape = CorporateSharpShape,
                                border = BorderStroke(1.dp, colors.outline),
                                contentPadding = PaddingValues(horizontal = 12.dp, vertical = 6.dp)
                            ) {
                                Text(
                                    text = "Collapse All",
                                    style = MaterialTheme.typography.labelSmall,
                                    color = colors.onSurface
                                )
                            }
                        }
                    }
                }
            }

            // Empty search state or filtered FAQ items
            if (filteredItems.isEmpty()) {
                item {
                    CorporateCard {
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(22.dp),
                            verticalArrangement = Arrangement.spacedBy(12.dp)
                        ) {
                            Text(
                                text = "No matching FAQ entries found",
                                style = MaterialTheme.typography.titleLarge,
                                color = colors.onSurface
                            )
                            Text(
                                text = "Try clearing your category filter or searching with broader engineering or corporate terms. If your question is specific to a planned collaboration, contact our business team directly.",
                                style = MaterialTheme.typography.bodyMedium,
                                color = colors.onSurfaceVariant
                            )
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                OutlinedButton(
                                    onClick = {
                                        searchQuery = ""
                                        selectedCategory = null
                                    },
                                    shape = CorporateSharpShape,
                                    modifier = Modifier.weight(1f),
                                    border = BorderStroke(1.dp, colors.outline)
                                ) {
                                    Text("Reset Filters", color = colors.onSurface)
                                }
                                Button(
                                    onClick = {
                                        onOpenContactSupport(
                                            InquiryCategory.GENERAL_BUSINESS,
                                            searchQuery.ifBlank { "FAQ Support Inquiry" }
                                        )
                                    },
                                    shape = CorporateSharpShape,
                                    modifier = Modifier.weight(1f),
                                    colors = ButtonDefaults.buttonColors(
                                        containerColor = colors.primary,
                                        contentColor = colors.onPrimary
                                    )
                                ) {
                                    Text("Contact Support", fontWeight = FontWeight.SemiBold)
                                }
                            }
                        }
                    }
                }
            } else {
                items(filteredItems, key = { it.id }) { item ->
                    val isExpanded = expandedIds.contains(item.id)
                    FaqAccordionCard(
                        item = item,
                        isExpanded = isExpanded,
                        relatedItems = remember(item.id) { KavenridgeFaqData.getRelatedItems(item) },
                        onToggle = {
                            expandedIds = if (isExpanded) {
                                expandedIds - item.id
                            } else {
                                expandedIds + item.id
                            }
                        },
                        onCopyAnswer = {
                            copyTextToClipboard(
                                context = context,
                                label = "KAVENRIDGE FAQ Answer",
                                text = "${item.question}\n\n${item.answer}"
                            )
                        },
                        onShareItem = {
                            shareCorporateContent(
                                context = context,
                                title = "KAVENRIDGE FAQ — ${item.question}",
                                shareBody = buildString {
                                    appendLine(item.question)
                                    appendLine()
                                    appendLine(item.answer)
                                    appendLine()
                                    appendLine("Source: ${KavenridgeCorporateData.COMPANY_NAME}")
                                    appendLine("Website: ${KavenridgeCorporateData.WEBSITE_URL}")
                                }
                            )
                        },
                        onSelectRelated = ::jumpToRelatedQuestion
                    )
                }
            }

            // Bottom Support CTA
            item {
                CorporateCard {
                    Column(
                        modifier = Modifier.padding(18.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Text(
                            text = "NEED DIRECT ASSISTANCE?",
                            style = MaterialTheme.typography.labelMedium,
                            color = colors.onSurfaceVariant
                        )
                        Text(
                            text = "Discuss project scope, OEM collaboration, or corporate questions directly with our team.",
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onBackground
                        )
                        Button(
                            onClick = {
                                onOpenContactSupport(
                                    InquiryCategory.GENERAL_BUSINESS,
                                    selectedCategory?.title ?: "FAQ Support & Business Inquiry"
                                )
                            },
                            shape = CorporateSharpShape,
                            modifier = Modifier.fillMaxWidth(),
                            colors = ButtonDefaults.buttonColors(
                                containerColor = colors.primary,
                                contentColor = colors.onPrimary
                            )
                        ) {
                            Icon(
                                imageVector = Icons.Outlined.Email,
                                contentDescription = null,
                                modifier = Modifier.size(16.dp)
                            )
                            Spacer(modifier = Modifier.width(8.dp))
                            Text("Contact Business Team / Support", fontWeight = FontWeight.SemiBold)
                        }
                    }
                }
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun FaqAccordionCard(
    item: FaqItem,
    isExpanded: Boolean,
    relatedItems: List<FaqItem>,
    onToggle: () -> Unit,
    onCopyAnswer: () -> Unit,
    onShareItem: () -> Unit,
    onSelectRelated: (FaqItem) -> Unit
) {
    val colors = MaterialTheme.colorScheme
    CorporateCard {
        Column(modifier = Modifier.fillMaxWidth()) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable(
                        role = Role.Button,
                        onClick = onToggle
                    )
                    .semantics {
                        stateDescription = if (isExpanded) "Expanded" else "Collapsed"
                    }
                    .padding(16.dp),
                verticalAlignment = Alignment.Top,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Column(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    Text(
                        text = "${item.category.number}. ${item.category.title.uppercase()}",
                        style = MaterialTheme.typography.labelSmall,
                        color = colors.onSurfaceVariant
                    )
                    Text(
                        text = item.question,
                        style = MaterialTheme.typography.titleMedium,
                        color = colors.onSurface
                    )
                }
                Spacer(modifier = Modifier.width(8.dp))
                Icon(
                    imageVector = if (isExpanded) CorporateIcons.ExpandLess else CorporateIcons.ExpandMore,
                    contentDescription = if (isExpanded) "Collapse answer" else "Expand answer",
                    tint = colors.onSurfaceVariant,
                    modifier = Modifier.size(22.dp)
                )
            }

            AnimatedVisibility(
                visible = isExpanded,
                enter = fadeIn() + expandVertically(),
                exit = fadeOut() + shrinkVertically()
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(start = 16.dp, end = 16.dp, bottom = 16.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    HorizontalDivider(color = colors.outline)

                    Text(
                        text = item.answer,
                        style = MaterialTheme.typography.bodyMedium,
                        color = colors.onBackground
                    )

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        OutlinedButton(
                            onClick = onCopyAnswer,
                            shape = CorporateSharpShape,
                            border = BorderStroke(1.dp, colors.outline),
                            contentPadding = PaddingValues(horizontal = 12.dp, vertical = 6.dp)
                        ) {
                            Icon(
                                imageVector = CorporateIcons.ContentCopy,
                                contentDescription = null,
                                tint = colors.onSurface,
                                modifier = Modifier.size(15.dp)
                            )
                            Spacer(modifier = Modifier.width(6.dp))
                            Text(
                                text = "Copy Answer",
                                style = MaterialTheme.typography.labelSmall,
                                color = colors.onSurface
                            )
                        }
                        OutlinedButton(
                            onClick = onShareItem,
                            shape = CorporateSharpShape,
                            border = BorderStroke(1.dp, colors.outline),
                            contentPadding = PaddingValues(horizontal = 12.dp, vertical = 6.dp)
                        ) {
                            Icon(
                                imageVector = Icons.Outlined.Share,
                                contentDescription = null,
                                tint = colors.onSurface,
                                modifier = Modifier.size(15.dp)
                            )
                            Spacer(modifier = Modifier.width(6.dp))
                            Text(
                                text = "Share Q&A",
                                style = MaterialTheme.typography.labelSmall,
                                color = colors.onSurface
                            )
                        }
                    }

                    if (relatedItems.isNotEmpty()) {
                        Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                            Text(
                                text = "RELATED QUESTIONS",
                                style = MaterialTheme.typography.labelSmall,
                                color = colors.onSurfaceVariant
                            )
                            FlowRow(
                                horizontalArrangement = Arrangement.spacedBy(6.dp),
                                verticalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                relatedItems.forEach { related ->
                                    Surface(
                                        color = colors.background,
                                        shape = CorporateSharpShape,
                                        border = BorderStroke(1.dp, colors.outline),
                                        modifier = Modifier.clickable { onSelectRelated(related) }
                                    ) {
                                        Text(
                                            text = related.question,
                                            style = MaterialTheme.typography.labelSmall,
                                            color = colors.onSurface,
                                            modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp)
                                        )
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
