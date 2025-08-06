package com.examly.springapp.service;

import com.examly.springapp.model.Alumni;
import com.examly.springapp.repository.AlumniRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AlumniService {

    @Autowired
    private AlumniRepository alumniRepository;

    public List<Alumni> getAllAlumni() {
        return alumniRepository.findAll();
    }

    public Alumni getAlumniById(Long id) {
        return alumniRepository.findById(id).orElse(null);
    }

    public Alumni createAlumni(Alumni alumni) {
        return alumniRepository.save(alumni);
    }

    public List<Alumni> searchAlumni(String query, Integer startYear, Integer endYear, Boolean mentorship) {
        // Use default year range if null
        if (startYear == null) startYear = 1900;
        if (endYear == null) endYear = 3000;

        if (query != null && mentorship != null) {
            return alumniRepository.findBySkillsContainingIgnoreCaseAndGraduationYearBetweenAndAvailableForMentorship(
                    query, startYear, endYear, mentorship);
        } else if (query != null) {
            return alumniRepository.findByNameContainingIgnoreCaseAndGraduationYearBetween(
                    query, startYear, endYear);
        } else {
            return alumniRepository.findByGraduationYearBetween(startYear, endYear);
        }
    }
}
