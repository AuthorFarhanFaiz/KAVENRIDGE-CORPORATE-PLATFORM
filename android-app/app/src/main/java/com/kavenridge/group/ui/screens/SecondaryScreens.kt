package com.kavenridge.group.ui.screens

import android.content.Intent
import android.net.Uri
import android.util.Patterns
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.kavenridge.group.data.InsightItem
import com.kavenridge.group.data.KavenridgeRepository
import com.kavenridge.group.ui.components.OfficialMediaSection
import com.kavenridge.group.ui.components.openExternalUri
import kotlinx.coroutines.launch

@Composable
fun LeadershipScreen(onNavigateContact: () -> Unit) {
    val colors = MaterialTheme.colorScheme
    val sharp = RoundedCornerShape(2.dp)

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(colors.background),
        contentPadding = PaddingValues(20.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Text(
                text = "LEADERSHIP & GOVERNANCE",
                style = MaterialTheme.typography.labelMedium,
                color = colors.onSurfaceVariant
            )
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = "Leadership & Technical Stewardship",
                style = MaterialTheme.typography.headlineMedium,
                color = colors.onSurface
            )
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = "KAVENRIDGE publishes verified biographies and executive profiles only upon formal appointment.",
                style = MaterialTheme.typography.bodyMedium,
                color = colors.onSurfaceVariant
            )
        }

        items(KavenridgeRepository.leadershipRoles) { role ->
            Surface(
                modifier = Modifier.fillMaxWidth(),
                color = colors.surface,
                shape = sharp,
                border = BorderStroke(1.dp, colors.outline)
            ) {
                Column(
                    modifier = Modifier.padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Text(
                        text = "${role.index} · ${role.unit}",
                        style = MaterialTheme.typography.labelSmall,
                        color = colors.onSurfaceVariant
                    )
                    Text(
                        text = role.title,
                        style = MaterialTheme.typography.titleLarge,
                        color = colors.onSurface
                    )
                    Text(
                        text = role.mandate,
                        style = MaterialTheme.typography.bodyMedium,
                        color = colors.onBackground
                    )
                }
            }
        }

        item {
            Surface(
                modifier = Modifier.fillMaxWidth(),
                color = colors.surface,
                shape = sharp,
                border = BorderStroke(1.dp, colors.outline)
            ) {
                Column(
                    modifier = Modifier.padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Text(
                        text = "Future Leadership Opportunities",
                        style = MaterialTheme.typography.titleLarge,
                        color = colors.onSurface
                    )
                    Text(
                        text = "Senior engineers, project leaders, and technical advisors may submit expressions of interest to ${KavenridgeRepository.CONTACT_EMAIL}.",
                        style = MaterialTheme.typography.bodyMedium,
                        color = colors.onBackground
                    )
                    Button(
                        onClick = onNavigateContact,
                        shape = sharp,
                        colors = ButtonDefaults.buttonColors(
                            containerColor = colors.primary,
                            contentColor = colors.onPrimary
                        )
                    ) {
                        Text("Submit Expression of Interest")
                    }
                }
            }
        }
    }
}

