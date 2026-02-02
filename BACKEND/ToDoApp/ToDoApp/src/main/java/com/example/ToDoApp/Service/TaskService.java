package com.example.ToDoApp.Service;

import com.example.ToDoApp.Entity.Task;
import com.example.ToDoApp.Repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskService {
    private final TaskRepository taskRepository;

    public List<Task> getTasks(){
        return taskRepository.findAll();
    }

    public Task addTask(Task task){
        return taskRepository.save(task);
    }

    public void deleteTask(Long id){
        taskRepository.deleteById(id);
    }

    public Task toggleTask(Long id,Task task){
        Task existingTask = taskRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Task not found"));

        existingTask.setCompleted(!task.getCompleted());

        return taskRepository.save(existingTask);
    }

}
