package com.kavenridge.group.data.network

import com.kavenridge.group.BuildConfig
import com.kavenridge.group.data.model.InquiryCategory
import com.kavenridge.group.util.SecurityValidator
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.io.OutputStreamWriter
import java.net.HttpURLConnection
import java.net.URL

data class ContactSubmissionPayload(
    val fullName: String,
    val organization: String,
    val email: String,
    val category: InquiryCategory,
    val subject: String,
    val message: String
)

interface CorporateContactGateway {
    suspend fun submitInquiry(payload: ContactSubmissionPayload): Result<String>
}

class HttpsCorporateContactService : CorporateContactGateway {

    override suspend fun submitInquiry(payload: ContactSubmissionPayload): Result<String> =
        withContext(Dispatchers.IO) {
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

                val jsonPayload = JSONObject().apply {
                    put("fullName", payload.fullName)
                    put("company", payload.organization)
                    put("email", payload.email)
                    put("country", "International")
                    put("enquiryType", payload.category.apiCategory)
                    put("category", payload.category.displayName)
                    put("subject", payload.subject)
                    put("message", payload.message)
                    put("formStartedAt", System.currentTimeMillis() - 5_000)
                }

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
                    val referenceId = runCatching {
                        JSONObject(responseText).optString("referenceId", "").trim()
                    }.getOrDefault("")
                    if (referenceId.isEmpty()) {
                        Result.failure(
                            IllegalStateException("Server did not return a verified confirmation reference.")
                        )
                    } else {
                        Result.success(referenceId)
                    }
                } else {
                    val serverMsg = runCatching {
                        JSONObject(responseText).optString("error", "").trim()
                    }.getOrDefault("").ifEmpty {
                        "Online service returned HTTP $statusCode."
                    }
                    Result.failure(IllegalStateException(serverMsg))
                }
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
}
