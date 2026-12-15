import { useEffect, useState } from 'react'

const categories = ['Personal', 'Work', 'Study', 'Shopping', 'Other']
const priorities = ['High', 'Medium', 'Low']

export default function TaskForm({ task, onSave, onClose }) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [category, setCategory] = useState(task?.category ?? 'Personal')
  const [priority, setPriority] = useState(task?.priority ?? 'Medium')
  const [dueDate, setDueDate] = useState(task?.dueDate ?? '')
  const [error, setError] = useState('')

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      setError('Give your task a title before saving.')
      return
    }
    onSave({ title: trimmedTitle, category, priority, dueDate, completed: task?.completed ?? false })
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <form className="task-form" onSubmit={handleSubmit}>
        <div className="modal-heading">
          <div><span className="eyebrow">MAKE IT HAPPEN</span><h2>{task ? 'Edit task' : 'Add a task'}</h2></div>
          <button className="icon-button close-button" type="button" aria-label="Close" onClick={onClose}>×</button>
        </div>
        <label className="field-label" htmlFor="task-title">What needs doing?</label>
        <input autoFocus id="task-title" className="text-input" maxLength={120} placeholder="e.g. Prepare the project proposal" value={title} onChange={(event) => { setTitle(event.target.value); setError('') }} />
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-grid">
          <label className="field-label">Category<select className="text-input" value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="field-label">Priority<select className="text-input" value={priority} onChange={(event) => setPriority(event.target.value)}>{priorities.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="field-label full-field">Due date <span className="optional">· optional</span><input className="text-input" type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} /></label>
        </div>
        <div className="form-actions"><button className="button button-quiet" type="button" onClick={onClose}>Cancel</button><button className="button button-primary" type="submit">{task ? 'Save changes' : 'Create task'} <span aria-hidden="true">↗</span></button></div>
      </form>
    </div>
  )
}
