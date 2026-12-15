import { useEffect, useMemo, useRef, useState } from 'react'
import StatsCard from './components/StatsCard.jsx'
import TaskForm from './components/TaskForm.jsx'
import TaskItem from './components/TaskItem.jsx'
import AuthPage from './components/AuthPage.jsx'
import { useTodos } from './hooks/useTodos.js'
import './App.css'

const filters = [
  { id: 'all', label: 'All tasks', icon: '▤' },
  { id: 'active', label: 'In progress', icon: '◷' },
  { id: 'completed', label: 'Completed', icon: '✓' },
  { id: 'today', label: 'Due today', icon: '▦' },
  { id: 'upcoming', label: 'Upcoming', icon: '↗' },
]
const categories = ['Personal', 'Work', 'Study', 'Shopping', 'Other']

function dateKey(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function EmptyState({ filter, onCreate }) {
  const isSearch = filter === 'search'
  return (
    <div className="empty-state">
      <div className="empty-illustration"><span>✓</span><i /></div>
      <h3>{isSearch ? 'No matching tasks' : filter === 'completed' ? 'Nothing completed yet' : 'A little room to breathe'}</h3>
      <p>{isSearch ? 'Try another search or clear your filters.' : 'Your task list is clear. Add a task when something comes to mind.'}</p>
      {!isSearch && <button className="button button-primary" type="button" onClick={onCreate}>＋ Add your first task</button>}
    </div>
  )
}

function App() {
  const [page, setPage] = useState(() => {
    const route = window.location.pathname.replace(/\/$/, '')
    return route === '/login' || route === '/signup' ? route.slice(1) : 'home'
  })
  const [displayName, setDisplayName] = useState('D')
  const { tasks, addTask, updateTask, deleteTask } = useTodos()
  const [filter, setFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [search, setSearch] = useState('')
  const searchInput = useRef(null)
  const [formTask, setFormTask] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)

  const completedCount = tasks.filter((task) => task.completed).length
  const activeCount = tasks.length - completedCount
  const completion = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0
  const visibleTasks = useMemo(() => {
    const today = dateKey()
    const query = search.trim().toLowerCase()
    return tasks.filter((task) => {
      const matchesFilter = filter === 'all'
        || (filter === 'active' && !task.completed)
        || (filter === 'completed' && task.completed)
        || (filter === 'today' && task.dueDate === today && !task.completed)
        || (filter === 'upcoming' && task.dueDate > today && !task.completed)
      return matchesFilter && (!categoryFilter || task.category === categoryFilter)
        && (!query || task.title.toLowerCase().includes(query))
    }).sort((a, b) => Number(a.completed) - Number(b.completed) || (a.dueDate || '9999').localeCompare(b.dueDate || '9999'))
  }, [tasks, filter, categoryFilter, search])

  const currentFilter = filters.find((item) => item.id === filter)
  const heading = categoryFilter || (currentFilter?.label ?? 'All tasks')
  const dateLabel = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())

  useEffect(() => {
    function syncRoute() {
      const route = window.location.pathname.replace(/\/$/, '')
      setPage(route === '/login' || route === '/signup' ? route.slice(1) : 'home')
    }
    window.addEventListener('popstate', syncRoute)
    return () => window.removeEventListener('popstate', syncRoute)
  }, [])

  useEffect(() => {
    function focusSearch(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchInput.current?.focus()
      }
    }
    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  function openCreate() {
    setFormTask(null)
    setIsFormOpen(true)
  }

  function saveTask(taskData) {
    if (formTask) updateTask(formTask.id, taskData)
    else addTask(taskData)
    setIsFormOpen(false)
    setFormTask(null)
  }

  function selectFilter(id) {
    setFilter(id)
    setCategoryFilter('')
  }

  function navigate(nextPage) {
    const path = nextPage === 'home' ? '/' : `/${nextPage}`
    window.history.pushState(null, '', path)
    setPage(nextPage)
  }

  if (page !== 'home') {
    return <AuthPage mode={page} onModeChange={navigate} onSuccess={(name) => { setDisplayName(name.slice(0, 1).toUpperCase()); navigate('home') }} onHome={() => navigate('home')} />
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home" onClick={() => { selectFilter('all'); setSearch('') }}><span className="brand-mark"><i /><i /><i /></span><span>daymark<span className="brand-period">.</span></span></a>
        <div className="side-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Task views">
          {filters.map((item) => <button key={item.id} className={`nav-item ${filter === item.id && !categoryFilter ? 'selected' : ''}`} type="button" onClick={() => selectFilter(item.id)}><span className="nav-icon">{item.icon}</span>{item.label}<span className="nav-count">{item.id === 'all' ? tasks.length : item.id === 'active' ? activeCount : item.id === 'completed' ? completedCount : tasks.filter((task) => !task.completed && (item.id === 'today' ? task.dueDate === dateKey() : task.dueDate > dateKey())).length}</span></button>)}
        </nav>
        <div className="side-label category-label">CATEGORIES <button type="button" aria-label="Add task" onClick={openCreate}>＋</button></div>
        <nav className="category-nav" aria-label="Task categories">
          {categories.map((category, index) => <button key={category} className={`category-nav-item ${categoryFilter === category ? 'selected' : ''}`} type="button" onClick={() => { setCategoryFilter(category); setFilter('all') }}><span className={`category-dot dot-${index}`} />{category}<span className="nav-count">{tasks.filter((task) => task.category === category).length}</span></button>)}
        </nav>
        <div className="sidebar-bottom"><div className="week-card"><div className="week-top"><span className="week-sun">✳</span><span>YOUR WEEK</span></div><strong>{completion}%</strong><p>of your tasks complete</p><div className="progress-track"><span style={{ width: `${completion}%` }} /></div></div><div className="profile"><div className="avatar">D</div><div><strong>My workspace</strong><span>Personal plan</span></div><span className="profile-dots">···</span></div></div>
      </aside>

      <main className="main-panel" id="home">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <strong>{heading}</strong></div><div className="topbar-right"><span className="today-label"><i /> All changes saved</span><button className="auth-entry" type="button" onClick={() => navigate('login')}>Sign in</button><button className="auth-entry auth-entry-primary" type="button" onClick={() => navigate('signup')}>Sign up</button><div className="top-avatar">{displayName}</div></div></header>
        <div className="dashboard-content">
          <section className="welcome-row"><div><div className="date-eyebrow">{dateLabel.toUpperCase()}</div><h1>Make today <span>count.</span></h1><p className="welcome-copy">A clear mind starts with a clear plan. Let’s get into it.</p></div><button className="button button-primary add-button" onClick={openCreate} type="button"><span className="plus">＋</span> Add a task</button></section>

          <section className="stats-grid" aria-label="Task statistics">
            <StatsCard label="Total tasks" value={tasks.length} detail="Across your workspace" tone="stat-total" />
            <StatsCard label="In progress" value={activeCount} detail={activeCount ? 'Keep the momentum going' : 'You’re all caught up'} tone="stat-active" />
            <StatsCard label="Completed" value={completedCount} detail={tasks.length ? `${completion}% of all tasks` : 'Your wins show up here'} tone="stat-done" />
          </section>

          <section className="tasks-section">
            <div className="section-heading"><div><span className="section-kicker">YOUR PLAN</span><h2>{heading}<span className="task-total">{visibleTasks.length}</span></h2></div><div className="task-toolbar"><label className="search-box"><span aria-hidden="true">⌕</span><input ref={searchInput} aria-label="Search tasks" placeholder="Search tasks..." value={search} onChange={(event) => setSearch(event.target.value)} />{search && <button type="button" aria-label="Clear search" onClick={() => setSearch('')}>×</button>}<kbd>⌘ K</kbd></label><button className="sort-button" type="button" onClick={() => { setFilter('all'); setCategoryFilter('') }} title="Show all tasks">☷ <span>View</span></button></div></div>
            <div className="task-list">
              {visibleTasks.length ? visibleTasks.map((task) => <TaskItem key={task.id} task={task} onToggle={(item) => updateTask(item.id, { completed: !item.completed })} onEdit={(item) => { setFormTask(item); setIsFormOpen(true) }} onDelete={deleteTask} />) : <EmptyState filter={search || categoryFilter ? 'search' : filter} onCreate={openCreate} />}
            </div>
            {visibleTasks.length > 0 && <div className="list-footer"><span>Showing <strong>{visibleTasks.length}</strong> of {tasks.length} tasks</span><span>Small steps, steady progress <b>✳</b></span></div>}
          </section>
          <footer className="app-footer"><span>Made for the things that matter.</span><span>DAYMARK <b>·</b> 2026</span></footer>
        </div>
      </main>
      {isFormOpen && <TaskForm task={formTask} onSave={saveTask} onClose={() => { setIsFormOpen(false); setFormTask(null) }} />}
    </div>
  )
}

export default App
