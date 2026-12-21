package com.vardhan.taskmanagementsystem.exceptionhandlers.userhandlers.exceptions;

import com.vardhan.taskmanagementsystem.exceptionhandlers.userhandlers.UserExceptionHandler;

public class NoUserFoundException extends UserExceptionHandler {
		public NoUserFoundException(String message) {
			super(message);
		}
}
