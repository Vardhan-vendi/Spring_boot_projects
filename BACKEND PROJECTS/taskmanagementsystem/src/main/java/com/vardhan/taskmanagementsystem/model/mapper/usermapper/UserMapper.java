package com.vardhan.taskmanagementsystem.model.mapper.usermapper;


import org.springframework.stereotype.Component;

import com.vardhan.taskmanagementsystem.model.user.User;
import com.vardhan.taskmanagementsystem.model.user.UserRequestDTO;
import com.vardhan.taskmanagementsystem.model.user.UserResponseDTO;

@Component
public class UserMapper {
	
		public User toUser(UserRequestDTO userRequest) {
			User user = new User();
			
			user.setFullName(userRequest.getFullName());;
			user.setEmail(userRequest.getEmail());;
			user.setPassword(userRequest.getPassword());;
			
			return user;
		}
		
		public UserResponseDTO toResponse(User user) {
			UserResponseDTO userResponse = new UserResponseDTO();
			
			userResponse.setUserId(user.getUserId());
			userResponse.setFullName(user.getFullName());
			
			userResponse.setEmail(user.getEmail());
			
			userResponse.setUserRole(user.getUserRole());
			userResponse.setUserStatus(user.getUserStatus());
			userResponse.setCreatedAt(user.getCreatedAt());
			userResponse.setUpdatedAt(user.getUpdatedAt());        
			
			return userResponse;
			
		}
}
