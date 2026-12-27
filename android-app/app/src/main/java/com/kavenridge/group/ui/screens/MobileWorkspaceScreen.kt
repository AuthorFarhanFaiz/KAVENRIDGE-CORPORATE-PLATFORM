package com.kavenridge.group.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Bookmark
import androidx.compose.material.icons.outlined.Delete
import androidx.compose.material.icons.outlined.Info
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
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
import com.kavenridge.group.data.preferences.MobileWorkspaceRepository
import kotlinx.coroutines.launch

private data class WorkspaceShortcut(val id: String, val title: String, val description: String)

private val workspaceShortcuts = listOf(
    WorkspaceShortcut("divisions", "Business divisions", "Keep the five corporate divisions in your quick-access list."),
    WorkspaceShortcut("solutions", "Engineering solutions", "Save the technical focus areas for quick reference."),
    WorkspaceShortcut("partnerships", "Partnerships & OEM", "Return quickly to partnership information."),
    WorkspaceShortcut("faq", "Corporate FAQs", "Keep common corporate answers close at hand."),
    WorkspaceShortcut("corporate-film", "Corporate film", "Save the official company introduction."),
    WorkspaceShortcut("contact", "Corporate contact", "Keep the official enquiry desk one tap away.")
)

@Composable
fun MobileWorkspaceScreen(onOpenContact: () -> Unit) {
    val context = LocalContext.current
    val repository = remember(context) { MobileWorkspaceRepository(context) }
    val savedItems by repository.savedItems.collectAsState(initial = emptySet())
    val references by repository.enquiryReferences.collectAsState(initial = emptySet())
    val scope = rememberCoroutineScope()
    var referenceInput by remember { mutableStateOf("") }
    var referenceError by remember { mutableStateOf<String?>(null) }
    var referenceSaved by remember { mutableStateOf(false) }

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = androidx.compose.foundation.layout.PaddingValues(20.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text("MY KAVENRIDGE", style = MaterialTheme.typography.labelMedium, color = MaterialTheme.colorScheme.primary)
                Text("Your mobile workspace", style = MaterialTheme.typography.headlineMedium, fontWeight = FontWeight.Bold)
                Text("A private, app-only space for saved corporate resources and enquiry references. Your selections stay on this device.", style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        }
        item {
            Card(colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)) {
                Column(Modifier.fillMaxWidth().padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Icon(Icons.Outlined.Bookmark, contentDescription = null)
                        Text("Saved corporate resources", style = MaterialTheme.typography.titleLarge)
                    }
                    Text("${savedItems.size} saved item(s)", style = MaterialTheme.typography.labelMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    workspaceShortcuts.forEach { shortcut ->
                        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween) {
                            Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                                Text(shortcut.title, style = MaterialTheme.typography.titleSmall)
                                Text(shortcut.description, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                            }
                            FilterChip(selected = shortcut.id in savedItems, onClick = { scope.launch { repository.toggleSavedItem(shortcut.id) } }, label = { Text(if (shortcut.id in savedItems) "Saved" else "Save") })
                        }
                    }
                }
            }
        }
        item {
            Card(colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)) {
                Column(Modifier.fillMaxWidth().padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Text("Enquiry reference locker", style = MaterialTheme.typography.titleLarge)
                    Text("Save a reference you received after submitting an enquiry. This is a private on-device record, not live status tracking.", style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    OutlinedTextField(
                        value = referenceInput,
                        onValueChange = { referenceInput = it; referenceError = null; referenceSaved = false },
                        modifier = Modifier.fillMaxWidth(),
                        singleLine = true,
                        label = { Text("KAVENRIDGE reference (KR-...)") },
                        isError = referenceError != null,
                        supportingText = { referenceError?.let { Text(it) } }
                    )
                    Button(onClick = {
                        val normalized = referenceInput.trim().uppercase()
                        if (!MobileWorkspaceRepository.isValidEnquiryReference(normalized)) {
                            referenceError = "Enter the reference exactly as shown in your submission confirmation."
                        } else {
                            scope.launch {
                                repository.addEnquiryReference(normalized)
                                referenceInput = ""
                                referenceError = null
                                referenceSaved = true
                            }
                        }
                    }, modifier = Modifier.fillMaxWidth()) { Text("Save reference on this device") }
                    if (referenceSaved) Text("Reference saved locally.", color = MaterialTheme.colorScheme.primary, style = MaterialTheme.typography.bodySmall)
                    HorizontalDivider()
                    if (references.isEmpty()) {
                        Text("No enquiry references saved yet.", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    } else {
                        references.sorted().forEach { reference ->
                            Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween) {
                                Text(reference, style = MaterialTheme.typography.titleMedium)
                                TextButton(onClick = { scope.launch { repository.removeEnquiryReference(reference) } }) {
                                    Icon(Icons.Outlined.Delete, contentDescription = "Remove reference")
                                    Text("Remove")
                                }
                            }
                        }
                    }
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Icon(Icons.Outlined.Info, contentDescription = null, tint = MaterialTheme.colorScheme.onSurfaceVariant)
                        Text("For an update, contact the official desk and quote your reference. No live tracking endpoint is currently exposed.", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                    TextButton(onClick = onOpenContact) { Text("Open corporate support") }
                }
            }
        }
        item {
            Spacer(Modifier.height(4.dp))
            Text("Privacy: saved resources and references are stored locally using Android DataStore. They are not uploaded to KAVENRIDGE.", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
    }
}
