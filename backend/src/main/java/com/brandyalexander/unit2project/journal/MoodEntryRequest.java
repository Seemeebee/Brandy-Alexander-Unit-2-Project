package com.brandyalexander.unit2project.journal;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class MoodEntryRequest {

    @NotNull(message = "Choose a mood.")
    private Mood mood;

    @NotBlank(message = "Enter a journal note.")
    @Size(max = 2000, message = "Keep your journal note to 2,000 characters or fewer.")
    private String notes;

    public Mood getMood() {
        return mood;
    }

    public void setMood(Mood mood) {
        this.mood = mood;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }
}
