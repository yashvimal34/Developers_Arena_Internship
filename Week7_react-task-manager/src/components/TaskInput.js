import { useState } from "react";

function TaskInput({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Personal");

  function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    onAddTask({ title: cleanTitle, category });
    setTitle("");
    setCategory("Personal");
  }

  return (
    <form className="task-input-form" onSubmit={handleSubmit}>
      <label className="field-label" htmlFor="task-title">Task</label>
      <div className="input-row">
        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What do you need to do?"
          maxLength={120}
          required
        />
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Task category">
          <option>Personal</option>
          <option>Work</option>
          <option>Study</option>
          <option>Other</option>
        </select>
        <button type="submit" className="add-button">Add task</button>
      </div>
    </form>
  );
}

export default TaskInput;