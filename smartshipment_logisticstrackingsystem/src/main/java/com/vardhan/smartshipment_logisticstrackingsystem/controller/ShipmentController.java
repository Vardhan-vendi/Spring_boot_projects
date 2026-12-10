package com.vardhan.smartshipment_logisticstrackingsystem.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.vardhan.smartshipment_logisticstrackingsystem.model.Shipment;
import com.vardhan.smartshipment_logisticstrackingsystem.service.ShipmentService;


@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/shipment")
public class ShipmentController {
	@Autowired
	ShipmentService shipmentService;
	
	@PostMapping("/create")
	public Shipment createShipment(@RequestBody Shipment shipment) {
		return shipmentService.createShipment(shipment);
	}
}
