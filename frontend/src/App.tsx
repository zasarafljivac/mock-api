import React, { useEffect, useState } from 'react'
import { fetchTodos, createTodo, toggleTodo, deleteTodo } from './api'
import type { Todo } from './types'

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTitle, setNewTitle] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [status, setStatus] = useState<string | null>(null)

  async function loadTodos() {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchTodos()
      setTodos(data)
    } catch (err: any) {
      console.error(err)
      setError(err.message ?? 'Failed to load todos')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTodos()
  }, [])

  async function handleAddTodo(e: React.FormEvent) {
    e.preventDefault()
    if (!newTitle.trim()) return

    setStatus(null)
    try {
      const created = await createTodo(newTitle.trim())
      setTodos(prev => [...prev, created])
      setNewTitle('')
      setStatus('Todo created.')
    } catch (err: any) {
      console.error(err)
      setError(err.message ?? 'Failed to create todo')
    }
  }

  async function handleToggle(todo: Todo) {
    setStatus(null)
    try {
      const updated = await toggleTodo(todo)
      setTodos(prev => prev.map(t => (t.id === updated.id ? updated : t)))
      setStatus('Todo updated.')
    } catch (err: any) {
      console.error(err)
      setError(err.message ?? 'Failed to update todo')
    }
  }

  async function handleDelete(id: string) {
    setStatus(null)
    try {
      await deleteTodo(id)
      setTodos(prev => prev.filter(t => t.id !== id))
      setStatus('Todo deleted.')
    } catch (err: any) {
      console.error(err)
      setError(err.message ?? 'Failed to delete todo')
    }
  }

  return (
    <div className="app-root">
      <div className="card">
        <h1>Todo list</h1>
        <p className="subtitle">
          Step 1 – React + Vite frontend talking to a Swagger-described mock API.
        </p>

        <form className="todo-form" onSubmit={handleAddTodo}>
          <input
            type="text"
            placeholder="Add a new task..."
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
          />
          <button type="submit" disabled={!newTitle.trim()}>
            Add
          </button>
        </form>

        {loading && <div className="status info">Loading todos…</div>}
        {error && <div className="status error">{error}</div>}

        <ul className="todo-list">
          {todos.map(todo => (
            <li key={todo.id} className="todo-item">
              <span
                className={`todo-title ${todo.completed ? 'completed' : ''}`}
              >
                {todo.title}
              </span>
              <button className="toggle" type="button" onClick={() => handleToggle(todo)}>
                {todo.completed ? 'Undo' : 'Done'}
              </button>
              <button className="delete" type="button" onClick={() => handleDelete(todo.id)}>
                Delete
              </button>
            </li>
          ))}
          {!loading && todos.length === 0 && (
            <li className="status info">No todos yet. Add your first task!</li>
          )}
        </ul>

        {status && !error && <div className="status info">{status}</div>}
      </div>
    </div>
  )
}

export default App
