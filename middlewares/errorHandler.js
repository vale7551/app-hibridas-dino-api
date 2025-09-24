export default (err, req, res, next) => {
  console.error(err);
  if (err?.name === "ValidationError") {
    return res
      .status(400)
      .json({ message: "Datos inválidos", errors: err.errors });
  }
  res.status(500).json({ message: "Error del servidor" });
};
