package com.vardhan.bankaccountmanagementsystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.vardhan.bankaccountmanagementsystem.model.Account;


@Repository
public interface BankAccountRepo extends JpaRepository<Account, Long> {

	Account findByAccountNumber(String accountNumber);
	Boolean existsByAccountNumber(String accountNumber);
	
}
