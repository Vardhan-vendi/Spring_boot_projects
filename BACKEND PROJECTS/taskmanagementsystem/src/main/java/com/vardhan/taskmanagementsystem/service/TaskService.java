package com.vardhan.taskmanagementsystem.service;

import java.util.List;

import com.vardhan.taskmanagementsystem.model.task.Task;
import com.vardhan.taskmanagementsystem.model.task.TaskRequestDTO;
import com.vardhan.taskmanagementsystem.model.task.TaskResponseDTO;

public interface TaskService {
		public abstract TaskResponseDTO createTask(TaskRequestDTO request, Integer createdBy);
		public abstract List<TaskResponseDTO> getAllTasks();
		public abstract TaskResponseDTO getTaskById(Integer taskId) ;
		public abstract List<TaskResponseDTO> getTasksAssignedByUser(Integer userId) ;
		public abstract void getTasksCreatedByUser();
		public abstract void updateTask();
		public abstract void updateTaskStatus();
		public abstract void deleteTask();
		
}
