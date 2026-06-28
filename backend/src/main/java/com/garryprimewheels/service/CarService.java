package com.garryprimewheels.service;

import com.garryprimewheels.entity.Car;
import com.garryprimewheels.repository.CarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CarService {
    
    @Autowired
    private CarRepository carRepository;
    
    public List<Car> getAllCars() {
        return carRepository.findAll();
    }
    
    public List<Car> getAvailableCars() {
        return carRepository.findByAvailableTrue();
    }
    
    public Car getCarById(Long id) {
        return carRepository.findById(id).orElse(null);
    }
    
    public List<Car> getCarsByCondition(String condition) {
        return carRepository.findByCondition(condition);
    }
    
    public List<Car> getCarsByBrand(String brand) {
        return carRepository.findByBrand(brand);
    }
    
    public List<Car> searchCars(String keyword) {
        return carRepository.searchCars(keyword);
    }
    
    public Car createCar(Car car) {
        return carRepository.save(car);
    }
    
    public Car updateCar(Long id, Car carDetails) {
        Car car = carRepository.findById(id).orElse(null);
        if (car != null) {
            car.setBrand(carDetails.getBrand());
            car.setModel(carDetails.getModel());
            car.setVariant(carDetails.getVariant());
            car.setYear(carDetails.getYear());
            car.setFuelType(carDetails.getFuelType());
            car.setTransmission(carDetails.getTransmission());
            car.setMileage(carDetails.getMileage());
            car.setKmDriven(carDetails.getKmDriven());
            car.setCondition(carDetails.getCondition());
            car.setPrice(carDetails.getPrice());
            car.setColor(carDetails.getColor());
            car.setDescription(carDetails.getDescription());
            car.setImageUrl(carDetails.getImageUrl());
            car.setAvailable(carDetails.getAvailable());
            car.setRegistrationNumber(carDetails.getRegistrationNumber());
            return carRepository.save(car);
        }
        return null;
    }
    
    public void deleteCar(Long id) {
        carRepository.deleteById(id);
    }
}
