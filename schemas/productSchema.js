import { z } from "zod"

const createProductSchema = z.object({
  name: z.string({ required_error: "El nombre es requerido" }).min(2, "El nombre debe tener al menos 2 caracteres"),
  price: z.number({ required_error: "El precio es requerido" }).min(0, "El precio no puede ser negativo"),
  category: z.string().optional(),
  stock: z.number({ required_error: "El stock es requerido" }).min(0, "El stock no puede ser negativo"),
})

const updateProductSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres").optional(),
  price: z.number().min(0, "El precio no puede ser negativo").optional(),
  category: z.string().optional(),
  stock: z.number().min(0, "El stock no puede ser negativo").optional(),
}).refine(data => Object.keys(data).length > 0, {
  message: "Debés enviar al menos un campo para actualizar"
})

export { createProductSchema, updateProductSchema }