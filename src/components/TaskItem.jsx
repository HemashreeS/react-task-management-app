import { useTasks } from "../context/TaskContext";

const TaskItem = ({ task }) => {
  const { dispatch } = useTasks();

  return (
    <li className={`task-item ${task.completed ? "done" : ""}`}>
      <label>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() =>
            dispatch({ type: "TOGGLE_TASK", payload: task.id })
          }
        />
        <span>{task.text}</span>
      </label>

      <button
        className="delete"
        onClick={() =>
          dispatch({ type: "DELETE_TASK", payload: task.id })
        }
      >
        ✕
      </button>
    </li>
  );
};

export default TaskItem;
