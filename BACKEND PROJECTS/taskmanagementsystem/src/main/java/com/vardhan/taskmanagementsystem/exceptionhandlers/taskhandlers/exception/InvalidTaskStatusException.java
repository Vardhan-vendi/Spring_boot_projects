package com.vardhan.taskmanagementsystem.exceptionhandlers.taskhandlers.exception;

import com.vardhan.taskmanagementsystem.exceptionhandlers.taskhandlers.TaskExceptionHandler;

public class InvalidTaskStatusException extends TaskExceptionHandler {
	public InvalidTaskStatusException(String message) {
		super(message);
	}
}
