import { Router } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const router = Router();

//Configuración necesaria para usar __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//Ruta centralizada al archivo JSON
const DATA_PATH = path.join(__dirname, "../data/repertorio.json");

//Ruta de inicio
router.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
});

//Obtener todo el repertorio
router.get("/canciones", (req, res) => {
    const data = fs.readFileSync(DATA_PATH, "utf-8");
    const repertorio = JSON.parse(data);
    res.json(repertorio);
});

//Agregar una nueva canción al repertorio, contiene una validación de datos obligatorios, no se como enviar el mensaje u.u
router.post("/canciones", (req, res) => {
  const { titulo, artista, tono } = req.body;
  if (!titulo || !artista || !tono) {
    return res.status(400).json({ message: "Faltan datos obligatorios: título, artista o tono" });
  }

  const data = fs.readFileSync(DATA_PATH, "utf-8");
  const repertorio = JSON.parse(data);
  repertorio.push({ id: req.body.id, titulo, artista, tono });
  fs.writeFileSync(DATA_PATH, JSON.stringify(repertorio, null, 2));
  return res.status(201).json({ message: "Canción agregada al repertorio ✅" });
});

// Eliminar una canción del repertorio
router.delete("/canciones/:id", (req, res) => {
    const { id } = req.params;
    const data = fs.readFileSync(DATA_PATH, "utf-8");
    const repertorio = JSON.parse(data);
    // Filtrar todas las canciones excepto la que coincide con el id
    const nuevasCanciones = repertorio.filter(
        (cancion) => String(cancion.id) !== String(id)
    );
    // Guardar los cambios
    fs.writeFileSync(DATA_PATH, JSON.stringify(nuevasCanciones, null, 2));
    // Respuesta al cliente
    res.status(202).json({ message: "Canción eliminada del repertorio" });
});

//editar una canción del repertorio
router.put("/canciones/:id", (req, res) => {
    const { id } = req.params;
    const datosActualizados = req.body;
    const data = fs.readFileSync(DATA_PATH, "utf-8");
    const repertorio = JSON.parse(data);
    const indice = repertorio.findIndex(
        (cancion) => String(cancion.id) === String(id)
    );
    if (indice !== -1) {
        repertorio[indice] = { ...repertorio[indice], ...datosActualizados };
        fs.writeFileSync(DATA_PATH, JSON.stringify(repertorio, null, 2));
        res.json({ message: "Canción actualizada en el repertorio" });
    } else {
        res.status(404).json({ message: "Canción no encontrada" });
    }

});


export default router;
