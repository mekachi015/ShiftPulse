package com.backend.shift_pulse_backend.controller;

import com.backend.shift_pulse_backend.entity.Kudos;
import com.backend.shift_pulse_backend.service.KudosService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("api/kudos")
public class KudosController {

    @Autowired
    private KudosService kudosService;

    //creates kudos
    @PostMapping
    public ResponseEntity<?> giveKudos(@RequestBody Kudos kudos) {
        try {
            Kudos created = kudosService.createKudos(kudos);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    //get all kudos in the table
    @GetMapping
    public ResponseEntity<?> getAllKudos() {
        try {
            return ResponseEntity.ok(kudosService.getAllKudos());
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getKudosById(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(kudosService.getKudosById(id));
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteKudos(@PathVariable Long id) {
        try {
            kudosService.deletKudos(id);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Kudos deleted successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }
}
