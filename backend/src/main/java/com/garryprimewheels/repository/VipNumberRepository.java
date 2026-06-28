package com.garryprimewheels.repository;

import com.garryprimewheels.entity.VipNumber;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface VipNumberRepository extends JpaRepository<VipNumber, Long> {
    List<VipNumber> findByAvailableTrue();
    List<VipNumber> findBySeries(String series);
    Optional<VipNumber> findByNumber(String number);
    boolean existsByNumber(String number);
}
