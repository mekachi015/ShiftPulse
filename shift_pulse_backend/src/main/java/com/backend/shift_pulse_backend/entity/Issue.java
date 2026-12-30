package com.backend.shift_pulse_backend.entity;

import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "issues")
@Getter
@Setter
public class Issue {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    @JsonAlias()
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
