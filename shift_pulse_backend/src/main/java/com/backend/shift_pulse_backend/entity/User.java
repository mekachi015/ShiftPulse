package com.backend.shift_pulse_backend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String surname;

    @Column(name = "employee_number", nullable = false, unique = true)
    private String emplpyeeNumber;

    @Column(nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;
}
