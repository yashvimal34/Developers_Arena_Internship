import { useState } from "react";

function TaskItem({ task, onDeleteTask, onEditTask, onToggleTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedCategory, setEditedCategory] = useState(task.category);

  function saveEdit(event) {
    event.preventDefault();
    const cleanTitle = editedTitle.trim();
    if (!cleanTitle) return;
    onEditTask(task.id, { title: cleanTitle, category: editedCategory });
    setIsEditing(false);
  }

  function cancelEdit() {
    setEditedTitle(task.title);
    setEditedCategory(task.category);
    setIsEditing(false);
  }

  return (
    <li className={task.completed ? "task-item completed" : "task-item"}>
      {isEditing ? (
        <form className="edit-form" onSubmit={saveEdit}>
          <input
            value={editedTitle}
            onChange={(event) => setEditedTitle(event.target.value)}
            aria-label="Edit task title"
            maxLength={120}
            required
            autoFocus
          />
          <select value={editedCategory} onChange={(event) => setEditedCategory(event.target.value)} aria-label="Edit task category">
            <option>Personal</option><option>Work</option><option>Study</option><option>Other</option>
          </select>
          <button type="submit" className="text-button save-button">Save</button>
          <button type="button" className="text-button" onClick={cancelEdit}>Cancel</button>
        </form>
      ) : (
        <>
          <label className="task-main">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggleTask(task.id)}
              aria-label={`Mark ${task.title} as ${task.completed ? "active" : "completed"}`}
            />
            <span className="task-title">{task.title}</span>
          </label>
          <span className="task-category">{task.category}</span>
          <div className="task-actions">
            <button
              type="button"
              className="text-button"
              disabled={task.completed}
              onClick={() => {
                setEditedTitle(task.title);
                setEditedCategory(task.category);
                setIsEditing(true);
              }}
            >Edit</button>
            <button type="button" className="text-button delete-button" onClick={() => onDeleteTask(task.id)}>Delete</button>
          </div>
        </>
      )}
    </li>
  );
}

export default TaskItem;