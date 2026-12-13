package com.brandyalexander.unit2project.assessment;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/assessment-results")
public class AssessmentResultController {

    private final AssessmentResultRepo results;

    public AssessmentResultController(AssessmentResultRepo results) {
        this.results = results;
    }

    @GetMapping
    public ResponseEntity<List<AssessmentResult>> list() {
        return ResponseEntity.ok(results.findAllByOrderByCompletedOnDescIdDesc());
    }

    @PostMapping
    public ResponseEntity<AssessmentResult> save(@Valid @RequestBody AssessmentResultRequest request) {
        AssessmentResult savedResult = results.save(new AssessmentResult(request.getScore()));
        return ResponseEntity.status(HttpStatus.CREATED).body(savedResult);
    }
}