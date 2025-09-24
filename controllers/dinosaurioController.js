import Dinosaurio from "../models/Dinosaurio.js";

export const listar = async (req, res, next) => {
  try {
    const {
      nombre,
      periodo,
      dieta,
      minLong,
      maxLong,
      limit = 50,
      sort,
    } = req.query;
    const q = {};
    if (nombre) q.nombre = { $regex: nombre, $options: "i" };
    if (periodo) q.periodo = periodo;
    if (dieta) q.dieta = dieta;
    if (minLong) q.longitud_m = { ...q.longitud_m, $gte: Number(minLong) };
    if (maxLong) q.longitud_m = { ...q.longitud_m, $lte: Number(maxLong) };

    const dinos = await Dinosaurio.find(q)
      .limit(Number(limit))
      .sort(sort || "nombre")
      .populate("paleontologo", "nombre");
    res.json(dinos);
  } catch (err) {
    next(err);
  }
};

export const obtenerPorId = async (req, res, next) => {
  try {
    const d = await Dinosaurio.findById(req.params.id).populate("paleontologo");
    if (!d) return res.status(404).json({ message: "No encontrado" });
    res.json(d);
  } catch (err) {
    next(err);
  }
};

export const crear = async (req, res, next) => {
  try {
    const nuevo = new Dinosaurio(req.body);
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (err) {
    next(err);
  }
};

export const actualizar = async (req, res, next) => {
  try {
    const actualizado = await Dinosaurio.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!actualizado) return res.status(404).json({ message: "No encontrado" });
    res.json(actualizado);
  } catch (err) {
    next(err);
  }
};

export const eliminar = async (req, res, next) => {
  try {
    const eliminado = await Dinosaurio.findByIdAndDelete(req.params.id);
    if (!eliminado) return res.status(404).json({ message: "No encontrado" });
    res.json({ message: "Eliminado correctamente" });
  } catch (err) {
    next(err);
  }
};
