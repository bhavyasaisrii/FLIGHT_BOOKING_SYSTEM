package com.skybook;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Main application class for SkyBook Flight Booking System
 * Converted from React/TypeScript to Java Spring Boot
 */
@SpringBootApplication
public class FlightBookingApplication {

    public static void main(String[] args) {
        SpringApplication.run(FlightBookingApplication.class, args);
        System.out.println("╔═══════════════════════════════════════════════════╗");
        System.out.println("║   SkyBook Flight Booking System Started!         ║");
        System.out.println("║   Application: http://localhost:8080              ║");
        System.out.println("║   H2 Console: http://localhost:8080/h2-console    ║");
        System.out.println("╚═══════════════════════════════════════════════════╝");
    }

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                        .allowedOrigins("*")
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                        .allowedHeaders("*");
            }
        };
    }
}
