package com.backend.shift_pulse_backend;

import com.backend.shift_pulse_backend.config.SecurityConfig;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Import;

@Import(SecurityConfig.class)
@SpringBootApplication
public class ShiftPulseBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(ShiftPulseBackendApplication.class, args);
	}

}
