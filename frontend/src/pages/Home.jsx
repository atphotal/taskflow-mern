import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/taskService";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [currentTask, setCurrentTask] = useState(null);

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (task) => {
    await createTask(task);
    fetchTasks();
  };

  const editTask = async (id, task) => {
    await updateTask(id, task);
    setCurrentTask(null);
    fetchTasks();
  };

  const removeTask = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  return (
    <div>
      <h1>TaskFlow</h1>

      <TaskForm
        addTask={addTask}
        editTask={editTask}
        currentTask={currentTask}
      />

      <TaskList
        tasks={tasks}
        removeTask={removeTask}
        setCurrentTask={setCurrentTask}
      />
    </div>
  );
};

export default Home;
