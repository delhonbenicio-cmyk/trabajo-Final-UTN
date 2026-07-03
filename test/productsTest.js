import request from "supertest"
import jwt from "jsonwebtoken"
import { server } from "../app.js"
import { Product } from "../models/ProductModel.js"

describe("GET /api/products", () => {
  it("debe devolver solo los productos del usuario autenticado", async () => {
    const token = jwt.sign(
      {
        id: "685123456789012345678901",
        email: "test@test.com"
      },
      process.env.JWT_SECRET, { expiresIn: "1h" }
    )

    jest.spyOn(Product, "find").mockReturnValue({
      sort: jest.fn().mockReturnThis(),
      skip: jest.fn().mockReturnThis(),
      limit: jest.fn().mockResolvedValue([
        {
          _id: "1",
          name: "Notebook",
          price: 1000,
          category: "Tecnología",
          stock: 10,
          available: true
        }
      ])
    })

    jest.spyOn(Product, "countDocuments").mockResolvedValue(1)

    const response = await request(server)
      .get("/api/products")
      .set("Authorization", `Bearer ${token}`)

    expect(response.status).toBe(200)
    expect(response.body.success).toBe(true)
    expect(response.body.data).toHaveLength(1)
    expect(response.body.data[0].name).toBe("Notebook")
    expect(response.body.meta).toBeDefined()
  })
})