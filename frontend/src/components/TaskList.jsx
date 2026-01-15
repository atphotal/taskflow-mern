const TaskList = ({ tasks, removeTask }) => {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task._id}>
          {task.title}
          <button onClick={() => removeTask(task._id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;
