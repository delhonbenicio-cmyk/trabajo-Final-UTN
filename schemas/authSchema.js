import { z } from "zod"

const registerSchema = z.object({
  username: z.string({ required_error: "El nombre de usuario es requerido" }).min(2, "El usuario debe tener al menos 2 caracteres"),
  email: z.string({ required_error: "El email es requerido" }).email("Formato de email inválido"),
  password: z.string({ required_error: "La contraseña es requerida" }).min(8, "La contraseña debe tener al menos 8 caracteres"),
})

const loginSchema = z.object({
  email: z.string({ required_error: "El email es requerido" }).email("Formato de email inválido"),
  password: z.string({ required_error: "La contraseña es requerida" }).min(1, "La contraseña no puede estar vacía"),
})

export { registerSchema, loginSchema }