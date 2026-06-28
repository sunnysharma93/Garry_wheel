package com.garryprimewheels.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "cars")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Car {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String brand;
    
    @Column(nullable = false)
    private String model;
    
    private String variant;
    
    @Column(nullable = false)
    private Integer year;
    
    @Column(nullable = false)
    private String fuelType; // PETROL, DIESEL, ELECTRIC, CNG, HYBRID
    
    @Column(nullable = false)
    private String transmission; // MANUAL, AUTOMATIC
    
    private Integer mileage;
    
    private Integer kmDriven;
    
    @Column(nullable = false)
    private String condition; // NEW, USED
    
    @Column(nullable = false)
    private BigDecimal price;
    
    private String color;
    
    @Column(length = 1000)
    private String description;
    
    private String imageUrl;
    
    @Column(nullable = false)
    private Boolean available = true;
    
    private String registrationNumber;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
