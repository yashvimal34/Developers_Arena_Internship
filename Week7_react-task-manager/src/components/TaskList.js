import TaskItem from "./TaskItem";

function TaskList({ tasks, onDeleteTask, onEditTask, onToggleTask }) {
  if (tasks.length === 0) return <p className="empty-message">No tasks to show.</p>;

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDeleteTask={onDeleteTask}
          onEditTask={onEditTask}
          onToggleTask={onToggleTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;