package com.brandyalexander.unit2project.journal.account;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "journal_accounts")
public class JournalAccount {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "login_name", nullable = false, unique = true, length = 40)
    private String loginName;

    @Column(name = "password_hash", nullable = false, length = 255)
    private String passwordHash;

    protected JournalAccount() {
    }

    JournalAccount(String loginName, String passwordHash) {
        this.loginName = loginName;
        this.passwordHash = passwordHash;
    }

    void changePasswordHash(String passwordHash) {
        this.passwordHash = passwordHash;
    }
}
