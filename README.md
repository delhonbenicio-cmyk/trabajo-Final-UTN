API RESTful con autenticación JWT y arquitectura MVC. Cada usuario solo puede gestionar sus propios productos.

## Stack
- Node.js + Express 
- MongoDB + Mongoose
- JWT + bcryptjs

## Instalación

bash
npm install
cp .env.example .env

npm run dev


## Variables de entorno

env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/db_backend_utn
JWT_SECRET=tu_clave_secreta


## Endpoints

### Auth (públicos)
- `POST /api/auth/register` — Registra usuario
- `POST /api/auth/login` — Login, devuelve token

### Productos (requieren `Authorization: Bearer <token>`)
- `GET /api/products` — Lista tus productos
- `GET /api/products/:id` — Obtiene un producto
- `POST /api/products` — Crea un producto
- `PATCH /api/products/:id` — Actualiza un producto
- `DELETE /api/products/:id` — Elimina un producto

## Ejemplos

**Register**
json
POST /api/auth/register
{
  "username": "testUTN",
  "email": "testUTN@mail.com",
  "password": "Segura123!"
}

**Crear producto**
json
POST /api/products
Authorization: Bearer <token>
{
  "name": "Notebook",
  "price": 1000,
  "category": "Tecnología",
  "stock": 5
}
