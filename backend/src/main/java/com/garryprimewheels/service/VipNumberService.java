package com.garryprimewheels.service;

import com.garryprimewheels.entity.VipNumber;
import com.garryprimewheels.repository.VipNumberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VipNumberService {
    
    @Autowired
    private VipNumberRepository vipNumberRepository;
    
    public List<VipNumber> getAllVipNumbers() {
        return vipNumberRepository.findAll();
    }
    
    public List<VipNumber> getAvailableVipNumbers() {
        return vipNumberRepository.findByAvailableTrue();
    }
    
    public VipNumber getVipNumberById(Long id) {
        return vipNumberRepository.findById(id).orElse(null);
    }
    
    public List<VipNumber> getVipNumbersBySeries(String series) {
        return vipNumberRepository.findBySeries(series);
    }
    
    public VipNumber createVipNumber(VipNumber vipNumber) {
        return vipNumberRepository.save(vipNumber);
    }
    
    public VipNumber updateVipNumber(Long id, VipNumber vipNumberDetails) {
        VipNumber vipNumber = vipNumberRepository.findById(id).orElse(null);
        if (vipNumber != null) {
            vipNumber.setNumber(vipNumberDetails.getNumber());
            vipNumber.setSeries(vipNumberDetails.getSeries());
            vipNumber.setPrice(vipNumberDetails.getPrice());
            vipNumber.setDescription(vipNumberDetails.getDescription());
            vipNumber.setAvailable(vipNumberDetails.getAvailable());
            vipNumber.setCategory(vipNumberDetails.getCategory());
            return vipNumberRepository.save(vipNumber);
        }
        return null;
    }
    
    public void deleteVipNumber(Long id) {
        vipNumberRepository.deleteById(id);
    }
}
