package com.examly.springapp.controller;

import com.examly.springapp.model.Alumni;
import com.examly.springapp.service.AlumniService;

import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/alumni")
@Validated  // Add this annotation to enable method validation
public class AlumniController {

    private final AlumniService alumniService;

    @Autowired
    public AlumniController(AlumniService alumniService) {
        this.alumniService = alumniService;
    }

    @GetMapping("/getall")
    public ResponseEntity<List<Alumni>> getAllAlumni() {
        List<Alumni> alumniList = alumniService.getAllAlumni();
        return new ResponseEntity<>(alumniList, HttpStatus.OK);
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getAlumniById(@PathVariable Long id) {
        Alumni alumni = alumniService.getAlumniById(id);
        if (alumni == null) {
            Map<String, String> response = new HashMap<>();
            response.put("message", "Alumni with ID " + id + " not found");
            return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
        }
        return new ResponseEntity<>(alumni, HttpStatus.OK);
    }

    @PostMapping("/add")
    public ResponseEntity<?> createAlumni(@Valid @RequestBody Alumni alumni) {
        Alumni createdAlumni = alumniService.createAlumni(alumni);
        return new ResponseEntity<>(createdAlumni, HttpStatus.CREATED);
    }

  @GetMapping("/get/search")
public ResponseEntity<List<Alumni>> searchAlumni(
@RequestParam(required = false) String query,
@RequestParam(required = false) Integer startYear,
@RequestParam(required = false) Integer endYear,
@RequestParam(required = false) Boolean availableForMentorship) {
List<Alumni> result = alumniService.searchAlumni(query, startYear, endYear, availableForMentorship);
return new ResponseEntity<>(result, HttpStatus.OK);
}

@ExceptionHandler(MethodArgumentNotValidException.class)
@ResponseStatus(HttpStatus.BAD_REQUEST)
public ResponseEntity<Map<String, String>> handleValidationExceptions(MethodArgumentNotValidException ex) {
Map<String, String> errors = new HashMap<>();
ex.getBindingResult().getFieldErrors().forEach(error -> {
errors.put("message", error.getDefaultMessage());
});
return new ResponseEntity<>(errors, HttpStatus.BAD_REQUEST);
}
}