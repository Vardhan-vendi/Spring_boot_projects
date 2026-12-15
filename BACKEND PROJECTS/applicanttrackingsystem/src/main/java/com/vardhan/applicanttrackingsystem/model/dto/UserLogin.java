package com.vardhan.applicanttrackingsystem.model.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class UserLogin {
	
	@NotBlank(message = "valid email required")
	@Email(message = "enter valid email")
	private String email;
	
	@NotBlank(message = "password reqired")
	@Size(min = 6, max = 12, message = "password length should be between 6 and 12 characters")
	private String password;
	
	
	public String getEmail() {
		return email;
	}
	public String getPassword() {
		return password;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public void setPassword(String password) {
		this.password = password;
	}
	
	
	
}
