package com.vardhan.taskmanagementsystem.model.user;

import java.time.LocalDateTime;

public class UserResponseDTO {
		private Integer userId;
		private String fullName;
		private String email;
		private UserRole userRole ;
		private UserStatus userStatus;
		private LocalDateTime createdAt;
		private LocalDateTime updatedAt;
		
		
		public LocalDateTime getUpdatedAt() {
			return updatedAt;
		}
		public void setUpdatedAt(LocalDateTime updatedAt) {
			this.updatedAt = updatedAt;
		}
		public Integer getUserId() {
			return userId;
		}
		public void setUserId(Integer userId) {
			this.userId = userId;
		}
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
		public UserRole getUserRole() {
			return userRole;
		}
		public void setUserRole(UserRole userRole) {
			this.userRole = userRole;
		}
		public UserStatus getUserStatus() {
			return userStatus;
		}
		public void setUserStatus(UserStatus userStatus) {
			this.userStatus = userStatus;
		}
		public LocalDateTime getCreatedAt() {
			return createdAt;
		}
		public void setCreatedAt(LocalDateTime createdAt) {
			this.createdAt = createdAt;
		}
		
		
}
