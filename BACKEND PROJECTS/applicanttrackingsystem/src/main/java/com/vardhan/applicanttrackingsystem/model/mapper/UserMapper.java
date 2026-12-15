package com.vardhan.applicanttrackingsystem.model.mapper;

import org.springframework.stereotype.Component;

import com.vardhan.applicanttrackingsystem.model.User;
import com.vardhan.applicanttrackingsystem.model.dto.UserRequest;
import com.vardhan.applicanttrackingsystem.model.dto.UserResponse;


@Component
public class UserMapper {
	//REQUEST DTO --> ENTITY
	public User toEntity(UserRequest request) {
		
		User entity = new User();
		entity.setFullName(request.getFullName());
		entity.setEmail(request.getEmail());
		entity.setPassword(request.getPassword());
		entity.setPhoneNumber(request.getPhoneNumber());
		
		return entity;
	}
	
	
	//ENTITY --> RESPONSE
	public UserResponse toResponse(User user) {
		UserResponse response = new UserResponse();
		response.setUserId(user.getUserId());
		response.setFullName(user.getFullName());
		response.setEmail(user.getEmail());
		response.setPhoneNumber(user.getPhoneNumber());
		
		 response.setRole(user.getRole());
	     response.setAccountStatus(user.getAccountStatus());
	     response.setCreatedAt(user.getCreatedAt());
	     response.setUpdatedAt(user.getUpdatedAt());
		return response;
		
	}
}
