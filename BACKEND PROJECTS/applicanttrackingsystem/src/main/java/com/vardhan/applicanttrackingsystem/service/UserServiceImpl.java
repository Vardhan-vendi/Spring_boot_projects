package com.vardhan.applicanttrackingsystem.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.vardhan.applicanttrackingsystem.exception.InValidPasswordException;
import com.vardhan.applicanttrackingsystem.exception.UserNotFoundException;
import com.vardhan.applicanttrackingsystem.model.AccountStatus;
import com.vardhan.applicanttrackingsystem.model.User;
import com.vardhan.applicanttrackingsystem.model.UserRole;
import com.vardhan.applicanttrackingsystem.model.dto.UserLogin;
import com.vardhan.applicanttrackingsystem.model.dto.UserRequest;
import com.vardhan.applicanttrackingsystem.model.dto.UserResponse;
import com.vardhan.applicanttrackingsystem.model.mapper.UserMapper;
import com.vardhan.applicanttrackingsystem.repository.UserRepository;
import com.vardhan.applicanttrackingsystem.service.UserService;

@Service
public class UserServiceImpl implements UserService
{
	
	private final UserMapper userMapper;
    private final UserRepository userRepository;

    public  UserServiceImpl(UserMapper userMapper,UserRepository userRepository) {
        this.userMapper = userMapper;
        this.userRepository = userRepository;
    }
    
    ///REGISTER SERVICE
	@Override
	public UserResponse createUser(UserRequest request) {
		User user = userMapper.toEntity(request);
		user.setAccountStatus(AccountStatus.ACTIVE);
		user.setRole(UserRole.CANDIDATE);
		
		
		// saving in data base
		User savedUser = userRepository.save(user);
		
		return userMapper.toResponse(savedUser);
	}

	/// GET USER BY ID SERVICE
	@Override
	public UserResponse getUser(Long userId) {
		User user = userRepository.findById(userId).orElse(null);
		if(user == null) {
			throw new UserNotFoundException("USER-ID : " + userId + " NOT FOUND");
		}
		return userMapper.toResponse(user);
		
	}
	
	/// GET USER BY EMAIL SERVICE
	@Override
	public UserResponse getUser(String email) {
		 User user = userRepository.findByEmail(email);
		 if(user == null) {
			 throw new UserNotFoundException("USER WIH EMAIL : "+ email + " NOT FOUND.");
		 }
		 return userMapper.toResponse(user);
	}
	
	///GET USERS  BY ROLE
	public List<UserResponse> getUserByRole(String role){
		List<User> users =userRepository.findByRole(UserRole.valueOf(role.toUpperCase()));
	
		List<UserResponse> response =  new ArrayList<UserResponse>();
		
		for(User user : users) {
			response.add(userMapper.toResponse(user));
		}
		return response;
	}
	
	/// CHECKING USER EXIST OR NOT 
	@Override
	public Boolean isUserExist(String email) {
		return userRepository.existsByEmail(email);
	
	}
	
	/// GET ALL USERS
	public List<UserResponse> getAllUsers(){
		List<User> users = userRepository.findAll();
		
		List<UserResponse> response = new ArrayList<UserResponse>();
		for(User user : users) {
			response.add(userMapper.toResponse(user));
		}
		return response;
	}
	
	
	/// GET ALL USERS BY STATUS
		@Override
	public List<UserResponse> getUsersByStatus(String status){
			List<User> users = userRepository.findByAccountStatus(AccountStatus.valueOf(status.toUpperCase()));
			List<UserResponse> response = new ArrayList<UserResponse>();
			
			for(User user : users) {
				response.add(userMapper.toResponse(user));
			}
			return response;
		}
	
	///UPDATE THE USER
	@Override
	
	public UserResponse updateUser(UserRequest request,Long userId) {
		User currentUser = userRepository.findById(userId).orElse(null);
		if(currentUser == null) {
			throw new UserNotFoundException("USER-ID : " + userId + " NOT FOUND");
		}
		
		if(!request.getFullName().isBlank()) {
			currentUser.setFullName(request.getFullName());
		}
		if(!request.getEmail().isBlank()) {
			currentUser.setEmail(request.getEmail());
		}
		if(!request.getPassword().isBlank()) {
			currentUser.setPassword(request.getPassword());
		}
		if(!request.getPhoneNumber().isBlank()) {
			currentUser.setPhoneNumber(request.getPhoneNumber());
		}
		
		User updatedUser = userRepository.save(currentUser);
		return userMapper.toResponse(updatedUser);
		
	}
	
	///UPDATE THE STATUS OF USER BY ID
	
	public UserResponse updateAccountStatus(Long userId, AccountStatus status) {
		User currentUser = userRepository.findById(userId).orElse(null);
		currentUser.setAccountStatus(status);
		User updatedUser = userRepository.save(currentUser);
		return userMapper.toResponse(updatedUser);
	}

	///DELETE THE USER
	@Override
	public Boolean deleteUser(Long userId) {
		Boolean isExist = userRepository.existsById(userId);
		if(!isExist) {
			throw new UserNotFoundException("NO SUCH USER ID: "+ userId + " FOUND.");
		}
		userRepository.deleteById(userId);
		return true;
		
	}

	/// LOGIN THE USER
	public UserResponse login(UserLogin request) {
		
		User user = userRepository.findByEmail(request.getEmail());
		if(user == null) {
			 throw new UserNotFoundException("USER WIH EMAIL : "+ request.getEmail() + " NOT FOUND.");
		}
		if(!user.getPassword().equals(request.getPassword())) {
			throw new InValidPasswordException("INVALID PASSWORD");
		}
		return userMapper.toResponse(user);
	}
	

}
