package com.kavenridge.group.data.preferences

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import com.kavenridge.group.data.model.ThemePreference
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.corporateDataStore: DataStore<Preferences> by preferencesDataStore(
    name = "kavenridge_corporate_preferences"
)

class ThemePreferencesRepository(private val context: Context) {

    private val themeKey = stringPreferencesKey("theme_preference")
    private val hapticsKey = booleanPreferencesKey("haptics_enabled")

    val themePreference: Flow<ThemePreference> = context.corporateDataStore.data.map { prefs ->
        val raw = prefs[themeKey]
        ThemePreference.entries.firstOrNull { it.name == raw } ?: ThemePreference.SYSTEM
    }

    val hapticsEnabled: Flow<Boolean> = context.corporateDataStore.data.map { prefs ->
        prefs[hapticsKey] ?: true
    }

    suspend fun setThemePreference(preference: ThemePreference) {
        context.corporateDataStore.edit { prefs ->
            prefs[themeKey] = preference.name
        }
    }

    suspend fun setHapticsEnabled(enabled: Boolean) {
        context.corporateDataStore.edit { prefs ->
            prefs[hapticsKey] = enabled
        }
    }
}
