package com.garryprimewheels.controller;

import com.garryprimewheels.entity.VipNumber;
import com.garryprimewheels.service.VipNumberService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vip-numbers")
@CrossOrigin(origins = "*")
public class VipNumberController {
    
    @Autowired
    private VipNumberService vipNumberService;
    
    @GetMapping
    public ResponseEntity<List<VipNumber>> getAllVipNumbers() {
        return ResponseEntity.ok(vipNumberService.getAllVipNumbers());
    }
    
    @GetMapping("/available")
    public ResponseEntity<List<VipNumber>> getAvailableVipNumbers() {
        return ResponseEntity.ok(vipNumberService.getAvailableVipNumbers());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<VipNumber> getVipNumberById(@PathVariable Long id) {
        VipNumber vipNumber = vipNumberService.getVipNumberById(id);
        if (vipNumber != null) {
            return ResponseEntity.ok(vipNumber);
        }
        return ResponseEntity.notFound().build();
    }
    
    @GetMapping("/series/{series}")
    public ResponseEntity<List<VipNumber>> getVipNumbersBySeries(@PathVariable String series) {
        return ResponseEntity.ok(vipNumberService.getVipNumbersBySeries(series));
    }
    
    @PostMapping
    public ResponseEntity<VipNumber> createVipNumber(@RequestBody VipNumber vipNumber) {
        return ResponseEntity.ok(vipNumberService.createVipNumber(vipNumber));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<VipNumber> updateVipNumber(@PathVariable Long id, @RequestBody VipNumber vipNumber) {
        VipNumber updatedVipNumber = vipNumberService.updateVipNumber(id, vipNumber);
        if (updatedVipNumber != null) {
            return ResponseEntity.ok(updatedVipNumber);
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVipNumber(@PathVariable Long id) {
        vipNumberService.deleteVipNumber(id);
        return ResponseEntity.ok().build();
    }
}
