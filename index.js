import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import routerAPI from "./routers/index.js";
import errorHandler from "./middlewares/errorHandler.js";

dotenv.config();
const PORT = process.env.PORT || 3000;
const URI_DB = process.env.URI_DB || process.env.MONGO_URI;

const app = express();

app.use(cors());
app.use(express.json());
app.use("/", express.static("public"));

app.get("/", (req, res) => {
  res.send("<h1>API de Dinosaurios 🦖</h1>");
});

// Conectar a la DB solo si hay URI_DB
if (URI_DB) {
  mongoose.connect(URI_DB);
  const db = mongoose.connection;
  db.on("error", () => console.error("No nos podemos conectar con la DB 🔴"));
  db.once("open", () => console.info("Conexión correcta con la DB 🟢"));
} else {
  console.warn("⚠️ No hay URI_DB en .env — arrancando en modo prueba SIN DB");
}

// Montar rutas (patrón del profe)
routerAPI(app);

// 404
app.use((req, res) => res.status(404).json({ message: "Ruta no encontrada" }));

// error handler (al final)
app.use(errorHandler);

app.listen(PORT, () => console.log("🟢 API en el puerto " + PORT));
