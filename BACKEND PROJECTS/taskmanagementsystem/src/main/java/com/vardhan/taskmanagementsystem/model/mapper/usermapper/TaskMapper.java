package com.vardhan.taskmanagementsystem.model.mapper.usermapper;

import org.springframework.stereotype.Component;

import com.vardhan.taskmanagementsystem.model.task.Task;
import com.vardhan.taskmanagementsystem.model.task.TaskRequestDTO;
import com.vardhan.taskmanagementsystem.model.task.TaskResponseDTO;

@Component
public class TaskMapper {
	public Task toTask(TaskRequestDTO taskRequest) {
		Task task = new Task();
		task.setTitle(taskRequest.getTitle());
		task.setDescription(taskRequest.getDescription());
		task.setDueDate(taskRequest.getDueDate());
		task.setTaskPriority(taskRequest.getTaskPriority());
		
		

		return task;
	}

	public TaskResponseDTO toResponse(Task task) {
		TaskResponseDTO taskResponse = new TaskResponseDTO();

		taskResponse.setTaskId(task.getTaskId());
		taskResponse.setTitle(task.getTitle());
		taskResponse.setDescription(task.getDescription());
		taskResponse.setTaskStatus(task.getTaskStatus());
		taskResponse.setTaskPriority(task.getTaskPriority());
		taskResponse.setDueDate(task.getDueDate());
		taskResponse.setCreatedAt(task.getCreatedAt());
		taskResponse.setUpdatedAt(task.getUpdatedAt());
		taskResponse.setCreatedById(task.getCreatedBy().getUserId());
		taskResponse.setCreatedByName(task.getCreatedBy().getFullName());
		taskResponse.setAssignedToId(task.getAssignedTo().getUserId());
		taskResponse.setAssignedToName(task.getAssignedTo().getFullName());

		return taskResponse;

	}
}
