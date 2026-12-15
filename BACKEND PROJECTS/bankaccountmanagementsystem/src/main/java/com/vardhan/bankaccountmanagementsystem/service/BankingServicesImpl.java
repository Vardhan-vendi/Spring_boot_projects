package com.vardhan.bankaccountmanagementsystem.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.vardhan.bankaccountmanagementsystem.model.Account;
import com.vardhan.bankaccountmanagementsystem.repository.BankAccountRepo;


@Service
public class BankingServicesImpl implements BankingServices{
	
	@Autowired
	BankAccountRepo bankAccountRepo;

	@Override
	public Account createAccount(Account account) {
		return bankAccountRepo.save(account);
	}

	@Override
	public List<Account> getAllAccounts() {
		
		return bankAccountRepo.findAll();
	}

	@Override
	public Account getAccountById(Long accountId) {
		return bankAccountRepo.getReferenceById(accountId);
	}

	@Override
	public Account getAccountByAccountNumber(String accountNumber) {
		return bankAccountRepo.findByAccountNumber(accountNumber);
	}

	@Override
	public Account updateAccount(Long accountId,Account account) {
		

		    Account currentAccount = getAccountById(accountId);

		    if (account.getAccountHolderName() != null) {
		        currentAccount.setAccountHolderName(account.getAccountHolderName());
		    }

		    if (account.getPhoneNumber() != null) {
		        currentAccount.setPhoneNumber(account.getPhoneNumber());
		    }

		    if (account.getAccountNumber() != null) {
		        currentAccount.setAccountHolderName(account.getAccountNumber());
		    }

		    return bankAccountRepo.save(currentAccount);
		}
	

	@Override
	public void deleteAccount(Long accountId) {
		bankAccountRepo.deleteById(accountId);
		return;
	}

	
	
	@Override
	public boolean depositAmount(String accountNumber, BigDecimal amount) {
		if(! (amount.compareTo(BigDecimal.ZERO) > 0 )) {
			return false;
		}
		
		if(! bankAccountRepo.existsByAccountNumber(accountNumber)) {
			return false;
		}
		Account depositerAccount= bankAccountRepo.findByAccountNumber(accountNumber);
		
		//BigDecimal are immutable
		depositerAccount.setCurrentBalance(	depositerAccount.getCurrentBalance().add(amount));;
		bankAccountRepo.save(depositerAccount);
		return true;
	}

	@Override
	public boolean withdrawAmount(String accountNumber, BigDecimal amount) {
		
		if(! (amount.compareTo(BigDecimal.ZERO) > 0 )) {
			return false;
		}
		
		if(! bankAccountRepo.existsByAccountNumber(accountNumber)) {
			return false;
		}
		Account depositerAccount= bankAccountRepo.findByAccountNumber(accountNumber);
		if(depositerAccount.getCurrentBalance().compareTo(amount) <= 0) {
			return false;
			
		}
		
		//BigDecimal are immutable
		depositerAccount.setCurrentBalance(	depositerAccount.getCurrentBalance().subtract(amount));;
		bankAccountRepo.save(depositerAccount);
		return true;
	}
	

}
