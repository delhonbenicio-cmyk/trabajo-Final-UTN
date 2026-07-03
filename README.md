# API REST con Express y MongoDB

API REST con autenticación JWT, roles de usuario, validación con Zod y query params opcionales.

## Stack

- Express
- MongoDB Atlas + Mongoose
- JWT
- Bcryptjs
- Zod
- Morgan
- CORS
- Dotenv

## Estructura MVC
├── config/
│   └── mongoDbConection.js
├── controllers/
│   ├── authControllers.js
│   └── productControllers.js
├── middlewares/
│   ├── authMiddleware.js
│   ├── authorizeMiddleware.js
│   ├── errorMiddleware.js
│   ├── limiterMiddleware.js
│   └── validateMiddleware.js
├── models/
│   ├── ProductModel.js
│   └── UserModel.js
├── routes/
│   ├── authRouter.js
│   └── productRouter.js
├── schemas/
│   ├── authSchema.js
│   └── productSchema.js
├── test/
│    └──productsTest.js
├── .env.example
└── app.js

## Instalación

``bash
npm install
cp .env.example .env
``

Completá el ".env" con tus valores y corré:

```
bash
npm run dev
```

## Variables de entorno

PORT=3001
MONGODB_URI=mongodb+srv://usuario:password@cluster0.xxxxx.mongodb.net/db_backend_utn?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=tu_clave_secreta

## Endpoints

### Auth (públicos)

| Método | Ruta | Descripción |
| POST | /api/auth/register | Registra usuario y devuelve token |
| POST | /api/auth/login | Loguea usuario y devuelve token |

### Productos (privados, rol user)

| Método | Ruta | Descripción |
| GET | /api/products | Lista productos del usuario autenticado |
| GET | /api/products/:id | Obtiene un producto por ID |
| POST | /api/products | Crea un producto |
| PATCH | /api/products/:id | Actualiza un producto propio |
| DELETE | /api/products/:id | Elimina un producto propio |

### Productos (privados, rol admin)

| Método | Ruta | Descripción |
| GET | /api/products/all | Lista todos los productos |
| DELETE | /api/products/admin/:id | Elimina cualquier producto |

## Query params opcionales

Disponibles en `GET /api/products` y `GET /api/products/all`:

| Param | Descripción | Ejemplo |
| page | Número de página | ?page=2 |
| limit | Resultados por página | ?limit=5 |
| sort | Orden: asc o desc | ?sort=asc |
| filter | Filtro por campo:valor | ?filter=category:electronica |

Ejemplo completo:
GET /api/products?page=1&limit=5&sort=asc&filter=category:electronica

## Ejemplos de requests

### Register

```json
POST /api/auth/register
{
  "username": "beni",
  "email": "beni@test.com",
  "password": "Secreto123!"
}
```

### Login

```json
POST /api/auth/login
{
  "email": "beni@test.com",
  "password": "Secreto123!"
}
```

### Crear producto

```json
POST /api/products
Authorization: Bearer <token>

{
  "name": "Notebook",
  "price": 1500,
  "category": "electronica",
  "stock": 10
}
```

### Actualizar producto

```json
PATCH /api/products/:id
Authorization: Bearer <token>

{
  "price": 1200,
  "stock": 5
}
```

## Colección de pruebas

Importá el archivo `coleccion-bruno.json` en Bruno para probar todos los endpoints.

## Errores

Todos los errores siguen el formato:

```json
{
  "success": false,
  "error": "Descripción del error"
}
```

| Código | Situación |
| 400 | Datos inválidos |
| 401 | Token ausente o expirado |
| 403 | Sin permiso |
| 404 | Recurso no encontrado |
| 409 | Email duplicado |
| 429 | Demasiados intentos de login |
| 500 | Error interno |