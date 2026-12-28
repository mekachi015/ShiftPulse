package com.backend.shift_pulse_backend.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "issues")
public class Issue {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private Long id;

    @Column(nullable = false)
    private String category; // Equipment, cctv

    @Column (nullable = false)
    private String title;

    @Column (columnDefinition = "TEXT", nullable = false)
    private String description;

    @Column (name = "post_anonymously", nullable = false)
    private boolean postAnonymous;

    @Column(name = "created_At", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
    }
}
