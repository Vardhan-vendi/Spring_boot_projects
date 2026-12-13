package com.vardhan.applicanttrackingsystem.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.vardhan.applicanttrackingsystem.model.AccountStatus;
import com.vardhan.applicanttrackingsystem.model.User;
import com.vardhan.applicanttrackingsystem.model.UserRole;

@Repository
public interface UserRepository extends JpaRepository<User,Long>{

	Optional<User> findByEmail(String email);

	Boolean exists(String email);

	List<User> findByRole(UserRole role);

	List<User> findByAccountStatus(AccountStatus status);

	


	}
