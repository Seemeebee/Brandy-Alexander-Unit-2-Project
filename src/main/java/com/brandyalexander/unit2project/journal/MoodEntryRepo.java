package com.brandyalexander.unit2project.journal;

import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface MoodEntryRepo extends JpaRepository<MoodEntry, Long> {

    List<MoodEntry> findAllByDeletedAtIsNullOrderByEntryDateDescIdDesc();

    List<MoodEntry> findByEntryDateAndDeletedAtIsNullOrderByIdDesc(LocalDate entryDate);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<MoodEntry> findByIdAndDeletedAtIsNull(Long id);
}