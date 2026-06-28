package com.garryprimewheels.service;

import com.garryprimewheels.entity.Order;
import com.garryprimewheels.entity.Payment;
import com.garryprimewheels.repository.OrderRepository;
import com.garryprimewheels.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class PaymentService {
    
    @Autowired
    private PaymentRepository paymentRepository;
    
    @Autowired
    private OrderRepository orderRepository;
    
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }
    
    public List<Payment> getPaymentsByOrder(Long orderId) {
        Order order = orderRepository.findById(orderId).orElse(null);
        if (order != null) {
            return paymentRepository.findByOrder(order);
        }
        return List.of();
    }
    
    public Payment getPaymentById(Long id) {
        return paymentRepository.findById(id).orElse(null);
    }
    
    public Payment createPayment(Payment payment) {
        Order order = orderRepository.findById(payment.getOrder().getId()).orElse(null);
        if (order == null) {
            throw new RuntimeException("Order not found");
        }
        
        payment.setOrder(order);
        payment.setStatus("PENDING");
        
        return paymentRepository.save(payment);
    }
    
    public Payment updatePaymentStatus(Long id, String status) {
        Payment payment = paymentRepository.findById(id).orElse(null);
        if (payment != null) {
            payment.setStatus(status);
            return paymentRepository.save(payment);
        }
        return null;
    }
    
    public Payment updatePaymentWithTransactionId(Long id, String transactionId, String status) {
        Payment payment = paymentRepository.findById(id).orElse(null);
        if (payment != null) {
            payment.setTransactionId(transactionId);
            payment.setStatus(status);
            return paymentRepository.save(payment);
        }
        return null;
    }
    
    public void deletePayment(Long id) {
        paymentRepository.deleteById(id);
    }
}
