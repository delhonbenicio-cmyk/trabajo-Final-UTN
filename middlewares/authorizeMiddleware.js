const authorize = (...roles) => (req, res, next) => {
  if (!req.userLogged) {
    return res.status(401).json({ success: false, error: "Unauthorized" })
  }

  if (!roles.includes(req.userLogged.role)) {
    return res.status(403).json({ success: false, error: "Forbidden: no tenés permiso para realizar esta acción" })
  }

  next()
}

export { authorize }