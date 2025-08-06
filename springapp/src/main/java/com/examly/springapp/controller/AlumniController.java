    package com.examly.springapp.controller;

    import com.examly.springapp.model.Alumni;
    import com.examly.springapp.service.AlumniService;
    import jakarta.validation.Valid;
    import org.springframework.beans.factory.annotation.Autowired;
    import org.springframework.http.HttpStatus;
    import org.springframework.http.ResponseEntity;
    import org.springframework.validation.FieldError;
    import org.springframework.web.bind.MethodArgumentNotValidException;
    import org.springframework.web.bind.annotation.*;

    import java.util.*;
    import java.util.stream.Collectors;

    @RestController
    @RequestMapping("/api/alumni")
    public class AlumniController {

        @Autowired
        private AlumniService alumniService;

        // Helper to convert Alumni entity to JSON-ready Map (skills as list)
        private Map<String, Object> mapAlumniResponse(Alumni alumni) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", alumni.getId());
            map.put("name", alumni.getName());
            map.put("graduationYear", alumni.getGraduationYear());
            map.put("currentCompany", alumni.getCurrentCompany());
            map.put("jobTitle", alumni.getJobTitle());
            map.put("skills", alumni.getSkillsList());  // expects List<String>
            map.put("availableForMentorship", alumni.getAvailableForMentorship());
            map.put("email", alumni.getEmail());
            map.put("createdAt", alumni.getCreatedAt() != null ? alumni.getCreatedAt().toString() : null);
            return map;
        }

        @GetMapping
    public List<Map<String, Object>> getAllAlumni() {
    List<Alumni> alumniList = alumniService.getAllAlumni();
    return alumniList.stream().map(this::mapAlumniResponse).collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getAlumniById(@PathVariable Long id) {
    Alumni alumni = alumniService.getAlumniById(id);
    if (alumni == null) {
    return ResponseEntity.status(HttpStatus.NOT_FOUND)
    .body(Map.of("message", "Alumni with ID " + id + " not found"));
    }
    return ResponseEntity.ok(mapAlumniResponse(alumni));
    }

    @PostMapping
    public ResponseEntity<?> createAlumni(@Valid @RequestBody Alumni alumni) {
    Alumni saved = alumniService.createAlumni(alumni);
    return ResponseEntity.status(HttpStatus.CREATED).body(mapAlumniResponse(saved));
    }

    @GetMapping("/search")
    public List<Map<String, Object>> searchAlumni(
    @RequestParam(required = false) String query,
    @RequestParam(required = false) Integer startYear,
    @RequestParam(required = false) Integer endYear,
    @RequestParam(required = false) Boolean mentorshipAvailable) {

    List<Alumni> results = alumniService.searchAlumni(query, startYear, endYear, mentorshipAvailable);
    return results.stream().map(this::mapAlumniResponse).collect(Collectors.toList());
    }

    // Handle validation errors for @Valid annotated request bodies
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public Map<String, String> handleValidationExceptions(MethodArgumentNotValidException ex) {
    // Return first validation error message
    String message = ex.getBindingResult().getAllErrors().stream()
    .map(error -> {
    if (error instanceof FieldError) {
    return "Field " + ((FieldError) error).getField() + " is required";
    }
    return error.getDefaultMessage();
    })
    .findFirst()
    .orElse("Validation error");
    return Map.of("message", message);
    }
    }