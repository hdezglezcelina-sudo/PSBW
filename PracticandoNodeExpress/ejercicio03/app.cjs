
const express = require('express');

const app = express();
app.use(express.json());

function validarCoordenadas(req, res, next) {
    const datos = req.body;
    const errores = [];

    if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
        return res.status(400).json({
            errores: [{ campo: 'cuerpo', motivo: 'Debe ser un objeto.' }]
        });
    }

    if (typeof datos.latitud !== 'number' || !Number.isFinite(datos.latitud)) {
        errores.push({ campo: 'latitud', motivo: 'Debe ser un número finito.' });
    } 
    else if (datos.latitud < -90 || datos.latitud > 90) {
        errores.push({ campo: 'latitud', motivo: 'Debe estar entre -90 y 90.' });
    }

    if (typeof datos.longitud !== 'number' || !Number.isFinite(datos.longitud)) {
        errores.push({ campo: 'longitud', motivo: 'Debe ser un número finito.' });
    } 
    else if (datos.longitud < -180 || datos.longitud > 180) {
        errores.push({ campo: 'longitud', motivo: 'Debe estar entre -180 y 180.' });
    }

    if (errores.length > 0) {
        return res.status(400).json({ errores });
    }

    next();
}

app.post('/api/coordenadas', validarCoordenadas, (req, res) => {
    res.json({
        valida: true,
        coordenadas: {
            latitud: req.body.latitud,
            longitud: req.body.longitud
        }
    });
});

module.exports = app;

if (require.main === module) {
    app.listen(3003, () => console.log('Servidor iniciado en puerto 3003'));
}
