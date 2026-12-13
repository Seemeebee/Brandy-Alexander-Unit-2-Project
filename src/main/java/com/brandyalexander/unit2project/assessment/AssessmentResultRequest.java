package com.brandyalexander.unit2project.assessment;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class AssessmentResultRequest {

    @NotNull(message = "An assessment score is required.")
    @Min(0)
    @Max(30)
    private Integer score;

    public Integer getScore() {
        return score;
    }

    public void setScore(Integer score) {
        this.score = score;
    }
}