@Composable
fun InsightsScreen() {
    val colors = MaterialTheme.colorScheme
    val sharp = RoundedCornerShape(2.dp)
    val scope = rememberCoroutineScope()

    var articles by remember { mutableStateOf(KavenridgeRepository.insights) }
    var isLoading by remember { mutableStateOf(true) }
    var syncNotice by remember { mutableStateOf<String?>(null) }
    var selectedArticle by remember { mutableStateOf<InsightItem?>(null) }

    fun loadRemoteInsights() {
        isLoading = true
        syncNotice = null
        scope.launch {
            val result = KavenridgeRepository.fetchInsights()
            isLoading = false
            result.onSuccess { list ->
                articles = list
            }.onFailure {
                syncNotice = "Showing offline corporate briefings. Tap retry to refresh from website."
            }
        }
    }

    LaunchedEffect(Unit) {
        loadRemoteInsights()
    }

    if (selectedArticle != null) {
        val article = selectedArticle!!
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .background(colors.background),
            contentPadding = PaddingValues(20.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            item {
                Text(
                    text = "← Back to Insights",
                    style = MaterialTheme.typography.labelMedium,
                    color = colors.onSurface,
                    modifier = Modifier.clickable { selectedArticle = null }
                )
                Spacer(modifier = Modifier.height(12.dp))
                Text(
                    text = "${article.category} · ${article.publishedAt} · ${article.readTime}",
                    style = MaterialTheme.typography.labelSmall,
                    color = colors.onSurfaceVariant
                )
                Spacer(modifier = Modifier.height(8.dp))
                Text(
                    text = article.title,
                    style = MaterialTheme.typography.headlineMedium,
                    color = colors.onSurface
                )
                Spacer(modifier = Modifier.height(8.dp))
                Text(
                    text = article.excerpt,
                    style = MaterialTheme.typography.bodyLarge,
                    color = colors.onSurfaceVariant
                )
                HorizontalDivider(
                    color = colors.outline,
                    modifier = Modifier.padding(vertical = 12.dp)
                )
            }
            items(article.body) { paragraph ->
                Text(
                    text = paragraph,
                    style = MaterialTheme.typography.bodyLarge,
                    color = colors.onBackground
                )
            }
        }
        return
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(colors.background),
        contentPadding = PaddingValues(20.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column {
                    Text(
                        text = "INSIGHTS & INDUSTRY KNOWLEDGE",
                        style = MaterialTheme.typography.labelMedium,
                        color = colors.onSurfaceVariant
                    )
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        text = "Technical Briefings",
                        style = MaterialTheme.typography.headlineMedium,
                        color = colors.onSurface
                    )
                }
                if (isLoading) {
                    CircularProgressIndicator(
                        modifier = Modifier.size(22.dp),
                        strokeWidth = 2.dp,
                        color = colors.primary
                    )
                }
            }

            if (syncNotice != null) {
                Spacer(modifier = Modifier.height(10.dp))
                Surface(
                    modifier = Modifier.fillMaxWidth(),
                    color = colors.surface,
                    shape = sharp,
                    border = BorderStroke(1.dp, colors.outline)
                ) {
                    Row(
                        modifier = Modifier.padding(12.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = syncNotice!!,
                            style = MaterialTheme.typography.bodyMedium,
                            color = colors.onSurfaceVariant,
                            modifier = Modifier.weight(1f)
                        )
                        Text(
                            text = "Retry",
                            style = MaterialTheme.typography.labelMedium,
                            color = colors.onSurface,
                            modifier = Modifier
                                .padding(start = 12.dp)
                                .clickable { loadRemoteInsights() }
                        )
                    }
                }
            }
        }

        items(articles) { article ->
            Surface(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { selectedArticle = article },
                color = colors.surface,
                shape = sharp,
                border = BorderStroke(1.dp, colors.outline)
            ) {
                Column(
                    modifier = Modifier.padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Text(
                        text = "${article.category} · ${article.readTime}",
                        style = MaterialTheme.typography.labelSmall,
                        color = colors.onSurfaceVariant
                    )
                    Text(
                        text = article.title,
                        style = MaterialTheme.typography.titleLarge,
                        color = colors.onSurface
                    )
                    Text(
                        text = article.excerpt,
                        style = MaterialTheme.typography.bodyMedium,
                        color = colors.onSurfaceVariant
                    )
                }
            }
        }
    }
}

