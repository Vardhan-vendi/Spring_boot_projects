package com.vardhan.taskmanagementsystem.exceptionhandlers.userhandlers.exceptions;

import com.vardhan.taskmanagementsystem.exceptionhandlers.userhandlers.UserExceptionHandler;

public class EmailAlreadyExistsException extends UserExceptionHandler{
		public EmailAlreadyExistsException(String message) {
			super(message);
		}
}
