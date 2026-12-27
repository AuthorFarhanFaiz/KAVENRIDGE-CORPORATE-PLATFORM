package com.kavenridge.group.util

import com.kavenridge.group.data.model.InquiryCategory
import java.net.URI
import java.security.MessageDigest

data class InquiryValidationResult(
    val isValid: Boolean,
    val fieldErrors: Map<String, String>,
    val sanitizedFullName: String,
    val sanitizedOrganization: String,
    val sanitizedEmail: String,
    val sanitizedCountry: String,
    val sanitizedSubject: String,
    val sanitizedMessage: String,
    val category: InquiryCategory
)

object SecurityValidator {

    private val EMAIL_REGEX = Regex("^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$")

    fun isSafeExternalHttpsUrl(rawUrl: String): Boolean {
        val trimmed = rawUrl.trim()
        if (trimmed.isEmpty() || trimmed.length > 2048) return false
        if (trimmed.any { it.isISOControl() || it.isWhitespace() }) return false
        return try {
            val uri = URI(trimmed)
            uri.scheme?.equals("https", ignoreCase = true) == true &&
                !uri.host.isNullOrBlank() &&
                uri.userInfo == null
        } catch (_: Exception) {
            false
        }
    }

    fun isValidBusinessEmail(rawEmail: String): Boolean {
        val trimmed = rawEmail.trim()
        if (trimmed.length !in 5..254) return false
        if (trimmed.any { it.isISOControl() }) return false
        return EMAIL_REGEX.matches(trimmed)
    }

    fun sanitizeSingleLineInput(raw: String, maxLength: Int = 140): String {
        val cleaned = buildString(raw.length) {
            for (ch in raw) {
                if (!ch.isISOControl()) append(ch)
            }
        }
        return cleaned.trim().take(maxLength)
    }

    fun sanitizeMessageInput(raw: String, maxLength: Int = 4000): String {
        val cleaned = buildString(raw.length) {
            for (ch in raw) {
                if (ch == '\n' || ch == '\t' || !ch.isISOControl()) append(ch)
            }
        }
        return cleaned.trim().take(maxLength)
    }

    fun validateInquiryForm(
        fullName: String,
        organization: String,
        email: String,
        country: String,
        category: InquiryCategory,
        subject: String,
        message: String
    ): InquiryValidationResult {
        val cleanName = sanitizeSingleLineInput(fullName, 120)
        val cleanOrg = sanitizeSingleLineInput(organization, 160)
        val cleanEmail = sanitizeSingleLineInput(email, 254)
        val cleanCountry = sanitizeSingleLineInput(country, 100)
        val cleanSubject = sanitizeSingleLineInput(subject, 160)
        val cleanMessage = sanitizeMessageInput(message, 4000)

        val errors = linkedMapOf<String, String>()
        if (cleanName.length < 2) {
            errors["fullName"] = "Please enter your full name (at least 2 characters)."
        }
        if (cleanOrg.length < 2) {
            errors["organization"] = "Please enter your company or organization name."
        }
        if (!isValidBusinessEmail(cleanEmail)) {
            errors["email"] = "Please enter a valid business email address."
        }
        if (cleanCountry.length < 2) {
            errors["country"] = "Please enter your country or region (at least 2 characters)."
        }
        if (cleanSubject.length < 4) {
            errors["subject"] = "Please enter an inquiry subject (at least 4 characters)."
        }
        if (cleanMessage.length < 20) {
            errors["message"] = "Please provide at least 20 characters describing your inquiry."
        }

        return InquiryValidationResult(
            isValid = errors.isEmpty(),
            fieldErrors = errors,
            sanitizedFullName = cleanName,
            sanitizedOrganization = cleanOrg,
            sanitizedEmail = cleanEmail,
            sanitizedCountry = cleanCountry,
            sanitizedSubject = cleanSubject,
            sanitizedMessage = cleanMessage,
            category = category
        )
    }

    fun computeSubmissionSignature(
        fullName: String,
        organization: String,
        email: String,
        country: String,
        category: InquiryCategory,
        subject: String,
        message: String
    ): String {
        val canonical = listOf(
            sanitizeSingleLineInput(fullName, 120).lowercase(),
            sanitizeSingleLineInput(organization, 160).lowercase(),
            sanitizeSingleLineInput(email, 254).lowercase(),
            sanitizeSingleLineInput(country, 100).lowercase(),
            category.name,
            sanitizeSingleLineInput(subject, 160).lowercase(),
            sanitizeMessageInput(message, 4000)
        ).joinToString("|")
        val digest = MessageDigest.getInstance("SHA-256").digest(canonical.toByteArray(Charsets.UTF_8))
        return digest.joinToString("") { "%02x".format(it) }
    }

    private val ALLOWED_WEB_HOSTS = setOf(\n        "kavenridge.site",\n        "www.kavenridge.site",\n        "kavenridge-corporate-platform.farhanfaiz-author.workers.dev"\n    )

    fun resolveDeepLinkRoute(rawUri: String?): String? {
        val trimmed = rawUri?.trim().orEmpty()
        if (trimmed.isEmpty() || trimmed.length > 512) return null
        if (trimmed.any { it.isISOControl() || it.isWhitespace() }) return null

        val uri = runCatching { URI(trimmed) }.getOrNull() ?: return null
        if (uri.userInfo != null) return null

        val scheme = uri.scheme?.lowercase().orEmpty()
        val host = uri.host?.lowercase().orEmpty()
        val isTrustedOrigin =
            (scheme == "https" && host in ALLOWED_WEB_HOSTS) ||
                (scheme == "kavenridge" && host == "app")
        if (!isTrustedOrigin) return null

        val cleanPath = uri.path.orEmpty().trimEnd('/').ifEmpty { "/" }
        return when {
            cleanPath == "/" || cleanPath == "/home" -> "home"
            cleanPath == "/about" -> "about"
            cleanPath == "/corporate-profile" || cleanPath == "/profile" -> "corporate_profile"
            cleanPath == "/businesses" || cleanPath == "/sectors" || cleanPath == "/divisions" -> "divisions"
            cleanPath.startsWith("/division/") -> {
                val id = cleanPath.removePrefix("/division/").trim()
                if (id.matches(Regex("[a-z0-9-]+"))) "division/$id" else "divisions"
            }
            cleanPath == "/solutions" -> "solutions"
            cleanPath == "/leadership" -> "leadership"
            cleanPath == "/corporate-film" || cleanPath == "/film" -> "corporate_film"
            cleanPath == "/partnerships" || cleanPath == "/oem" -> "partnerships"
            cleanPath == "/faq" -> "faq"
            cleanPath == "/contact" -> "contact"
            cleanPath == "/settings" -> "settings"
            cleanPath == "/privacy-policy" || cleanPath == "/privacy" -> "privacy_policy"
            cleanPath == "/terms-of-use" || cleanPath == "/terms" -> "terms_of_use"
            else -> null
        }
    }
}
