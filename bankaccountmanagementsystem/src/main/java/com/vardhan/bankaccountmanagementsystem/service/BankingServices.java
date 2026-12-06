package com.vardhan.bankaccountmanagementsystem.service;

import java.math.BigDecimal;
import java.util.List;



import com.vardhan.bankaccountmanagementsystem.model.Account;


public interface BankingServices {
	// create the AccountHolder
	public abstract Account createAccount(Account account);
	// getting all the accounts
	public abstract List<Account> getAllAccounts();
	// getting account the by id
	public abstract Account getAccountById(Long accountId);
	// getting the account by account number
	public abstract Account getAccountByAccountNumber(String accountNumber);
	// update the account
	public abstract Account updateAccount(Long accountId, Account account);
	// delete the user
	public void deleteAccount(Long accountId);
	// deposit the amount
	public boolean depositAmount(String accountNumber,BigDecimal amount);
	// withdraw the amount
	public boolean withdrawAmount(String accountNumber,BigDecimal amount);
	

}
