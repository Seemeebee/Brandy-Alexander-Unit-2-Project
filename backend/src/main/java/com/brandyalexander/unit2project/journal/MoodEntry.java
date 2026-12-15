package com.brandyalexander.unit2project.journal;

import com.brandyalexander.unit2project.journal.account.JournalAccount;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.time.LocalDate;
import java.time.Instant;
import java.util.Objects;

@Entity
@Table(name = "mood_entries")
public class MoodEntry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 16)
    private Mood mood;

    @Column(nullable = false, length = 2000)
    private String notes;

    @Column(name = "entry_date", nullable = false, updatable = false)
    private LocalDate entryDate;

    @Column(name = "deleted_at")
    private Instant deletedAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "journal_account_id")
    private JournalAccount owner;

    protected MoodEntry() {
    }

    public MoodEntry(Mood mood, String notes, LocalDate entryDate, JournalAccount owner) {
        update(mood, notes);
        this.entryDate = entryDate;
        this.owner = Objects.requireNonNull(owner);
    }

    public void update(Mood mood, String notes) {
        this.mood = mood;
        this.notes = notes;
    }

    public Long getId() {
        return id;
    }

    public Mood getMood() {
        return mood;
    }

    public String getNotes() {
        return notes;
    }

    public LocalDate getEntryDate() {
        return entryDate;
    }
    public void markDeleted() {
        this.deletedAt = Instant.now();
    }
}
