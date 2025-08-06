package com.examly.springapp.repository;

import com.examly.springapp.model.Alumni;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AlumniRepository extends JpaRepository<Alumni, Long> {

    // Find by skills contains AND graduation year range AND mentorship filter
    List<Alumni> findBySkillsContainingIgnoreCaseAndGraduationYearBetweenAndAvailableForMentorship(
            String skills, Integer startYear, Integer endYear, Boolean mentorship);

    // Find by name contains AND graduation year range
    List<Alumni> findByNameContainingIgnoreCaseAndGraduationYearBetween(
            String name, Integer startYear, Integer endYear);

    // Find by graduation year range only
    List<Alumni> findByGraduationYearBetween(Integer startYear, Integer endYear);
}
