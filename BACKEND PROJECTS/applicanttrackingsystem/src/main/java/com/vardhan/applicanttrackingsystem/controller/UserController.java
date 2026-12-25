package com.vardhan.applicanttrackingsystem.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.vardhan.applicanttrackingsystem.exception.InValidPasswordException;
import com.vardhan.applicanttrackingsystem.exception.UserNotFoundException;
import com.vardhan.applicanttrackingsystem.model.AccountStatus;
import com.vardhan.applicanttrackingsystem.model.dto.UserLogin;
import com.vardhan.applicanttrackingsystem.model.dto.UserRequest;
import com.vardhan.applicanttrackingsystem.model.dto.UserResponse;
import com.vardhan.applicanttrackingsystem.service.UserService;

@RestController
@RequestMapping("/userapi")
@CrossOrigin("http://localhost:5173")
public class UserController {

	@Autowired
	private UserService userService;
	
	/// CREATE OR REGISTER USER
	@PostMapping("/register")
	public UserResponse createUser(@RequestBody UserRequest request) {
		return userService.createUser(request);
	}
	
	/// CHECKING USER EXIST BY EMAIL 
	@GetMapping("/get/check-email")
	public ResponseEntity<Boolean> isUserExist(@RequestParam String email) {
		return ResponseEntity.ok( userService.isUserExist(email));
	}

	/// GET USER BY ID
	@GetMapping("/get/{userId}")
	public ResponseEntity<?> getUser(@PathVariable Long userId) {
		
		try {
			UserResponse response =userService.getUser(userId);
			return ResponseEntity.ok(response);
			
		}catch(UserNotFoundException ex) {
			return (ResponseEntity<?>) ResponseEntity
											.status(HttpStatus.NOT_FOUND)
											.body(ex.getMessage());
		}
	}

	/// GET USER BY  EMAIL
	@GetMapping("/get/email/{email}")
	public ResponseEntity<?> getUser(@PathVariable String email){
		try {
			UserResponse user = userService.getUser(email);
			return ResponseEntity.ok(user);
		}catch(UserNotFoundException ex) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
		}
		
	}
	
	///GET ALL USERS
	@GetMapping("/get/all")
	public ResponseEntity<List<UserResponse>> getAllUsers(){
		List<UserResponse> response= userService.getAllUsers();
		
		return ResponseEntity.ok(response);
	}
	
	/// GET USERS BY ROLE
	@GetMapping("get/role")
	public List<UserResponse> getUserByRole(@RequestParam String role){
		
		return userService.getUserByRole(role);
		}
	
	///GET USERS BY STATUS
	@GetMapping("/get/status")
	public ResponseEntity< List<UserResponse>> getUserByStatus(@RequestParam String status){
		return ResponseEntity.ok(userService.getUsersByStatus(status));
	}
	

	
	/// UPDATE THE USER
	@PutMapping("/update/{userId}")
	public ResponseEntity<?> updateUser(@RequestBody UserRequest request,@PathVariable Long userId){
		try {
			UserResponse user = userService.updateUser(request,userId);
			return ResponseEntity.ok(user);
		}catch(UserNotFoundException ex) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
		}
	}
	
	@PutMapping("/update/{userId}/status")
	public ResponseEntity<?> updateUser(@RequestBody String status,@PathVariable Long userId){
		try {
			UserResponse user = userService.updateAccountStatus(userId, AccountStatus.valueOf(status.toUpperCase()));
			return ResponseEntity.ok(user);
		}catch(NullPointerException ex) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
		}
	}
	
	
	///DELETE THE USER BY ID
	@DeleteMapping("/delete/{userId}")
	public ResponseEntity<String> deleteUser(@PathVariable Long userId) {
		try {
			if(userService.deleteUser(userId)) {
				return ResponseEntity.ok("USER ID : "+ userId + " successfully removed");
			}
			else {
				return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("UNABLE TO DELETE USER ID : "+ userId);
			}
		}catch(UserNotFoundException ex) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
		}
		
	}
	
	///USER LOGIN
	
	@PostMapping("/login")
	public ResponseEntity<?> login(@RequestBody UserLogin request){
		try {
			return ResponseEntity.ok( userService.login(request));
		}catch(UserNotFoundException ex) {
			//NOT_FOUND --> 404
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
		}catch(InValidPasswordException ex) {
			//UNAUTHORIZED --> 401
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ex.getMessage());
		}
	}
}
