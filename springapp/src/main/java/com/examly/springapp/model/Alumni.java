package com.examly.springapp.model;

import java.time.LocalDateTime;
import java.util.List;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Alumni {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private Integer graduationYear;
    private String currentCompany;
    private String jobTitle;
    private Boolean availableForMentorship;
    private String email;

    @ElementCollection
    private List<String> skills;

    private LocalDateTime createdAt = LocalDateTime.now();

    public Alumni() {}

    public Alumni(String name, Integer graduationYear, String currentCompany, String jobTitle,
                  Boolean availableForMentorship, String email, List<String> skills) {
        this.name = name;
        this.graduationYear = graduationYear;
        this.currentCompany = currentCompany;
        this.jobTitle = jobTitle;
        this.availableForMentorship = availableForMentorship;
        this.email = email;
        this.skills = skills;
        this.createdAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Integer getGraduationYear() { return graduationYear; }
    public void setGraduationYear(Integer graduationYear) { this.graduationYear = graduationYear; }

    public String getCurrentCompany() { return currentCompany; }
    public void setCurrentCompany(String currentCompany) { this.currentCompany = currentCompany; }

    public String getJobTitle() { return jobTitle; }
    public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }

    public Boolean getAvailableForMentorship() { return availableForMentorship; }
    public void setAvailableForMentorship(Boolean availableForMentorship) { this.availableForMentorship = availableForMentorship; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public List<String> getSkills() { return skills; }
    public void setSkills(List<String> skills) { this.skills = skills; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
