package com.kavenridge.group.data.preferences

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringSetPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.mobileWorkspaceStore: DataStore<Preferences> by preferencesDataStore(name = "kavenridge_mobile_workspace")

/** Stores private shortcuts and enquiry references on this device only. */
class MobileWorkspaceRepository(context: Context) {
    private val store = context.applicationContext.mobileWorkspaceStore
    private val savedItemsKey = stringSetPreferencesKey("saved_workspace_items")
    private val enquiryReferencesKey = stringSetPreferencesKey("saved_enquiry_references")

    val savedItems: Flow<Set<String>> = store.data.map { it[savedItemsKey] ?: emptySet() }
    val enquiryReferences: Flow<Set<String>> = store.data.map { it[enquiryReferencesKey] ?: emptySet() }

    suspend fun toggleSavedItem(itemId: String) {
        store.edit { preferences ->
            val current = preferences[savedItemsKey] ?: emptySet()
            preferences[savedItemsKey] = if (itemId in current) current - itemId else current + itemId
        }
    }

    suspend fun addEnquiryReference(reference: String) {
        val normalized = reference.trim().uppercase()
        require(isValidEnquiryReference(normalized)) { "Enter a valid KAVENRIDGE reference beginning with KR-." }
        store.edit { preferences ->
            val current = preferences[enquiryReferencesKey] ?: emptySet()
            preferences[enquiryReferencesKey] = current + normalized
        }
    }

    suspend fun removeEnquiryReference(reference: String) {
        store.edit { preferences ->
            val current = preferences[enquiryReferencesKey] ?: emptySet()
            preferences[enquiryReferencesKey] = current - reference
        }
    }

    companion object {
        fun isValidEnquiryReference(value: String): Boolean = value.trim().uppercase().matches(Regex("KR-[A-Z0-9-]{4,36}"))
    }
}
