import Paleontologo from "../models/Paleontologo.js";

export const listar = async (req, res, next) => {
  try {
    const docs = await Paleontologo.find().limit(100);
    res.json(docs);
  } catch (err) {
    next(err);
  }
};

export const obtenerPorId = async (req, res, next) => {
  try {
    const d = await Paleontologo.findById(req.params.id);
    if (!d) return res.status(404).json({ message: "No encontrado" });
    res.json(d);
  } catch (err) {
    next(err);
  }
};

export const crear = async (req, res, next) => {
  try {
    const nuevo = new Paleontologo(req.body);
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (err) {
    next(err);
  }
};

export const actualizar = async (req, res, next) => {
  try {
    const actualizado = await Paleontologo.findByIdAndUpdate(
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
    const eliminado = await Paleontologo.findByIdAndDelete(req.params.id);
    if (!eliminado) return res.status(404).json({ message: "No encontrado" });
    res.json({ message: "Eliminado correctamente" });
  } catch (err) {
    next(err);
  }
};
