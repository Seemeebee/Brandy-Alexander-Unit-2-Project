package com.brandyalexander.unit2project.journal;

import com.brandyalexander.unit2project.journal.account.JournalAccountRepo;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/mood-entries")
public class MoodEntryController {

    private final MoodEntryRepo entries;

    private final JournalAccountRepo accounts;

    public MoodEntryController(MoodEntryRepo entries, JournalAccountRepo accounts) {
        this.entries = entries;
        this.accounts = accounts;
    }

    @GetMapping
    public ResponseEntity<List<MoodEntry>> list(
            Principal principal,
            @RequestParam(name = "date", required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date
    ) {
        if (date != null) {
            return ResponseEntity.ok(entries.findByOwner_LoginNameAndEntryDateAndDeletedAtIsNullOrderByIdDesc(principal.getName(), date));
        }
        return ResponseEntity.ok(entries.findByOwner_LoginNameAndDeletedAtIsNullOrderByEntryDateDescIdDesc(principal.getName()));
    }

    @PostMapping
    public ResponseEntity<MoodEntry> create(Principal principal, @Valid @RequestBody MoodEntryRequest request) {
        var owner = accounts.findByLoginName(principal.getName())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));
        MoodEntry entry = new MoodEntry(request.getMood(), request.getNotes(), LocalDate.now(), owner);
        MoodEntry savedEntry = entries.save(entry);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedEntry);
    }

    @PutMapping("/{id}")
    @Transactional
    public ResponseEntity<MoodEntry> update(Principal principal, @PathVariable Long id, @Valid @RequestBody MoodEntryRequest request) {
        MoodEntry entry = findActiveEntry(id, principal.getName());
        entry.update(request.getMood(), request.getNotes());
        return ResponseEntity.ok(entry);
    }

    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity<Void> delete(Principal principal, @PathVariable Long id) {
        // Keep the row in MySQL while removing the entry from the journal list.
        findActiveEntry(id, principal.getName()).markDeleted();
        return ResponseEntity.noContent().build();
    }

    private MoodEntry findActiveEntry(Long id, String loginName) {
        return entries.findByIdAndOwner_LoginNameAndDeletedAtIsNull(id, loginName)
                .orElseThrow(() ->
                        new ResponseStatusException(HttpStatus.NOT_FOUND, "Mood entry not found"));
    }
}