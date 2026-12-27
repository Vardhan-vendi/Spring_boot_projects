package com.vardhan.taskmanagementsystem.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.vardhan.taskmanagementsystem.exceptionhandlers.taskhandlers.exception.InactiveUserException;
import com.vardhan.taskmanagementsystem.exceptionhandlers.taskhandlers.exception.NoTaskFoundException;
import com.vardhan.taskmanagementsystem.exceptionhandlers.userhandlers.exceptions.NoUserFoundException;
import com.vardhan.taskmanagementsystem.model.task.TaskRequestDTO;
import com.vardhan.taskmanagementsystem.model.task.TaskResponseDTO;
import com.vardhan.taskmanagementsystem.service.TaskService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/tasks")
public class TaskController {
	@Autowired
	TaskService taskService;
	
	@PostMapping("/newtask")
	public ResponseEntity<?> createTask(@RequestBody TaskRequestDTO request ,@RequestParam Integer createdBy) {
			try {
				return ResponseEntity.status(HttpStatus.CREATED).body(taskService.createTask(request, createdBy));
			}catch(NoUserFoundException  err ) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(err.getMessage());
				
			}catch(InactiveUserException err) {
				return ResponseEntity.status(HttpStatus.CONFLICT).body(err.getMessage());
			}catch (Exception err) {
			    return ResponseEntity
			            .status(HttpStatus.INTERNAL_SERVER_ERROR)
			            .body("Something went wrong: " + err.getMessage());
			}
	}
	
	@GetMapping("/alltasks")
	public ResponseEntity<List<TaskResponseDTO>> getAllTasks(){
		return ResponseEntity.ok(taskService.getAllTasks());
	}
	
	@GetMapping("/{taskId}")
	public ResponseEntity<?> getTaskById(@PathVariable Integer taskId) {
		try {
			return ResponseEntity.ok(taskService.getTaskById(taskId));
			}catch(NoTaskFoundException err) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(err.getMessage());
		}
	}
	
	@GetMapping("/assigned/{userId}")
	public ResponseEntity<?> getTasksAssignedByUser(@PathVariable Integer userId) {
		try {
			return ResponseEntity.ok(taskService.getTasksAssignedByUser(userId));
		}catch(NoUserFoundException err){
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(err.getMessage());
		}
		
	}
	
//	@GetMapping("/created/{userId}")
//	public ResponseEntity<?> getTasksCreatedByUser(@PathVariable Integer userId) {
//	
//		
//	}
	

}
