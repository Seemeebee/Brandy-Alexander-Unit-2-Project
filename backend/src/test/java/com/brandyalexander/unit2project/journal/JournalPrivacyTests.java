package com.brandyalexander.unit2project.journal;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import tools.jackson.databind.ObjectMapper;

import java.net.CookieManager;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest(
        webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
        properties = {
            "spring.datasource.url=jdbc:h2:mem:journal_privacy",
            "spring.datasource.username=sa",
            "spring.datasource.password=",
            "spring.jpa.hibernate.ddl-auto=create-drop",
            "JOURNAL_OWNER_USERNAME=journal-owner",
            "JOURNAL_OWNER_PASSWORD=test-password-only"
        }
)
class JournalPrivacyTests {

    private static final String ACCOUNT = "/api/journal-account";
    private static final String JOURNAL = "/api/mood-entries";
    private static final String PASSWORD = "test-password-only";
    private static final String ENTRY = "{\"mood\":\"CALM\",\"notes\":\"Owner's test note\"}";

    @LocalServerPort
    private int port;

    private final ObjectMapper json = new ObjectMapper();

    @Test
    void onlyTheConfiguredOwnerCanUseTheJournal() throws Exception {
        HttpClient guest = newClient();
        assertEquals(401, get(guest, JOURNAL).statusCode());
        assertEquals(401, change(guest, "POST", JOURNAL, ENTRY, "application/json").statusCode());

        HttpClient other = newClient();
        assertEquals(401, signIn(other, "another-user", PASSWORD).statusCode());
        assertEquals(401, signIn(other, "journal-owner", "wrong-password").statusCode());

        HttpClient owner = newClient();
        assertEquals(204, signIn(owner, "journal-owner", PASSWORD).statusCode());
        assertEquals(403, change(owner, "POST", ACCOUNT + "/register", "{}", "application/json").statusCode());

        HttpResponse<String> created = change(owner, "POST", JOURNAL, ENTRY, "application/json");
        assertEquals(201, created.statusCode());
        String entryPath = JOURNAL + "/" + json.readTree(created.body()).get("id").asLong();
        String date = json.readTree(created.body()).get("entryDate").asText();
        assertTrue(get(owner, JOURNAL + "?date=" + date).body().contains("Owner's test note"));
        assertEquals(401, get(other, JOURNAL).statusCode());
        assertEquals(401, change(other, "PUT", entryPath, ENTRY, "application/json").statusCode());
        assertEquals(401, change(other, "DELETE", entryPath, "", "application/json").statusCode());

        HttpRequest missingCsrf = HttpRequest.newBuilder(url(entryPath)).DELETE().build();
        assertEquals(403, owner.send(missingCsrf, HttpResponse.BodyHandlers.ofString()).statusCode());
        assertEquals(204, change(owner, "DELETE", entryPath, "", "application/json").statusCode());
        assertFalse(get(owner, JOURNAL).body().contains("Owner's test note"));
        assertEquals(204, change(owner, "POST", ACCOUNT + "/logout", "", "application/json").statusCode());
        assertEquals(401, get(owner, JOURNAL).statusCode());
    }

    private HttpResponse<String> signIn(HttpClient client, String username, String password) throws Exception {
        String credentials = "username=" + username + "&password=" + password;
        return change(client, "POST", ACCOUNT + "/login", credentials, "application/x-www-form-urlencoded");
    }

    private static HttpClient newClient() {
        return HttpClient.newBuilder().cookieHandler(new CookieManager()).build();
    }

    private HttpResponse<String> get(HttpClient client, String path) throws Exception {
        return client.send(HttpRequest.newBuilder(url(path)).GET().build(), HttpResponse.BodyHandlers.ofString());
    }

    private HttpResponse<String> change(HttpClient client, String method, String path, String body, String type)
            throws Exception {
        HttpResponse<String> csrf = get(client, ACCOUNT + "/csrf");
        assertEquals(200, csrf.statusCode());
        var token = json.readTree(csrf.body());
        HttpRequest request = HttpRequest.newBuilder(url(path))
                .header(token.get("headerName").asText(), token.get("token").asText())
                .header("Content-Type", type)
                .method(method, HttpRequest.BodyPublishers.ofString(body))
                .build();
        return client.send(request, HttpResponse.BodyHandlers.ofString());
    }

    private URI url(String path) {
        return URI.create("http://127.0.0.1:" + port + path);
    }
}
