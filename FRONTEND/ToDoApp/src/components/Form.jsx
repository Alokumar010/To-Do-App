import Task from "./Task";
import { useState } from "react";
import apiClient from "../api/apiClient";


const Form = ({ tasks, setTasks }) => {
  const [title, setTitle] = useState("");

  const addTask = async () => {
    if (!title.trim()) return;

    const response = await apiClient.post("/tasks", {
      title: title,
      completed: false,
    });

    setTasks([...tasks, response.data]);
    setTitle("");
  };

  return (
    <div className="mt-4">
      <form
        onSubmit={(e) => {
          e.preventDefault(); // stops page refresh
          addTask(); // your existing function
        }}
      >
        <div className="d-flex justify-content-center align-items-center m-5">
          <input
            type="text"
            className="form-control me-2"
            placeholder="Enter your task"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button className="btn btn-primary" type="submit">
            Add
          </button>
        </div>
      </form>
      <h2 className="h2 mb-2">Current Tasks</h2>
      <div className="card shadow p-2 mb-4">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <Task key={task.id} task={task} setTasks={setTasks} />
          ))
        ) : (
          <h3 className="text-center text-danger">No Tasks Found</h3>
        )}
      </div>
    </div>
  );
};

export default Form;