@Composable
fun ContactScreen() {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val colors = MaterialTheme.colorScheme
    val sharp = RoundedCornerShape(2.dp)

    var fullName by remember { mutableStateOf("") }
    var company by remember { mutableStateOf("") }
    var email by remember { mutableStateOf("") }
    var country by remember { mutableStateOf("") }
    var subject by remember { mutableStateOf("") }
    var message by remember { mutableStateOf("") }
    var statusText by remember { mutableStateOf<String?>(null) }
    var submitting by remember { mutableStateOf(false) }

    fun openDirectEmailClient() {
        val mailUri = Uri.parse("mailto:${KavenridgeRepository.CONTACT_EMAIL}").buildUpon()
            .appendQueryParameter(
                "subject",
                subject.ifBlank { "Corporate Enquiry — KAVENRIDGE GROUP OF INDUSTRIES" }
            )
            .appendQueryParameter(
                "body",
                buildString {
                    if (fullName.isNotBlank()) appendLine("Name: $fullName")
                    if (company.isNotBlank()) appendLine("Company: $company")
                    if (country.isNotBlank()) appendLine("Country: $country")
                    if (message.isNotBlank()) {
                        appendLine()
                        appendLine(message)
                    }
                }
            )
            .build()
        val intent = Intent(Intent.ACTION_SENDTO, mailUri)
        if (intent.resolveActivity(context.packageManager) != null) {
            context.startActivity(intent)
        } else {
            statusText = "No email app found. Please write to ${KavenridgeRepository.CONTACT_EMAIL}."
        }
    }

    fun openExternalWebsite(path: String = "") {
        openExternalUri(context, "${KavenridgeRepository.WEBSITE_URL}$path")
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(colors.background),
        contentPadding = PaddingValues(20.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Text(
                text = "CONTACT KAVENRIDGE",
                style = MaterialTheme.typography.labelMedium,
                color = colors.onSurfaceVariant
            )
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = "Corporate & Engineering Enquiries",
                style = MaterialTheme.typography.headlineMedium,
                color = colors.onSurface
            )
            Spacer(modifier = Modifier.height(8.dp))
            Surface(
                modifier = Modifier.fillMaxWidth(),
                color = colors.surface,
                shape = sharp,
                border = BorderStroke(1.dp, colors.outline)
            ) {
                Column(
                    modifier = Modifier.padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Text(
                        text = "Official Corporate Email",
                        style = MaterialTheme.typography.titleMedium,
                        color = colors.onSurface
                    )
                    Text(
                        text = KavenridgeRepository.CONTACT_EMAIL,
                        style = MaterialTheme.typography.bodyLarge,
                        color = colors.onBackground,
                        modifier = Modifier.clickable { openDirectEmailClient() }
                    )
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        OutlinedButton(
                            onClick = { openDirectEmailClient() },
                            shape = sharp,
                            border = BorderStroke(1.dp, colors.outline)
                        ) {
                            Text("Compose Email", color = colors.onSurface)
                        }
                        OutlinedButton(
                            onClick = { openExternalWebsite() },
                            shape = sharp,
                            border = BorderStroke(1.dp, colors.outline)
                        ) {
                            Text("Open Website ↗", color = colors.onSurface)
                        }
                    }
                }
            }
        }

        item {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                OutlinedTextField(
                    value = fullName,
                    onValueChange = { fullName = it },
                    label = { Text("Full Name *") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth()
                )
                OutlinedTextField(
                    value = company,
                    onValueChange = { company = it },
                    label = { Text("Company / Organization *") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth()
                )
                OutlinedTextField(
                    value = email,
                    onValueChange = { email = it },
                    label = { Text("Business Email *") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth()
                )
                OutlinedTextField(
                    value = country,
                    onValueChange = { country = it },
                    label = { Text("Country *") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth()
                )
                OutlinedTextField(
                    value = subject,
                    onValueChange = { subject = it },
                    label = { Text("Subject *") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth()
                )
                OutlinedTextField(
                    value = message,
                    onValueChange = { message = it },
                    label = { Text("Enquiry Message (min 20 chars) *") },
                    minLines = 4,
                    modifier = Modifier.fillMaxWidth()
                )

                if (statusText != null) {
                    Text(
                        text = statusText!!,
                        style = MaterialTheme.typography.bodyMedium,
                        color = colors.onSurface
                    )
                }

                Button(
                    enabled = !submitting,
                    shape = sharp,
                    modifier = Modifier.fillMaxWidth(),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = colors.primary,
                        contentColor = colors.onPrimary
                    ),
                    onClick = {
                        if (fullName.trim().length < 2 || company.trim().length < 2) {
                            statusText = "Please enter your name and organization."
                            return@Button
                        }
                        if (!Patterns.EMAIL_ADDRESS.matcher(email.trim()).matches()) {
                            statusText = "Please enter a valid business email address."
                            return@Button
                        }
                        if (country.trim().length < 2 || subject.trim().length < 4 || message.trim().length < 20) {
                            statusText = "Please provide country, subject, and at least 20 characters in your message."
                            return@Button
                        }
                        submitting = true
                        statusText = null
                        scope.launch {
                            val result = KavenridgeRepository.submitContactEnquiry(
                                fullName = fullName.trim(),
                                company = company.trim(),
                                email = email.trim(),
                                country = country.trim(),
                                category = "Mobile Application Enquiry",
                                subject = subject.trim(),
                                message = message.trim()
                            )
                            submitting = false
                            result.onSuccess { ref ->
                                statusText = "Enquiry submitted securely to KAVENRIDGE (Reference: $ref)."
                                fullName = ""
                                company = ""
                                email = ""
                                country = ""
                                subject = ""
                                message = ""
                            }.onFailure { err ->
                                statusText =
                                    "${err.message ?: "Unable to submit online."} You may tap Compose Email to send directly to ${KavenridgeRepository.CONTACT_EMAIL}."
                            }
                        }
                    }
                ) {
                    Text(
                        text = if (submitting) "Submitting..." else "Submit Enquiry",
                        fontWeight = FontWeight.SemiBold
                    )
                }

                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 6.dp),
                    horizontalArrangement = Arrangement.spacedBy(16.dp)
                ) {
                    Text(
                        text = "Privacy Policy ↗",
                        style = MaterialTheme.typography.labelSmall,
                        color = colors.onSurfaceVariant,
                        modifier = Modifier.clickable { openExternalWebsite("/privacy-policy") }
                    )
                    Text(
                        text = "Terms of Use ↗",
                        style = MaterialTheme.typography.labelSmall,
                        color = colors.onSurfaceVariant,
                        modifier = Modifier.clickable { openExternalWebsite("/terms-of-use") }
                    )
                }
            }
        }

        item {
            HorizontalDivider(color = colors.outline)
            OfficialMediaSection(horizontalPadding = 0)
        }
    }
}
