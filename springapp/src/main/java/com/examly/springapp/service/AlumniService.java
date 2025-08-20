package com.examly.springapp.service;

import com.examly.springapp.model.Alumni;
import com.examly.springapp.repository.AlumniRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AlumniService {

    private final AlumniRepository alumniRepository;

    @Autowired
    public AlumniService(AlumniRepository alumniRepository) {
        this.alumniRepository = alumniRepository;
    }

    public List<Alumni> getAllAlumni() {
        return alumniRepository.findAll();
    }

    public Alumni getAlumniById(Long id) {
        return alumniRepository.findById(id).orElse(null);
    }

    public Alumni createAlumni(Alumni alumni) {
        return alumniRepository.save(alumni);
    }

    public List<Alumni> searchAlumni(String query, Integer startYear, Integer endYear, Boolean availableForMentorship) {
        if (query == null && startYear == null && endYear == null && availableForMentorship == null) {
            return getAllAlumni();
        }
        
        return alumniRepository.findBySkillsContainingAndGraduationYearBetweenAndAvailableForMentorship(
                query != null ? query : "",
                startYear != null ? startYear : 1900,
                endYear != null ? endYear : 2100,
                availableForMentorship != null ? availableForMentorship : null
        );
    }
}