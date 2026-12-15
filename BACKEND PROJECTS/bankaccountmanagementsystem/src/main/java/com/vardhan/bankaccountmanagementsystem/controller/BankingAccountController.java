package com.vardhan.bankaccountmanagementsystem.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.vardhan.bankaccountmanagementsystem.model.Account;
import com.vardhan.bankaccountmanagementsystem.service.BankingServices;

@RestController
@RequestMapping("/banking")
public class BankingAccountController {
	@Autowired
	BankingServices bankingServices;
	
//	creating
	@PostMapping("/createbankaccount")
	public Account createAccount(@RequestBody Account account ) {
		return bankingServices.createAccount(account);
	}
	
	//getting all accounts
	@GetMapping("getaccounts")
	public List<Account> getAllAccounts(){
		return bankingServices.getAllAccounts();
		
	}
	
	// getting one account by id
	@GetMapping("getaccountid/{accountId}")
	public Account getAccount(@PathVariable Long accountId) {
		return bankingServices.getAccountById(accountId);
	}
	//getting one account by account number
	@GetMapping("getaccount/{accountNumber}")
	public Account getAccount(@PathVariable String accountNumber) {
		return bankingServices.getAccountByAccountNumber(accountNumber);
	}
	
	//updating the account
	@PutMapping("updateaccount/{accountId}")
	public Account updateAccount(@PathVariable Long accountId,@RequestBody Account account ) {
		return bankingServices.updateAccount(accountId,account);
	}
	
	// delete the account
	@DeleteMapping("deleteaccount/{accountId}")
	public String deleteAccount(@PathVariable Long accountId) {
		bankingServices.deleteAccount(accountId);
		return accountId +"  deleted successfully..!";
	}
	
	// deposit the amount
	@PutMapping("/account/deposit/{accountNumber}")
	public String depositAmount(@PathVariable String accountNumber, @RequestBody BigDecimal amount) {
		
		if(bankingServices.depositAmount(accountNumber, amount)) {
			return "Amount " + amount + "deposited Successfully";
		}
		return "Amount " + amount + " failed to deposit ";
	}
	@PutMapping("/account/withdraw/{accountNumber}")
	public String withdawAmount(@PathVariable String accountNumber, @RequestBody BigDecimal amount) {
		
		if(bankingServices.withdrawAmount(accountNumber, amount)) {
			return "Amount " + amount + "withdrawn  Successfully";
		}
		return "Amount " + amount + " failed to deposit ";
	}
	
	

}
