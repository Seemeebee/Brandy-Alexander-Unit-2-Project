package com.brandyalexander.unit2project.journal;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record MoodEntryRequest(
        @NotNull Mood mood,
        @NotBlank @Size(max = 2000) String notes
) {
}