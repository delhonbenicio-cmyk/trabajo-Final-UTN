import { Router } from "express";
import { validate } from "../middlewares/validateMiddleware.js";
import { createProductSchema, updateProductSchema } from "../schemas/productSchema.js";
import { authorize } from "../middlewares/authorizeMiddleware.js";
import { getProducts, getProduct, createProduct, updateProduct, deleteProduct, getAllProducts } from "../controllers/productControllers.js";

const ProductRouter = Router()

ProductRouter.get("/all", authorize("admin"), getAllProducts)
ProductRouter.get("/", getProducts)
ProductRouter.get("/:id", getProduct)
ProductRouter.post("/", validate(createProductSchema), createProduct)
ProductRouter.patch("/:id", validate(updateProductSchema), updateProduct)
ProductRouter.delete("/:id", deleteProduct)

export { ProductRouter }