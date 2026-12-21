package com.vardhan.taskmanagementsystem.model.user;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class UserUpdateDTO {

	@NotBlank(message = "Enter the valid Name...")
	@Size(min = 3, max = 100, message = "Name must be between 3 and 100 characters")
	private String fullName;
	@NotBlank(message = "Email is required")
	@Email(message = "Invalid email format")
	@Size(max = 150, message = "Email cannot exceed 150 characters")
	private String email;
	public String getFullName() {
		return fullName;
	}
	public void setFullName(String fullName) {
		this.fullName = fullName;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	
	
}
