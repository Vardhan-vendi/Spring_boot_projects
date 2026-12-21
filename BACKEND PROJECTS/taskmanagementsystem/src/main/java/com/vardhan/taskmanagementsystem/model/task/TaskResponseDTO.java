package com.vardhan.taskmanagementsystem.model.task;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class TaskResponseDTO {
	
		private Integer taskId;
		private String title;
		private String description;
		private TaskStatus taskStatus;
		private TaskPriority taskPriority;
		private LocalDate dueDate;
		private LocalDateTime createdAt;
		private LocalDateTime updatedAt;
		private Integer createdById;
		private String createdByName;
		private Integer assignedToId;
		private String assignedToName;
		public Integer getTaskId() {
			return taskId;
		}
		public void setTaskId(Integer taskId) {
			this.taskId = taskId;
		}
		public String getTitle() {
			return title;
		}
		public void setTitle(String title) {
			this.title = title;
		}
		public String getDescription() {
			return description;
		}
		public void setDescription(String description) {
			this.description = description;
		}
		public TaskStatus getTaskStatus() {
			return taskStatus;
		}
		public void setTaskStatus(TaskStatus taskStatus) {
			this.taskStatus = taskStatus;
		}
		public TaskPriority getTaskPriority() {
			return taskPriority;
		}
		public void setTaskPriority(TaskPriority taskPriority) {
			this.taskPriority = taskPriority;
		}
		public LocalDate getDueDate() {
			return dueDate;
		}
		public void setDueDate(LocalDate dueDate) {
			this.dueDate = dueDate;
		}
		public LocalDateTime getCreatedAt() {
			return createdAt;
		}
		public void setCreatedAt(LocalDateTime createdAt) {
			this.createdAt = createdAt;
		}
		public LocalDateTime getUpdatedAt() {
			return updatedAt;
		}
		public void setUpdatedAt(LocalDateTime updatedAt) {
			this.updatedAt = updatedAt;
		}
		public Integer getCreatedById() {
			return createdById;
		}
		public void setCreatedById(Integer createdById) {
			this.createdById = createdById;
		}
		public String getCreatedByName() {
			return createdByName;
		}
		public void setCreatedByName(String createdByName) {
			this.createdByName = createdByName;
		}
		public Integer getAssignedToId() {
			return assignedToId;
		}
		public void setAssignedToId(Integer assignedToId) {
			this.assignedToId = assignedToId;
		}
		public String getAssignedToName() {
			return assignedToName;
		}
		public void setAssignedToName(String assignedToName) {
			this.assignedToName = assignedToName;
		}
		
		
}
