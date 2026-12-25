package com.vardhan.taskmanagementsystem.service;

import java.util.List;

import com.vardhan.taskmanagementsystem.model.user.LoginRequestDTO;
import com.vardhan.taskmanagementsystem.model.user.UserRequestDTO;
import com.vardhan.taskmanagementsystem.model.user.UserResponseDTO;


public interface UserService {
	public abstract UserResponseDTO createUser(UserRequestDTO request);
	public abstract UserResponseDTO login(LoginRequestDTO request);
	
	
	public abstract List<UserResponseDTO> getAllUsers();
	public abstract UserResponseDTO getUserById(Integer userId);
	public abstract UserResponseDTO getUserByEmail(String email);
	public abstract Boolean checkEmailAlreadyExists(String email);
	public abstract void updateUser();
	public abstract void UpdateUserStatus();
	public abstract void deleteUser();
}
