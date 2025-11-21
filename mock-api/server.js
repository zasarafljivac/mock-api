const express = require('express')
const cors = require('cors')
const swaggerUi = require('swagger-ui-express')
const YAML = require('yamljs')

const app = express()
const port = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

const swaggerDocument = YAML.load('./openapi.yaml')
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))

let todos = [
  { id: '1', title: 'Buy milk', completed: false },
  { id: '2', title: 'Learn AWS SAM', completed: false },
  { id: '3', title: 'Play with React + Vite', completed: true },
]

app.get('/todos', (req, res) => {
  res.json(todos)
})

app.post('/todos', (req, res) => {
  const { title } = req.body
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ message: 'title is required' })
  }
  const id = String(Date.now())
  const todo = { id, title, completed: false }
  todos.push(todo)
  res.status(201).json(todo)
})

app.put('/todos/:id', (req, res) => {
  const { id } = req.params
  const { title, completed } = req.body
  const idx = todos.findIndex(t => t.id === id)
  if (idx === -1) {
    return res.status(404).json({ message: 'Todo not found' })
  }
  if (typeof title === 'string') {
    todos[idx].title = title
  }
  if (typeof completed === 'boolean') {
    todos[idx].completed = completed
  }
  res.json(todos[idx])
})

app.delete('/todos/:id', (req, res) => {
  const { id } = req.params
  const exists = todos.some(t => t.id === id)
  todos = todos.filter(t => t.id !== id)
  if (!exists) {
    return res.status(404).json({ message: 'Todo not found' })
  }
  res.status(204).send()
})

app.listen(port, () => {
  console.log(`Mock Todo API listening at http://localhost:${port}`)
  console.log(`Swagger UI available at http://localhost:${port}/docs`)
})
