package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.Alumni;
import com.examly.springapp.service.AlumniService;

import java.util.List;

@RestController
@RequestMapping("/alumni")   // <-- Base URL
@CrossOrigin(origins = "*")  // Allow frontend calls
public class AlumniController {

    @Autowired
    private AlumniService alumniService;

    @PostMapping
    public Alumni addAlumni(@RequestBody Alumni alumni) {
        return alumniService.addAlumni(alumni);
    }

    @GetMapping
    public List<Alumni> getAllAlumni() {
        return alumniService.getAllAlumni();
    }
}
