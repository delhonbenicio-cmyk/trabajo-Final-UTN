import "dotenv/config"
import express from 'express'
import { connectDb } from './config/mongoDbConection.js';
import { ProductRouter } from './routes/productRouter.js';
import { AuthRouter } from './routes/authRouter.js';
import { authMiddleware } from './middlewares/authMiddleware.js';

const server = express()
server.use(express.json())

const PORT = process.env.PORT || 3001

server.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API REST con Express y MongoDB"
  })
})

server.use("/api/products", authMiddleware, ProductRouter)
server.use("/api/auth", AuthRouter)

server.listen(PORT, () => {
  connectDb()
  console.log(`Servidor en escucha por el puerto http://localhost:${PORT}`)
})

export { server }