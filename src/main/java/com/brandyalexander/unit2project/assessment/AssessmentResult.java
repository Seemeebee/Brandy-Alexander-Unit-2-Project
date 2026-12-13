package com.brandyalexander.unit2project.assessment;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDate;

@Entity
@Table(name = "assessment_results")
public class AssessmentResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private int score;

    @Column(name = "completed_on", nullable = false)
    private LocalDate completedOn;

    protected AssessmentResult() {
    }

    public AssessmentResult(int score) {
        this.score = score;
        this.completedOn = LocalDate.now();
    }

    public Long getId() {
        return id;
    }

    public int getScore() {
        return score;
    }

    public LocalDate getCompletedOn() {
        return completedOn;
    }
}