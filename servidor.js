// Importación de express
import express from 'express';

// Importamos las rutas
import productosRouter from './routes/repertorio.route.js';

const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Usar las rutas
app.use('/', productosRouter);

// Iniciar el servidor
app.listen(3000, () => {
  console.log('Servidor encendido en el puerto 3000');
});