package com.vardhan.taskmanagementsystem.exceptionhandlers.userhandlers.exceptions;

import com.vardhan.taskmanagementsystem.exceptionhandlers.userhandlers.UserExceptionHandler;

public class InvalidPasswordException extends UserExceptionHandler {
	public InvalidPasswordException(String message) {
		super(message);
	}
}
