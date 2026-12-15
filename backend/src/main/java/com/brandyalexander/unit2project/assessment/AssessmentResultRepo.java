package com.brandyalexander.unit2project.assessment;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AssessmentResultRepo extends JpaRepository<AssessmentResult, Long> {

    List<AssessmentResult> findAllByOrderByCompletedOnDescIdDesc();
}
