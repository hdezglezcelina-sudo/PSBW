const express = require('express');
const operaciones = require('./operaciones.cjs');

const app = express();

function rutaNoEncontrada(req, res, next) {
    res.status(404).json({ error: 'Ruta no encontrada' });
}

function manejadorErrores(err, req, res, next) {
    const estado = err.status || 500;
    const mensaje = estado === 500 ? 'Error interno del servidor' : err.message;

    res.status(estado).json({ error: mensaje });
}

app.use(express.json());
app.use('/api/operaciones', operaciones);
app.use(rutaNoEncontrada);
app.use(manejadorErrores);

module.exports = app;

if (require.main === module) {
    app.listen(3004, () => console.log('Servidor iniciado en puerto 3004'));
}