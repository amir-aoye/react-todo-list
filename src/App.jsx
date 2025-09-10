import { useCallback, useEffect, useState } from "react";
import "./App.css";

const ShowTasks = ({ tasks, changeIsDone, deleteTask }) => {
  return (
    <>
      {tasks.map(({ id, isDone, name }) => (
        <li
          onClick={() => changeIsDone(id)}
          key={id}
          className={`tasks__item ${isDone ? "task-done" : ""}`}
        >
          <h4 className="tasks__title">{name}</h4>

          <svg
            onClick={(e) => {
              e.stopPropagation();
              deleteTask(id);
            }}
          >
            <use href="#trash"></use>
          </svg>
        </li>
      ))}
    </>
  );
};

const App = () => {
  const [taskName, setTaskName] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const localTasks = JSON.parse(localStorage.getItem("tasks"));
    localTasks ? setTasks(localTasks) : "";
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback(() => {
    if (taskName.trim() && !tasks.some((task) => task.name === taskName)) {
      const newItem = {
        id: Date.now(),
        name: taskName,
        isDone: false,
      };
      setTasks((prevState) => [...prevState, newItem]);
      setTaskName("");
    }
  }, [taskName, tasks]);

  const changeIsDone = useCallback((id) => {
    setTasks((prevState) =>
      prevState.map((task) =>
        task.id === id ? { ...task, isDone: !task.isDone } : task
      )
    );
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prevState) => prevState.filter((task) => task.id !== id));
  }, []);

  return (
    <div className="todo-list">
      <div className="todo-list__content">
        <h1 className="todo-list__title">My To Do Lists</h1>

        <div className="input-card">
          <input
            type="text"
            placeholder="Todo Name ?"
            className="todo-list__input"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTask();
              }
            }}
          />

          <button className="todo-list__btn" onClick={addTask}>
            Add
          </button>
        </div>
      </div>

      <ul className="tasks">
        {tasks.length ? (
          <ShowTasks
            tasks={tasks}
            changeIsDone={changeIsDone}
            deleteTask={deleteTask}
          />
        ) : (
          <li className="tasks__empty-note">No task registered ! 👀</li>
        )}
      </ul>

      {tasks.length > 0 && (
        <button onClick={() => setTasks([])} className="clear-all-btn">
          Clear All
        </button>
      )}
    </div>
  );
};

export default App;
