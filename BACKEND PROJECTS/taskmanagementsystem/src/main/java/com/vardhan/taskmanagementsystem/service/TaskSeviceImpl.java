package com.vardhan.taskmanagementsystem.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.vardhan.taskmanagementsystem.exceptionhandlers.taskhandlers.exception.InactiveUserException;
import com.vardhan.taskmanagementsystem.exceptionhandlers.taskhandlers.exception.NoTaskFoundException;
import com.vardhan.taskmanagementsystem.exceptionhandlers.userhandlers.exceptions.NoUserFoundException;
import com.vardhan.taskmanagementsystem.model.mapper.usermapper.TaskMapper;
import com.vardhan.taskmanagementsystem.model.task.Task;
import com.vardhan.taskmanagementsystem.model.task.TaskRequestDTO;
import com.vardhan.taskmanagementsystem.model.task.TaskResponseDTO;
import com.vardhan.taskmanagementsystem.model.task.TaskStatus;
import com.vardhan.taskmanagementsystem.model.user.User;
import com.vardhan.taskmanagementsystem.model.user.UserStatus;
import com.vardhan.taskmanagementsystem.repository.TaskRepository;
import com.vardhan.taskmanagementsystem.repository.UserRepository;

@Service
public class TaskSeviceImpl implements TaskService {
	@Autowired
	private TaskRepository taskRepo;
	@Autowired
	private UserRepository userRepo;
	@Autowired
	private TaskMapper taskMapper;

	@Override
	public TaskResponseDTO createTask(TaskRequestDTO request, Integer createdBy) {
		User assignedTo = userRepo.findById(request.getAssignedTo())
				.orElseThrow(() -> new NoUserFoundException("No user Found with ID: " + request.getAssignedTo()));

		User creator = userRepo.findById(createdBy)
				.orElseThrow(() -> new NoUserFoundException("No user Found with ID : " + createdBy));

		if (creator.getUserStatus() != UserStatus.ACTIVE) {
			throw new InactiveUserException("Creator with ID: " + createdBy + " is INACTIVE OR BLOCKED!");
		}

		if (!assignedTo.getUserStatus().equals(UserStatus.ACTIVE)) {
			throw new InactiveUserException("User with ID :" + request.getAssignedTo() + " is INACTIVE OR BLOCKED..!");
		}

		Task task = taskMapper.toTask(request);
		task.setAssignedTo(assignedTo);
		task.setCreatedBy(creator);
		task.setTaskStatus(TaskStatus.PENDING);
		Task createdTask = taskRepo.save(task);
		return taskMapper.toResponse(createdTask);
	}

	@Override
	public List<TaskResponseDTO> getAllTasks() {

		List<Task> tasks = taskRepo.findAll();
		List<TaskResponseDTO> response = new ArrayList<TaskResponseDTO>();

		for (Task task : tasks) {
			response.add(taskMapper.toResponse(task));
		}

		return response;

	}

	@Override
	public TaskResponseDTO getTaskById(Integer taskId) {
		Task task = taskRepo.findById(taskId).orElseThrow(() -> new NoTaskFoundException("No Task Found with the ID : " + taskId));
		return taskMapper.toResponse(task);

	}

	@Override
	public List<TaskResponseDTO> getTasksAssignedByUser(Integer userId) {
		userRepo.findById(userId).orElseThrow(()-> new NoUserFoundException("No user Found with ID : " + userId));
		
		List<Task> tasks = taskRepo.findByAssignedTo_UserId(userId);
		List<TaskResponseDTO> response = tasks.stream().map(taskMapper::toResponse).toList();
		
		return response;	
	}

	@Override
	public void getTasksCreatedByUser() {
		// TODO Auto-generated method stub

	}

	@Override
	public void updateTask() {
		// TODO Auto-generated method stub

	}

	@Override
	public void updateTaskStatus() {
		// TODO Auto-generated method stub

	}

	@Override
	public void deleteTask() {
		// TODO Auto-generated method stub

	}

}
