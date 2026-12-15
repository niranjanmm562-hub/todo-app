const STORAGE_KEY = 'daymark-tasks'

export function loadTasks() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return []
    const parsed = JSON.parse(saved)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((task) => task && typeof task.id === 'string' && typeof task.title === 'string')
      .map((task) => ({
        id: task.id,
        title: task.title,
        category: ['Personal', 'Work', 'Study', 'Shopping', 'Other'].includes(task.category) ? task.category : 'Other',
        priority: ['High', 'Medium', 'Low'].includes(task.priority) ? task.priority : 'Medium',
        completed: task.completed === true,
        dueDate: typeof task.dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(task.dueDate) ? task.dueDate : '',
        createdAt: Number.isNaN(Date.parse(task.createdAt)) ? new Date().toISOString() : task.createdAt,
      }))
  } catch {
    return []
  }
}

export function saveTasks(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    // Storage can be unavailable in private or restricted browser contexts.
  }
}
