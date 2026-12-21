package com.vardhan.taskmanagementsystem.exceptionhandlers.taskhandlers.exception;

import com.vardhan.taskmanagementsystem.exceptionhandlers.userhandlers.UserExceptionHandler;

public class InactiveUserException extends UserExceptionHandler {
	public InactiveUserException(String message) {
		super(message);
	}
}
