package com.brandyalexander.unit2project.journal.account;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.crypto.password.Pbkdf2PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;

import java.util.Locale;

@Configuration
@EnableWebSecurity
class JournalSecurity {

    @Bean
    SecurityFilterChain journalFilterChain(HttpSecurity http) throws Exception {
        return http
                .securityMatcher("/api/mood-entries", "/api/mood-entries/**",
                        "/api/journal-account", "/api/journal-account/**")
                .authorizeHttpRequests(requests -> requests
                        .requestMatchers(HttpMethod.GET,
                                "/api/journal-account", "/api/journal-account/csrf").permitAll()
                        .requestMatchers(HttpMethod.POST, "/api/journal-account/login").permitAll()
                        .requestMatchers("/api/journal-account/register").denyAll()
                        .anyRequest().authenticated())
                .requestCache(cache -> cache.disable())
                .exceptionHandling(errors -> errors
                        .authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)))
                .formLogin(login -> login
                        .loginProcessingUrl("/api/journal-account/login")
                        .successHandler((request, response, authentication) -> response.setStatus(204))
                        .failureHandler((request, response, failure) -> response.setStatus(401)))
                .logout(logout -> logout
                        .logoutUrl("/api/journal-account/logout")
                        .logoutSuccessHandler((request, response, authentication) -> response.setStatus(204)))
                .build();
    }

    @Bean
    PasswordEncoder journalPasswordEncoder() {
        return Pbkdf2PasswordEncoder.defaultsForSpringSecurity_v5_8();
    }

    @Bean
    JournalOwner journalOwner(
            @Value("${JOURNAL_OWNER_USERNAME:}") String configuredUsername,
            @Value("${JOURNAL_OWNER_PASSWORD:}") String password,
            PasswordEncoder passwords
    ) {
        String username = configuredUsername.strip().toLowerCase(Locale.ROOT);
        if (username.isEmpty() && password.isEmpty()) {
            return new JournalOwner("", "");
        }
        if (!username.matches("[a-z0-9_-]{3,40}")
                || password.isBlank() || password.length() < 12 || password.length() > 128) {
            throw new IllegalStateException("Set a journal username of 3–40 allowed characters and a password of 12–128 characters.");
        }
        return new JournalOwner(username, passwords.encode(password));
    }

    @Bean
    ApplicationRunner saveJournalOwner(JournalOwner owner, JournalAccountRepo accounts) {
        return args -> {
            if (!owner.username().isEmpty()) {
                JournalAccount account = accounts.findByLoginName(owner.username())
                        .orElseGet(() -> new JournalAccount(owner.username(), owner.passwordHash()));
                account.changePasswordHash(owner.passwordHash());
                accounts.save(account);
            }
        };
    }

    @Bean
    UserDetailsService journalUsers(JournalOwner owner) {
        return submittedName -> {
            if (owner.username().isEmpty() || !owner.username().equalsIgnoreCase(submittedName)) {
                throw new UsernameNotFoundException("Invalid sign-in");
            }
            return User.withUsername(owner.username())
                    .password(owner.passwordHash())
                    .roles("JOURNAL_USER")
                    .build();
        };
    }

    record JournalOwner(String username, String passwordHash) {
    }
}
