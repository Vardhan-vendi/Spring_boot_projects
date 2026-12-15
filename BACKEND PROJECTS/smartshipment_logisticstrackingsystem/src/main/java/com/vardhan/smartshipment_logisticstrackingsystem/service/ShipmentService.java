package com.vardhan.smartshipment_logisticstrackingsystem.service;

import com.vardhan.smartshipment_logisticstrackingsystem.model.Shipment;

public interface ShipmentService {
	public abstract Shipment createShipment(Shipment shipment);
	public abstract void updateShipment();
	public abstract void deleteShipment();
	
	public abstract boolean existsByTrackerNumber(String trackingNumber);
	public abstract void getShipping(Long id);
	public abstract void getShipping(String trackingNumber);
	public abstract void getAllShipping();
	
	
}
   