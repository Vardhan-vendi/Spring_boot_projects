package com.vardhan.taskmanagementsystem.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.vardhan.taskmanagementsystem.exceptionhandlers.userhandlers.exceptions.EmailAlreadyExistsException;
import com.vardhan.taskmanagementsystem.exceptionhandlers.userhandlers.exceptions.InvalidPasswordException;
import com.vardhan.taskmanagementsystem.exceptionhandlers.userhandlers.exceptions.NoUserFoundException;
import com.vardhan.taskmanagementsystem.model.mapper.usermapper.UserMapper;
import com.vardhan.taskmanagementsystem.model.user.LoginRequestDTO;
import com.vardhan.taskmanagementsystem.model.user.User;
import com.vardhan.taskmanagementsystem.model.user.UserRequestDTO;
import com.vardhan.taskmanagementsystem.model.user.UserResponseDTO;
import com.vardhan.taskmanagementsystem.model.user.UserRole;
import com.vardhan.taskmanagementsystem.model.user.UserStatus;
import com.vardhan.taskmanagementsystem.repository.UserRepository;


@Service
public class UserServiceImpl implements UserService{
	private UserRepository userRepo;
	private UserMapper  userMapper;
	
	public UserServiceImpl(UserRepository userRepo,UserMapper  userMapper) {
		this.userRepo =userRepo;
		this.userMapper = userMapper;
	}

	@Override
	public UserResponseDTO createUser(UserRequestDTO request) {
		if(userRepo.existsByEmail(request.getEmail())) {
			throw new EmailAlreadyExistsException("EMAIL : "+request.getEmail() + " already exists..!" );
		}
		User user = userMapper.toUser(request);
		user.setUserRole(UserRole.USER);
		user.setUserStatus(UserStatus.ACTIVE);
		
		User savedUser = userRepo.save(user);
		
		return userMapper.toResponse(savedUser);
	}
	
	
	@Override 
	public UserResponseDTO login(LoginRequestDTO request) {
		User user = userRepo.findByEmail(request.getEmail()).orElseThrow(
				()-> new NoUserFoundException("email : " + request.getEmail() + " not Found")
				);
		if(request.getPassword().equals(user.getPassword())) {
			return userMapper.toResponse(user);
		}
		else {
			throw new InvalidPasswordException("Incorrect password...!"); 
		}
			
	}

	@Override
	public List<UserResponseDTO> getAllUsers() {
		
			List<User> users = userRepo.findAll();
			List<UserResponseDTO> responses = new ArrayList<UserResponseDTO>();
			
			for(User user : users) {
				responses.add(userMapper.toResponse(user));
			}
			
			return responses;
		
	}

	@Override
	public UserResponseDTO getUserById(Integer userId) {
		User user = userRepo.findById(userId).orElseThrow(
				() ->  new NoUserFoundException("No User With ID : "+userId)
		);
	
		return userMapper.toResponse(user);
		
	}

	@Override
	public UserResponseDTO getUserByEmail(String email) {
			User user = userRepo.findByEmail(email).orElseThrow(
					() ->  new NoUserFoundException("No User With Email : "+email)
					);
			
			return userMapper.toResponse(user);
	}
	@Override
	public Boolean checkEmailAlreadyExists(String email) {
		
		boolean emailStatus = userRepo.existsByEmail(email);
		return emailStatus;
	}
	@Override
	public void updateUser() {
		// TODO Auto-generated method stub
		
	}

	@Override
	public void UpdateUserStatus() {
		// TODO Auto-generated method stub
		
	}

	@Override
	public void deleteUser() {
		// TODO Auto-generated method stub
		
	}
	
}