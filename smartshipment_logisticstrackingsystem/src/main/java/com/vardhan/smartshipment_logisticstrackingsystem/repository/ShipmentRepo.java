package com.vardhan.smartshipment_logisticstrackingsystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.vardhan.smartshipment_logisticstrackingsystem.model.Shipment;



@Repository
public interface ShipmentRepo extends JpaRepository<Shipment,Long>{

	boolean existsByTrackerNumber(String trackingNumber);
	
}