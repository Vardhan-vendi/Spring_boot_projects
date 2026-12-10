package com.vardhan.smartshipment_logisticstrackingsystem.service;

import java.util.Random;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.vardhan.smartshipment_logisticstrackingsystem.model.Shipment;
import com.vardhan.smartshipment_logisticstrackingsystem.repository.ShipmentRepo;

@Service
public class ShipmentServiceImpl implements ShipmentService{
	
	@Autowired
	ShipmentRepo shipmentRepo;
	
	private String generateTrackerNumber() {
		Random ran = new Random();
		String trackerNumber="";
	
		do {
			trackerNumber = String.valueOf(1000+ ran.nextInt(9000));
			
		}while(existsByTrackerNumber(trackerNumber));
		return trackerNumber;
		
	}
	
	@Override
	 public boolean existsByTrackerNumber(String trackingNumber) {
		return shipmentRepo.existsByTrackerNumber(trackingNumber);
	}

	@Override
	public Shipment createShipment(Shipment shipment) {
		shipment.setTrackerNumber(generateTrackerNumber());
		return shipmentRepo.save(shipment);
		
	}

	@Override
	public void updateShipment() {
		// TODO Auto-generated method stub
		
	}

	@Override
	public void deleteShipment() {
		// TODO Auto-generated method stub
		
	}

	@Override
	public void getShipping(Long id) {
		// TODO Auto-generated method stub
		
	}

	@Override
	public void getShipping(String trackingNumber) {
		// TODO Auto-generated method stub
		
	}

	@Override
	public void getAllShipping() {
		// TODO Auto-generated method stub
		
	}
	

}
