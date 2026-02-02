import Form from "./Form";
import { useState, useEffect } from "react";
import apiClient from "../api/apiClient";

const Home = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {fetchTasks();}, []);

  const fetchTasks = async () => {
    const response = await apiClient.get("/tasks");
    setTasks(response.data);
  };

  return <Form tasks={tasks} setTasks={setTasks}/>;
};

export default Home;
