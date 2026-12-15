package com.vardhan.bankaccountmanagementsystem;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class BankaccountmanagementsystemApplication {

	public static void main(String[] args) {
		SpringApplication.run(BankaccountmanagementsystemApplication.class, args);
	}

}
