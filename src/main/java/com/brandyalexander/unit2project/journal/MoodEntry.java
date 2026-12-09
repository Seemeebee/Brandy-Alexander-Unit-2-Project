package com.brandyalexander.unit2project.journal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDate;
import java.time.Instant;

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

    protected MoodEntry() {
    }

    public MoodEntry(Mood mood, String notes, LocalDate entryDate) {
        update(mood, notes);
        this.entryDate = entryDate;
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