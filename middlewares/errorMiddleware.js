const errorHandler = (err, req, res, next) => {
  console.error(err.stack)

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0]
    return res.status(409).json({ success: false, error: `El campo "${field}" ya está en uso` })
  }

  if (err.name === "CastError") {
    return res.status(400).json({ success: false, error: `ID inválido: ${err.value}` })
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({ success: false, error: err.message })
  }

  res.status(err.statusCode || 500).json({ success: false, error: err.message || "Error interno del servidor" })
}

export { errorHandler }