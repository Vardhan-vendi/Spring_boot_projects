package com.vardhan.taskmanagementsystem.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.vardhan.taskmanagementsystem.model.task.Task;

@Repository
public interface TaskRepository extends JpaRepository<Task, Integer> {

	 List<Task> findByAssignedTo_UserId(Integer userId);


}
