import { Product } from "../models/ProductModel.js";

const getProducts = async (req, res) => {
  try {
    const userLogged = req.userLogged

    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10
    const sort = req.query.sort === "asc" ? 1 : -1
    const filter = req.query.filter

    const skip = (page - 1) * limit

    const query = { userId: userLogged.id }

    if (filter) {
      const [field, value] = filter.split(":")
      query[field] = value
    }

    const [products, total] = await Promise.all([
      Product.find(query, { userId: 0 }).sort({ createdAt: sort }).skip(skip).limit(limit),
      Product.countDocuments(query)
    ])

    res.json({
      success: true,
      data: products,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      },
      message: "Products fetched successfully"
    })
  } catch (error) {
    res.status(500).json({ success: false, error: "Error fetching products" })
  }
}

const getProduct = async (req, res) => {
  try {
    const id = req.params.id
    const foundProduct = await Product.findById(id, { userId: 0 })
    if (!foundProduct) return res.status(404).json({ error: "Not found" })
    res.json(foundProduct)
  } catch (error) {
    res.status(400).json({ error: "Invalid ID format" })
  }
}

const createProduct = async (req, res) => {
  try {
    const body = req.body
    const userLogged = req.userLogged

    const newProduct = await Product.create({
      name: body.name,
      price: body.price,
      category: body.category,
      stock: body.stock,
      available: body.stock > 0,
      userId: userLogged.id
    })

    // destructuring para eliminar el userId del objeto producto y quedarnos con el resto de la data
    const { userId, ...publicDataProduct } = newProduct.toObject()

    res.json({
      success: true,
      data: publicDataProduct,
      message: "Product created successfully"
    })
  } catch (error) {
    res.status(500).json({ success: false, error: "Error creating product" })
  }
}

const updateProduct = async (req, res) => {
  try {
    const userLogged = req.userLogged
    const id = req.params.id
    const body = req.body

    const updatedProduct = await Product.findOneAndUpdate(
      { _id: id, userId: userLogged.id },
      { ...body, available: body.stock > 0 },
      { new: true, projection: { userId: 0 } }
    )

    if (!updatedProduct) {
      return res.status(404).json({ success: false, error: "Product not found" })
    }

    res.json({
      success: true,
      data: updatedProduct,
      message: "Product updated successfully"
    })
  } catch (error) {
    res.status(400).json({ success: false, error: "Invalid ID format" })
  }
}

const deleteProduct = async (req, res) => {
  try {
    const userLogged = req.userLogged
    const { id } = req.params

    const query = userLogged.role === "admin"
      ? { _id: id }
      : { _id: id, userId: userLogged.id }

    const deletedProduct = await Product.findOneAndDelete(query)

    if (!deletedProduct) {
      return res.status(404).json({ success: false, error: "Product not found" })
    }

    const product = deletedProduct.toObject()
    delete product.userId

    res.json({ success: true, data: product, message: "Product deleted successfully" })
  } catch (error) {
    res.status(400).json({ success: false, error: "Invalid ID format" })
  }
}


const getAllProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10
    const sort = req.query.sort === "asc" ? 1 : -1
    const filter = req.query.filter

    const skip = (page - 1) * limit

    const query = {}

    if (filter) {
      const [field, value] = filter.split(":")
      query[field] = value
    }

    const [products, total] = await Promise.all([
      Product.find(query, { userId: 0 }).sort({ createdAt: sort }).skip(skip).limit(limit),
      Product.countDocuments(query)
    ])

    res.json({
      success: true,
      data: products,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      },
      message: "All products fetched successfully"
    })
  } catch (error) {
    res.status(500).json({ success: false, error: "Error fetching products" })
  }
}

export { getProducts, getProduct, createProduct, updateProduct, deleteProduct, getAllProducts}