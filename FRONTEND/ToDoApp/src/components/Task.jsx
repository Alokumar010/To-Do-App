import apiClient from "../api/apiClient";

const Task = ({ task, setTasks }) => {
  const deleteTask = async () => {
    await apiClient.delete(`tasks/${task.id}`);

    setTasks((prevTasks) => prevTasks.filter((t) => t.id !== task.id));
  };

  const toggleTask = async () => {
    const updateTask = {
      ...task,
      completed: !task.completed,
    };

    await apiClient.put(`tasks/${task.id}`, updateTask);

    setTasks((prevTasks) =>
      prevTasks.map((t) => (t.id === task.id ? updateTask : t)),
    );
  };
  return (
    <div className="card rounded m-2">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center">
          <span
            className={
              task.completed
                ? "text-decoration-line-through fs-5"
                : "fs-5 fw-bolder"
            }
          >
            {task.title}
          </span>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-danger " onClick={deleteTask}>
              Delete
            </button>
            <button className="btn btn-outline-secondary " onClick={toggleTask}>
              Toggle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Task;
