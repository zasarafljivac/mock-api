import type { Todo } from './types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001'

export async function fetchTodos(): Promise<Todo[]> {
  const res = await fetch(`${API_BASE_URL}/todos`)
  if (!res.ok) {
    throw new Error(`Failed to fetch todos: ${res.statusText}`)
  }
  return res.json()
}

export async function createTodo(title: string): Promise<Todo> {
  const res = await fetch(`${API_BASE_URL}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  })
  if (!res.ok) {
    throw new Error(`Failed to create todo: ${res.statusText}`)
  }
  return res.json()
}

export async function toggleTodo(todo: Todo): Promise<Todo> {
  const res = await fetch(`${API_BASE_URL}/todos/${todo.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed: !todo.completed }),
  })
  if (!res.ok) {
    throw new Error(`Failed to update todo: ${res.statusText}`)
  }
  return res.json()
}

export async function deleteTodo(id: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/todos/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) {
    throw new Error(`Failed to delete todo: ${res.statusText}`)
  }
}
