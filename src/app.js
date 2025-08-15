const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

// 🔹 servir /public (index.html vive ahí)
app.use(express.static('public'));

// rutas de verificación
app.get('/health', (req, res) => res.json({ status: 'up', port: PORT }));

// datos en memoria
let todos = [
  { id: 1, title: "Aprender Express", completed: false },
  { id: 2, title: "Hacer API ToDoList", completed: false }
];

// API ToDos
app.get('/todos', (req, res) => res.json(todos));

app.post('/todos', (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "El título es requerido" });
  const newTodo = { id: (todos.at(-1)?.id || 0) + 1, title, completed: false };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

app.put('/todos/:id', (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;
  const todo = todos.find(t => t.id == id);
  if (!todo) return res.status(404).json({ error: "Tarea no encontrada" });
  if (title !== undefined) todo.title = title;
  if (completed !== undefined) todo.completed = completed;
  res.json(todo);
});

app.delete('/todos/:id', (req, res) => {
  const { id } = req.params;
  todos = todos.filter(t => t.id != id);
  res.json({ message: "Tarea eliminada" });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
