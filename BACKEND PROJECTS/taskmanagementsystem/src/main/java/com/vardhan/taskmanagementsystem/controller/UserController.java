package com.vardhan.taskmanagementsystem.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
//import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.vardhan.taskmanagementsystem.exceptionhandlers.userhandlers.exceptions.EmailAlreadyExistsException;
import com.vardhan.taskmanagementsystem.exceptionhandlers.userhandlers.exceptions.NoUserFoundException;
import com.vardhan.taskmanagementsystem.model.user.UserRequestDTO;
import com.vardhan.taskmanagementsystem.model.user.UserResponseDTO;
import com.vardhan.taskmanagementsystem.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/user")
//@CrossOrigin(origins = "http://localhost:5173")

public class UserController {
	@Autowired
	private UserService userService;
	
	@PostMapping("/register")
	public ResponseEntity<?> createUser(@RequestBody @Valid UserRequestDTO request) {
		try {
			UserResponseDTO user = userService.createUser(request);
			return ResponseEntity.status(HttpStatus.CREATED).body(user);
		}
		catch(EmailAlreadyExistsException e) {
			return ResponseEntity.status(HttpStatus.CONFLICT).body(e.getMessage());
		}
		
	}
	
	@GetMapping("/allUsers")
	public ResponseEntity<List<UserResponseDTO>> getAllUsers() {
			return ResponseEntity.ok(userService.getAllUsers());
	}
	
	@GetMapping("/user/{userId}")
	public ResponseEntity<?> getUserById(@PathVariable Integer userId){
		try {
			return ResponseEntity.ok(userService.getUserById(userId));
		}catch(NoUserFoundException e) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
		}
	}
	
	@GetMapping("/user")
	public ResponseEntity<?> getUserByEmail(@RequestParam @Valid String email) {
		try {
			return ResponseEntity.ok(userService.getUserByEmail(email));
		}catch(NoUserFoundException e) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
		}
	}
	
}
