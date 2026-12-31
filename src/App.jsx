import { useEffect, useState } from 'react'
import './App.css'

const initialTasks = [
  { id: 1, title: 'Learn React', completed: false },
  { id: 2, title: 'Learn Express', completed: false },
  { id: 3, title: 'Learn JavaScript', completed: true },
]

const storageKey = 'task-manager-tasks'

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    return Array.isArray(saved) ? saved : initialTasks
  } catch {
    return initialTasks
  }
}

function TaskForm({ title, onTitleChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="task-title">New task</label>
      <div className="add-task">
        <input
          id="task-title"
          value={title}
          onChange={event => onTitleChange(event.target.value)}
          required
        />
        <button type="submit">Add</button>
      </div>
    </form>
  )
}

function TaskItem({ task, onDelete, onToggle }) {
  return (
    <li>
      <label className="task">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className={task.completed ? 'completed' : undefined}>
          {task.title}
        </span>
      </label>
      <button type="button" onClick={() => onDelete(task.id)} aria-label={'Delete ' + task.title}>
        Delete
      </button>
    </li>
  )
}

function TaskList({ tasks, onDelete, onToggle }) {
  return (
    <ul className="task-list">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  )
}

function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [title, setTitle] = useState('')
  const [search, setSearch] = useState('')
  const [showOnlyPending, setShowOnlyPending] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks))
    } catch (error) {
      console.warn('Could not save tasks in this browser.', error)
    }
  }, [tasks])

  const query = search.trim().toLowerCase()
  const visibleTasks = tasks.filter(task =>
    (!showOnlyPending || !task.completed) &&
    task.title.toLowerCase().includes(query)
  )

  function handleAddTask(event) {
    event.preventDefault()
    const trimmedTitle = title.trim()
    if (!trimmedTitle) return

    const newTask = { id: crypto.randomUUID(), title: trimmedTitle, completed: false }
    setTasks(previousTasks => [...previousTasks, newTask])
    setTitle('')
  }

  function handleDeleteTask(id) {
    setTasks(previousTasks => previousTasks.filter(task => task.id !== id))
  }

  function handleToggleTask(id) {
    setTasks(previousTasks => previousTasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  return (
    <main>
      <h1>Task Manager</h1>
      <TaskForm title={title} onTitleChange={setTitle} onSubmit={handleAddTask} />

      <div className="filters">
        <label>
          Search tasks
          <input type="search" value={search} onChange={event => setSearch(event.target.value)} />
        </label>
        <label className="task">
          <input
            type="checkbox"
            checked={showOnlyPending}
            onChange={event => setShowOnlyPending(event.target.checked)}
          />
          Show only pending
        </label>
      </div>

      <p>Total tasks: {tasks.length}</p>
      {visibleTasks.length > 0 ? (
        <TaskList tasks={visibleTasks} onDelete={handleDeleteTask} onToggle={handleToggleTask} />
      ) : (
        <p>{tasks.length === 0 ? 'No tasks yet.' : 'No matching tasks.'}</p>
      )}
    </main>
  )
}

export default App
