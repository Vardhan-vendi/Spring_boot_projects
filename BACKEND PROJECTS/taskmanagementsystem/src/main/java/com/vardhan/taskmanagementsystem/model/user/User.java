package com.vardhan.taskmanagementsystem.model.user;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name ="user_table")
public class User {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer userId;
	
	@NotBlank(message ="Enter the valid Name ...")
	@Column(nullable = false,length =50)
	private String fullName;
	
	@NotBlank(message = "Email is required")
	@Email(message = "Invalid email format")
	@Column(nullable= false,unique = true)
	private String email;

	@NotBlank(message = "password is required")
	private String password;
	
	@Enumerated(EnumType.STRING)
	@Column(nullable= false)
	private UserRole userRole;
	
	@Enumerated(EnumType.STRING)
	@Column(nullable= false)
	private UserStatus userStatus;
	
	@Column(nullable= false,updatable = false)
	private LocalDateTime createdAt;
	
	@Column(nullable= false)
	private LocalDateTime updatedAt;
	
	@PrePersist
	 void prePersist() {
		 this.createdAt = LocalDateTime.now();
		 this.updatedAt = LocalDateTime.now();
	 }
	@PreUpdate
	 void preUpdate() {
		 this.updatedAt = LocalDateTime.now();
	 }
	
	
	public Integer getUserId() {
		return this.userId;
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
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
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
	public LocalDateTime getUpdatedAt() {
		return updatedAt;
	}
	public void setUpdatedAt(LocalDateTime updatedAt) {
		this.updatedAt = updatedAt;
	}
	
	
}


