package com.example.ToDoApp.Controller;

import com.example.ToDoApp.Entity.Task;
import com.example.ToDoApp.Service.TaskService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/tasks")
@RequiredArgsConstructor
//@CrossOrigin(origins = "http://localhost:5173")
public class TaskController {
    private final TaskService taskService;

    @GetMapping
    public List<Task> getTasks(){
        return taskService.getTasks();
    }

    @PostMapping
    public Task addTask(@RequestBody  Task task){
        return taskService.addTask(task);
    }

    @DeleteMapping("/{id}")
    public void deleteTask(@PathVariable Long id){
        taskService.deleteTask(id);
    }

    @PutMapping("/{id}")
    public Task toggleTask(@PathVariable Long id , @RequestBody Task task){
        return taskService.toggleTask(id,task);
    }

}
