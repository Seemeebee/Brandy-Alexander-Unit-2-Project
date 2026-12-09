package com.brandyalexander.unit2project.journal;

import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/mood-entries")
public class MoodEntryController {

    private final MoodEntryRepo entries;

    public MoodEntryController(MoodEntryRepo entries) {
        this.entries = entries;
    }

    @GetMapping
    public List<MoodEntry> list(
            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date
    ) {
        if (date != null) {
            return entries.findByEntryDateAndDeletedAtIsNullOrderByIdDesc(date);
        }
        return entries.findAllByDeletedAtIsNullOrderByEntryDateDescIdDesc();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MoodEntry create(@Valid @RequestBody MoodEntryRequest request) {
        MoodEntry entry = new MoodEntry(request.mood(), request.notes(), LocalDate.now());
        return entries.save(entry);
    }

    @PutMapping("/{id}")
    @Transactional
    public MoodEntry update(@PathVariable Long id, @Valid @RequestBody MoodEntryRequest request) {
        MoodEntry entry = findActiveEntry(id);
        entry.update(request.mood(), request.notes());
        return entry;
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Transactional
    public void delete(@PathVariable Long id) {
        findActiveEntry(id).markDeleted();
    }

    private MoodEntry findActiveEntry(Long id) {
        return entries.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() ->
                        new ResponseStatusException(HttpStatus.NOT_FOUND, "Mood entry not found"));
    }
}