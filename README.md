# 📋 API ToDoList con Node.js + Express

![Vista previa](./vistaprevia%20express-api-todolist.png)

Una API REST sencilla para gestionar una lista de tareas (ToDoList), construida con **Node.js**, **Express** y **CORS**, con soporte para pruebas desde **Postman** y **PowerShell**.

---

## 🚀 Características
- CRUD completo de tareas:
  - **Crear** (`POST /todos`)
  - **Listar** (`GET /todos`)
  - **Actualizar** (`PUT /todos/:id`)
  - **Eliminar** (`DELETE /todos/:id`)
- Uso de **Express** para manejar rutas y middleware.
- Soporte **CORS** para peticiones desde frontend.
- Script de desarrollo con **nodemon**.
- Colección de pruebas **Postman** incluida.

---

## 🛠️ Tecnologías utilizadas
- [Node.js](https://nodejs.org/) (v22.16.0)
- [Express](https://expressjs.com/)
- [CORS](https://www.npmjs.com/package/cors)
- [Nodemon](https://www.npmjs.com/package/nodemon) (para desarrollo)
- PowerShell (para pruebas de API)
- Postman

---

## 📂 Estructura del proyecto
express-api-todolist/
├── node_modules/
├── public/
│ └── index.html
├── src/
│ └── app.js
├── package.json
├── package-lock.json
├── tests.ps1
├── todo-api.postman_collection.json
└── vistaprevia express-api-todolist.png


---

## ⚙️ Instalación y uso

1. **Clonar repositorio**
   ```bash
   git clone https://github.com/alejandrabarcena/express-api-todolist.git
   cd express-api-todolist


Instalar dependencias

npm install


Iniciar en desarrollo

npm run dev


El servidor se ejecutará en:
http://localhost:5000

Iniciar en producción

npm start

📡 Endpoints de la API
Método	Endpoint	Descripción	Body (JSON)
GET	/todos	Lista todas las tareas	-
POST	/todos	Crea una nueva tarea	{ "title": "Nombre de la tarea" }
PUT	/todos/:id	Actualiza una tarea	{ "title": "Nuevo título", "completed": true }
DELETE	/todos/:id	Elimina una tarea	-
🧪 Pruebas con PowerShell
# Crear tarea
$body = @{ title = "Tarea desde PowerShell" } | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:5000/todos" -Method POST -ContentType "application/json" -Body $body

# Listar tareas
Invoke-RestMethod -Uri "http://localhost:5000/todos" -Method GET

# Actualizar tarea
$update = @{ title = "Tarea editada"; completed = $true } | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:5000/todos/1" -Method PUT -ContentType "application/json" -Body $update

# Eliminar tarea
Invoke-RestMethod -Uri "http://localhost:5000/todos/1" -Method DELETE

🧪 Pruebas con Postman

Importar el archivo todo-api.postman_collection.json incluido en el repositorio.

Ejecutar las peticiones en el orden GET → POST → PUT → DELETE para verificar funcionamiento.

✨ Autor

Alejandra Bárcena
💻 Desarrolladora Full Stack en formación
📌 Proyecto educativo para práctica de APIs REST con Node.js y Express
