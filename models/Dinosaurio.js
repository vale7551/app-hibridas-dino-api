import mongoose from "mongoose";

const dinoSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    periodo: {
      type: String,
      enum: ["Triásico", "Jurásico", "Cretácico"],
      required: true,
    },
    dieta: {
      type: String,
      enum: ["Herbívoro", "Carnívoro", "Omnívoro"],
      required: true,
    },
    longitud_m: { type: Number, min: 0 },
    descubierto_en: String,
    paleontologo: { type: mongoose.Schema.Types.ObjectId, ref: "Paleontologo" },
  },
  { timestamps: true }
);

export default mongoose.model("Dinosaurio", dinoSchema);
