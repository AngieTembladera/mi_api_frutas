import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// 🧩 Conexión a MongoDB
mongoose
  .connect(process.env.MONGO_URI, { dbName: "frutasdb" })
  .then(() => console.log("✅ Conectado a MongoDB Atlas"))
  .catch((err) => console.error("❌ Error al conectar a MongoDB:", err));

// 🍎 Esquema y modelo
const frutaSchema = new mongoose.Schema({
  nombre: String,
  precio: Number,
  color: String,
});

const Fruta = mongoose.model("Fruta", frutaSchema);

// ✅ GET - Listar frutas
app.get("/api/frutas", async (req, res) => {
  const frutas = await Fruta.find();
  res.json(frutas);
});

// ✅ POST - Agregar fruta
app.post("/api/frutas", async (req, res) => {
  const nueva = new Fruta(req.body);
  await nueva.save();
  res.json({ mensaje: "Fruta agregada", fruta: nueva });
});

// ✅ PUT - Actualizar fruta
app.put("/api/frutas/:id", async (req, res) => {
  const { id } = req.params;
  const actualizada = await Fruta.findByIdAndUpdate(id, req.body, { new: true });
  res.json({ mensaje: "Fruta actualizada", fruta: actualizada });
});

// ✅ DELETE - Eliminar fruta
app.delete("/api/frutas/:id", async (req, res) => {
  const { id } = req.params;
  await Fruta.findByIdAndDelete(id);
  res.json({ mensaje: "Fruta eliminada" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en puerto ${PORT}`));
