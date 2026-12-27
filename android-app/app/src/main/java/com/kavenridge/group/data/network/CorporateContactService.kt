package com.kavenridge.group.data.network

import com.kavenridge.group.BuildConfig
import com.kavenridge.group.data.model.InquiryCategory
import com.kavenridge.group.util.SecurityValidator
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.io.OutputStreamWriter
import java.net.HttpURLConnection
import java.net.SocketTimeoutException
import java.net.URL

data class ContactSubmissionPayload(
    val fullName: String,
    val organization: String,
    val email: String,
    val country: String,
    val category: InquiryCategory,
    val subject: String,
    val message: String,
    val formStartedAt: Long = System.currentTimeMillis() - 5_000L
)

data class ContactSubmissionReceipt(
    val referenceId: String,
    val submittedAt: String,
    val confirmationEmailDelivered: Boolean = false
)

class ContactTimeoutException(message: String) : IllegalStateException(message)

interface CorporateContactGateway {
    suspend fun submitInquiry(payload: ContactSubmissionPayload): Result<ContactSubmissionReceipt>
}

class HttpsCorporateContactService : CorporateContactGateway {

    override suspend fun submitInquiry(
        payload: ContactSubmissionPayload
    ): Result<ContactSubmissionReceipt> = withContext(Dispatchers.IO) {
        val baseUrl = BuildConfig.API_BASE_URL.trimEnd('/')
        if (!SecurityValidator.isSafeExternalHttpsUrl(baseUrl)) {
            return@withContext Result.failure(
                IllegalStateException("Online submission endpoint is not configured over HTTPS.")
            )
        }

        var connection: HttpURLConnection? = null
        return@withContext try {
            val endpoint = URL("$baseUrl/api/contact")
            connection = (endpoint.openConnection() as HttpURLConnection).apply {
                requestMethod = "POST"
                connectTimeout = 12_000
                readTimeout = 12_000
                doOutput = true
                instanceFollowRedirects = false
                setRequestProperty("Content-Type", "application/json; charset=utf-8")
                setRequestProperty("Accept", "application/json")
                setRequestProperty("X-Requested-With", "XMLHttpRequest")
            }

            val jsonPayload = buildContactJsonPayload(payload)

            OutputStreamWriter(connection.outputStream, Charsets.UTF_8).use { writer ->
                writer.write(jsonPayload.toString())
            }

            val statusCode = connection.responseCode
            val responseStream = if (statusCode in 200..299) {
                connection.inputStream
            } else {
                connection.errorStream
            }
            val responseText = responseStream?.bufferedReader()?.use { it.readText() }.orEmpty()

            if (statusCode in 200..299) {
                val parsed = runCatching { JSONObject(responseText) }.getOrNull()
                val referenceId = parsed?.optString("referenceId", "")?.trim().orEmpty()
                val submittedAt = parsed?.optString("submittedAt", "")?.trim().orEmpty()
                val confirmationEmailDelivered = parsed?.optBoolean("confirmationEmailDelivered", false) ?: false
                if (referenceId.isEmpty()) {
                    Result.failure(
                        IllegalStateException("Server did not return a verified confirmation reference.")
                    )
                } else {
                    Result.success(
                        ContactSubmissionReceipt(
                            referenceId = referenceId,
                            submittedAt = submittedAt,
                            confirmationEmailDelivered = confirmationEmailDelivered
                        )
                    )
                }
            } else {
                val serverMsg = runCatching {
                    JSONObject(responseText).optString("error", "").trim()
                }.getOrDefault("").ifEmpty {
                    "Online service returned HTTP $statusCode."
                }
                Result.failure(IllegalStateException(serverMsg))
            }
        } catch (_: SocketTimeoutException) {
            Result.failure(
                ContactTimeoutException(
                    "Connection timed out while contacting the online enquiry service. Please retry or use Direct Email."
                )
            )
        } catch (e: Exception) {
            Result.failure(
                IllegalStateException(
                    e.localizedMessage ?: "Network connection unavailable."
                )
            )
        } finally {
            connection?.disconnect()
        }
    }

    companion object {
        fun buildContactJsonPayload(payload: ContactSubmissionPayload): JSONObject =
            JSONObject().apply {
                put("fullName", payload.fullName)
                put("company", payload.organization)
                put("email", payload.email)
                put("country", payload.country)
                put("enquiryType", payload.category.workerEnquiryType)
                put("category", payload.category.displayName)
                put("subject", payload.subject)
                put("message", payload.message)
                put("formStartedAt", payload.formStartedAt)
            }
    }
}
