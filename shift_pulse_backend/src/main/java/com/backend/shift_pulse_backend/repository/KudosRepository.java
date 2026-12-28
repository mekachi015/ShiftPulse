package com.backend.shift_pulse_backend.repository;

import com.backend.shift_pulse_backend.entity.Kudos;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface KudosRepository extends JpaRepository<Kudos, Long> {
}
