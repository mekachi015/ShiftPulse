package com.backend.shift_pulse_backend.controller;

import com.backend.shift_pulse_backend.entity.User;
import com.backend.shift_pulse_backend.enums.StaffRole;
import com.backend.shift_pulse_backend.repository.UserRepository;
import com.backend.shift_pulse_backend.service.jwtService;
import io.jsonwebtoken.JwtException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController
@RequestMapping("api/auth")
public class AuthController {

    record FirstLogin(String name, String surname, String employeeNumber) {}
    record Activate(String setupToken, String email, String password, StaffRole staffRole) {}
    record Login(String email, String password) {}

    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final jwtService jwt;

    public AuthController(UserRepository users, PasswordEncoder encoder, jwtService jwt) {
        this.users = users;
        this.encoder = encoder;
        this.jwt = jwt;
    }

    @PostMapping("/first-login")
    public Map<String, String> firstLogin(@RequestBody FirstLogin req) {
        User user = users.findByEmployeeNumber(req.employeeNumber())
                .filter(u -> !u.isActivated()
                        && u.getName().equalsIgnoreCase(req.name())
                        && u.getSurname().equalsIgnoreCase(req.surname()))
                .orElseThrow(() -> unauthorized());
        return Map.of("setupToken", jwt.generateSetupToken(user.getEmployeeNumber()));

        //Implement a feature where i recieve an email upon succeful input of these elemnents
    }

    @PostMapping("/activate")
    public Map<String, String> activate(@RequestBody Activate req) {
        String employeeNumber;
        try {
            employeeNumber = jwt.extractSetupEmployeeNumber(req.setupToken());
        } catch (JwtException | IllegalArgumentException e) {
            throw unauthorized();
        }
        User user = users.findByEmployeeNumber(employeeNumber)
                .filter(u -> !u.isActivated())
                .orElseThrow(() -> unauthorized());

        if (req.email() == null || !req.email().contains("@")
                || req.password() == null || req.password().length() < 8
                || req.staffRole() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Enter a valid email, password of at least 8 characters, and staff role");
        }
        String email = req.email().trim().toLowerCase();
        if (users.findByEmail(email).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already in use");
        }

        user.setEmail(email);
        user.setPassword(encoder.encode(req.password()));
        user.setStaffRole(req.staffRole());
        user.setActivated(true);
        users.save(user);
        return Map.of("message", "Account activated. Please log in.");
    }

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Login req) {
        if (req.email() == null || req.password() == null) throw unauthorized();
        User user = users.findByEmail(req.email().trim().toLowerCase())
                .filter(u -> u.isActivated() && u.getStaffRole() != null
                        && encoder.matches(req.password(), u.getPassword()))
                .orElseThrow(() -> unauthorized());

        var details = org.springframework.security.core.userdetails.User
                .withUsername(user.getEmail()).password(user.getPassword()).roles("USER").build();
        return Map.of("token", jwt.generateToken(details),
                            "name", user.getName(),
                            "surname", user.getSurname(),
                            "staffRole", user.getStaffRole().name());    }

    private ResponseStatusException unauthorized() {
        return new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid details");
    }
}
