const TaskList = ({ tasks, removeTask, setCurrentTask }) => {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task._id}>
          {task.title}
          <button onClick={() => setCurrentTask(task)}>
            Edit
          </button>
          <button onClick={() => removeTask(task._id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;
