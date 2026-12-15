package com.vardhan.applicanttrackingsystem.model.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class UserRequest {

	@NotBlank(message = "valid name required")
	@Pattern(regexp = "^[A_Za-z ]+$", message = "Name should contain only letters and spaces")
	@Size(max = 30, message = "Name cannot exceed 30 characters")
     private String fullName;

	@NotBlank(message = "valid email required")
	@Email(message = "enter valid email")
	String email;

	@NotBlank(message = "password reqired")
	@Size(min = 6, max = 12, message = "password length should be between 6 and 12 characters")
	String password;

	@NotBlank(message = "enter  valid number")
	@Pattern(regexp = "^[6-9][0-9]{9}$")
	String phoneNumber;

	// GETTER AND SETTER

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

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public String getPhoneNumber() {
		return phoneNumber;
	}

	public void setPhoneNumber(String phoneNumber) {
		this.phoneNumber = phoneNumber;
	}

}
