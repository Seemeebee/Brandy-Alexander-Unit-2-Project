package com.brandyalexander.unit2project.journal;

import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface MoodEntryRepo extends JpaRepository<MoodEntry, Long> {

    List<MoodEntry> findByOwner_LoginNameAndDeletedAtIsNullOrderByEntryDateDescIdDesc(String loginName);

    List<MoodEntry> findByOwner_LoginNameAndEntryDateAndDeletedAtIsNullOrderByIdDesc(String loginName, LocalDate entryDate);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<MoodEntry> findByIdAndOwner_LoginNameAndDeletedAtIsNull(Long id, String loginName);
}
