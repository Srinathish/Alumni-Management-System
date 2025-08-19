package com.examly.springapp.repository;

import com.examly.springapp.model.Alumni;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AlumniRepository extends JpaRepository<Alumni, Long> {
    List<Alumni> findBySkillsContainingAndGraduationYearBetweenAndAvailableForMentorship(
            String skills, Integer startYear, Integer endYear, Boolean availableForMentorship);
}