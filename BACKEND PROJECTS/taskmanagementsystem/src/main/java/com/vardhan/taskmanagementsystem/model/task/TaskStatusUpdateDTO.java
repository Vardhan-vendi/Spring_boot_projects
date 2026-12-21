package com.vardhan.taskmanagementsystem.model.task;

import jakarta.validation.constraints.NotNull;

public class TaskStatusUpdateDTO {

    @NotNull(message = "Task status is required")
    private TaskStatus taskStatus;

    public TaskStatus getTaskStatus() {
        return taskStatus;
    }

    public void setTaskStatus(TaskStatus taskStatus) {
        this.taskStatus = taskStatus;
    }
}
