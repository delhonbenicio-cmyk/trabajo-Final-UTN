import "dotenv/config"

console.log("MONGODB_URI =", process.env.MONGODB_URI)
console.log("PORT =", process.env.PORT)

import express from 'express'
import { connectDb } from './config/mongoDbConection.js';
import { ProductRouter } from './routes/productRouter.js';
import { AuthRouter } from './routes/authRouter.js';
import { authMiddleware } from './middlewares/authMiddleware.js';
import { errorHandler } from './middlewares/errorMiddleware.js';
import morgan from "morgan";

const server = express()
server.use(morgan("dev"))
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

server.use(errorHandler)

server.listen(PORT, () => {
  connectDb()
  console.log(`Servidor en escucha por el puerto http://localhost:${PORT}`)
})

export { server }