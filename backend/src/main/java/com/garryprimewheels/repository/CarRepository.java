package com.garryprimewheels.repository;

import com.garryprimewheels.entity.Car;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CarRepository extends JpaRepository<Car, Long> {
    List<Car> findByAvailableTrue();
    List<Car> findByCondition(String condition);
    List<Car> findByBrand(String brand);
    List<Car> findByBrandAndCondition(String brand, String condition);
    
    @Query("SELECT c FROM Car c WHERE c.brand LIKE %:keyword% OR c.model LIKE %:keyword%")
    List<Car> searchCars(String keyword);
}
