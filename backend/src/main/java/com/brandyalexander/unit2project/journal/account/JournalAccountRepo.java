package com.brandyalexander.unit2project.journal.account;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface JournalAccountRepo extends JpaRepository<JournalAccount, Long> {

    Optional<JournalAccount> findByLoginName(String loginName);
}
