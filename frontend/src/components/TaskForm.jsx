import { useEffect, useState } from "react";

const TaskForm = ({ addTask, editTask, currentTask }) => {
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (currentTask) {
      setTitle(currentTask.title);
    }
  }, [currentTask]);

  const submitHandler = (e) => {
    e.preventDefault();

    if (currentTask) {
      editTask(currentTask._id, { title });
    } else {
      addTask({ title });
    }

    setTitle("");
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <button>
        {currentTask ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
};

export default TaskForm;
