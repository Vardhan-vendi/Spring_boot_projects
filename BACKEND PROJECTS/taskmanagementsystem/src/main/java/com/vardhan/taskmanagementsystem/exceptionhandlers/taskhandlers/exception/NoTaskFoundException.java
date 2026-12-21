package com.vardhan.taskmanagementsystem.exceptionhandlers.taskhandlers.exception;

import com.vardhan.taskmanagementsystem.exceptionhandlers.taskhandlers.TaskExceptionHandler;

public class NoTaskFoundException extends TaskExceptionHandler {
	
	public NoTaskFoundException(String message){
		super(message);
	}
}
