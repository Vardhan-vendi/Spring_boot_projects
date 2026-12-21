package com.vardhan.taskmanagementsystem.model.user;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class UserRequestDTO {
		
		@NotBlank(message = "Enter the Password...")
		@Size(min = 3, max = 100, message = "Name must be between 3 and 100 characters")
		private String  fullName;
		
		@NotBlank(message = "Email is required")
		@Email(message = "Invalid email format")
		@Size(max = 150, message = "Email cannot exceed 150 characters")
		private String email;
		
		@Size(min = 8, max = 100, message = "Password must be between 8 and 100 characters")
		@NotBlank(message= "Enter the Password...")
		private String password;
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
		
		
}
