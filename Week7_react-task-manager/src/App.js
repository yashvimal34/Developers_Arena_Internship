import { useEffect, useState } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import "./App.css";

const STORAGE_KEY = "react-task-manager-tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");

  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY);
      if (savedTasks) {
        const parsedTasks = JSON.parse(savedTasks);
        if (Array.isArray(parsedTasks)) setTasks(parsedTasks);
      }
    } catch (error) {
      console.error("Unable to load saved tasks:", error);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(details) {
    const newTask = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      title: details.title,
      category: details.category,
      completed: false,
      createdAt: Date.now()
    };
    setTasks((current) => [newTask, ...current]);
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function editTask(id, details) {
    setTasks((current) => current.map((task) =>
      task.id === id ? { ...task, title: details.title, category: details.category } : task
    ));
  }

  function toggleTask(id) {
    setTasks((current) => current.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }

  const visibleTasks = tasks
    .filter((task) => {
      if (filter === "active") return !task.completed;
      if (filter === "completed") return task.completed;
      return true;
    })
    .sort((a, b) => {
      if (sortOrder === "oldest") return a.createdAt - b.createdAt;
      if (sortOrder === "alphabetical") return a.title.localeCompare(b.title);
      return b.createdAt - a.createdAt;
    });

  return (
    <main className="app">
      <header className="app-header">
        <p className="app-label">TASK MANAGER</p>
        <h1>My Tasks</h1>
        <p className="app-description">Add, organize, and keep track of your tasks.</p>
      </header>

      <section className="task-manager" aria-label="Task manager">
        <TaskInput onAddTask={addTask} />

        <div className="task-controls">
          <div className="filter-controls" aria-label="Filter tasks">
            {["all", "active", "completed"].map((value) => (
              <button
                key={value}
                type="button"
                className={filter === value ? "filter-button selected" : "filter-button"}
                onClick={() => setFilter(value)}
              >
                {value.charAt(0).toUpperCase() + value.slice(1)}
              </button>
            ))}
          </div>

          <label className="sort-control">
            Sort:
            <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="alphabetical">Alphabetical</option>
            </select>
          </label>
        </div>

        <TaskList
          tasks={visibleTasks}
          onDeleteTask={deleteTask}
          onEditTask={editTask}
          onToggleTask={toggleTask}
        />

        <p className="task-count">
          {tasks.filter((task) => !task.completed).length} active ·{" "}
          {tasks.filter((task) => task.completed).length} completed
        </p>
      </section>
    </main>
  );
}

export default App;