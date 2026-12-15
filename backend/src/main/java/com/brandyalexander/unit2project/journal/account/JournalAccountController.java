package com.brandyalexander.unit2project.journal.account;

import org.springframework.http.ResponseEntity;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.security.Principal;

@RestController
@RequestMapping("/api/journal-account")
class JournalAccountController {

    @GetMapping
    ResponseEntity<JournalAccountResponse> currentAccount(Principal principal) {
        if (principal == null) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(new JournalAccountResponse(principal.getName()));
    }

    @GetMapping("/csrf")
    JournalCsrfResponse csrf(CsrfToken token) {
        return new JournalCsrfResponse(token.getHeaderName(), token.getToken());
    }

    public record JournalAccountResponse(String loginName) {
    }

    public record JournalCsrfResponse(String headerName, String token) {
    }
}
