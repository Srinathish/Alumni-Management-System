package com.examly.springapp.model;

import jakarta.validation.constraints.*;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

public class Alumni {

    private Long id;

    @NotBlank(message = "Field name is required")
    private String name;

    @NotNull(message = "Graduation year is required")
    private Integer graduationYear;

    private String currentCompany;

    private String jobTitle;

    private String skills; // stored as comma-separated string

    @Email(message = "Invalid email format")
    @NotBlank(message = "Field email is required")
    private String email;

    private Boolean availableForMentorship;

    private LocalDateTime createdAt;

   // Getters and Setters

public Long getId() {
return id;
}

public void setId(Long id) {
this.id = id;
}

public String getName() {
return name;
}

public void setName(String name) {
this.name = name;
}

public Integer getGraduationYear() {
return graduationYear;
}

public void setGraduationYear(Integer graduationYear) {
this.graduationYear = graduationYear;
}

public String getCurrentCompany() {
return currentCompany;
}

public void setCurrentCompany(String currentCompany) {
this.currentCompany = currentCompany;
}

public String getJobTitle() {
return jobTitle;
}

public void setJobTitle(String jobTitle) {
this.jobTitle = jobTitle;
}

public String getSkills() {
return skills;
}

public void setSkills(String skills) {
this.skills = skills;
}

public String getEmail() {
return email;
}

public void setEmail(String email) {
this.email = email;
}

public Boolean getAvailableForMentorship() {
return availableForMentorship;
}

public void setAvailableForMentorship(Boolean availableForMentorship) {
this.availableForMentorship = availableForMentorship;
}

public LocalDateTime getCreatedAt() {
return createdAt;
}

public void setCreatedAt(LocalDateTime createdAt) {
this.createdAt = createdAt;
}

// Helper to get skills as List<String>
public List<String> getSkillsList() {
if (skills == null || skills.isEmpty()) return Collections.emptyList();
return Arrays.stream(skills.split(","))
.map(String::trim)
.collect(Collectors.toList());
}
}