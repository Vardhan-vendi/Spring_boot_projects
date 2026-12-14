package com.vardhan.applicanttrackingsystem.service;

import java.util.List;

import com.vardhan.applicanttrackingsystem.model.AccountStatus;
import com.vardhan.applicanttrackingsystem.model.dto.UserLogin;
import com.vardhan.applicanttrackingsystem.model.dto.UserRequest;
import com.vardhan.applicanttrackingsystem.model.dto.UserResponse;


public interface UserService {
	
	
	//create user
	public abstract UserResponse createUser(UserRequest request);

	//get user by ID
	public abstract UserResponse getUser(Long userId);
	//GET USER BY EMAIL
	public abstract UserResponse getUser(String email);
	//GET ALL USERS
	public abstract List<UserResponse> getAllUsers();
	//GET ALL USERS BY ROLE
	public abstract List<UserResponse> getUserByRole(String role);
	//GET ALL USERS BY STATUS
	public abstract List<UserResponse> getUsersByStatus(String status);
	//IS EMAIL EXIST BY EMAIL
	public abstract Boolean isUserExist(String Email);
	//Update User
	public abstract UserResponse updateUser(UserRequest request,Long userId);
	//Delete user
	public abstract Boolean deleteUser(Long userId);
	//UPDATE THE STATUS OF USER BY ID
	public abstract UserResponse updateAccountStatus(Long userId, AccountStatus status);
	
	//LOGIN
	public abstract UserResponse login(UserLogin request);
}
