package com.garryprimewheels.service;

import com.garryprimewheels.entity.Car;
import com.garryprimewheels.entity.Order;
import com.garryprimewheels.entity.User;
import com.garryprimewheels.entity.VipNumber;
import com.garryprimewheels.repository.CarRepository;
import com.garryprimewheels.repository.OrderRepository;
import com.garryprimewheels.repository.UserRepository;
import com.garryprimewheels.repository.VipNumberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class OrderService {
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private CarRepository carRepository;
    
    @Autowired
    private VipNumberRepository vipNumberRepository;
    
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
    
    public List<Order> getOrdersByUser(Long userId) {
        User user = userRepository.findById(userId).orElse(null);
        if (user != null) {
            return orderRepository.findByUserOrderByCreatedAtDesc(user);
        }
        return List.of();
    }
    
    public Order getOrderById(Long id) {
        return orderRepository.findById(id).orElse(null);
    }
    
    public Order createOrder(Order order) {
        User user = userRepository.findById(order.getUser().getId()).orElse(null);
        if (user == null) {
            throw new RuntimeException("User not found");
        }
        
        order.setUser(user);
        order.setStatus("PENDING");
        
        // If it's a car order, mark car as unavailable
        if ("CAR".equals(order.getOrderType()) && order.getCarId() != null) {
            Car car = carRepository.findById(order.getCarId()).orElse(null);
            if (car != null) {
                car.setAvailable(false);
                carRepository.save(car);
            }
        }
        
        // If it's a VIP number order, mark number as unavailable
        if ("VIP_NUMBER".equals(order.getOrderType()) && order.getVipNumberId() != null) {
            VipNumber vipNumber = vipNumberRepository.findById(order.getVipNumberId()).orElse(null);
            if (vipNumber != null) {
                vipNumber.setAvailable(false);
                vipNumberRepository.save(vipNumber);
            }
        }
        
        return orderRepository.save(order);
    }
    
    public Order updateOrderStatus(Long id, String status) {
        Order order = orderRepository.findById(id).orElse(null);
        if (order != null) {
            order.setStatus(status);
            return orderRepository.save(order);
        }
        return null;
    }
    
    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }
}
