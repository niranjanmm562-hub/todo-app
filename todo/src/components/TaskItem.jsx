function formatDate(date) {
  if (!date) return ''
  const [year, month, day] = date.split('-').map(Number)
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(new Date(year, month - 1, day))
}

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <article className={`task-row ${task.completed ? 'is-completed' : ''}`}>
      <button className="check-button" type="button" aria-label={task.completed ? `Mark ${task.title} as active` : `Complete ${task.title}`} onClick={() => onToggle(task)}>{task.completed && <span>✓</span>}</button>
      <div className="task-copy"><h3>{task.title}</h3><div className="task-meta"><span className={`category-tag category-${task.category.toLowerCase()}`}>{task.category}</span><span className={`priority-tag priority-${(task.priority ?? 'Medium').toLowerCase()}`}><i />{task.priority ?? 'Medium'}</span>{task.dueDate && <span className="due-date">Due {formatDate(task.dueDate)}</span>}<span className="created-date">Added {new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(new Date(task.createdAt))}</span></div></div>
      <div className="task-actions"><button className="icon-button" type="button" aria-label={`Edit ${task.title}`} onClick={() => onEdit(task)}>✎</button><button className="icon-button delete-action" type="button" aria-label={`Delete ${task.title}`} onClick={() => onDelete(task.id)}>×</button></div>
    </article>
  )
}
