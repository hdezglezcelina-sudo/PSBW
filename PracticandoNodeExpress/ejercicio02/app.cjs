const express = require('express');

const app = express();
app.use(express.json());

app.post('/api/estadisticas', (req, res) => {
    const { mediciones, minimo, maximo } = req.body || {};
    const errores = [];

    // Validar mediciones
    if (!Array.isArray(mediciones) || mediciones.length === 0) {
        errores.push({ campo: 'mediciones', motivo: 'Debe ser un arreglo no vacío.' });
    } else {
        mediciones.forEach((valor, i) => {
            if (typeof valor !== 'number' || !Number.isFinite(valor)) {
                errores.push({
                    campo: `mediciones[${i}]`,
                    valor,
                    motivo: 'Debe ser un número finito.'
                });
            }
        });
    }

    // Validar límites
    if (req.body?.minimo !== undefined && (typeof minimo !== 'number' || !Number.isFinite(minimo))) {
        errores.push({ campo: 'minimo', valor: minimo, motivo: 'Debe ser un número finito.' });
    }

    if (req.body?.maximo !== undefined && (typeof maximo !== 'number' || !Number.isFinite(maximo))) {
        errores.push({ campo: 'maximo', valor: maximo, motivo: 'Debe ser un número finito.' });
    }

    if (errores.length > 0) return res.status(400).json({ errores });

    if (minimo !== undefined && maximo !== undefined && minimo > maximo) {
        return res.status(400).json({ error: 'El mínimo no puede ser mayor que el máximo.' });
    }

    // Aplicar filtros
    const filtradas = mediciones.filter(m =>
        (minimo === undefined || m >= minimo) && (maximo === undefined || m <= maximo));

    // Si no hay resultados
    if (filtradas.length === 0) {
        return res.json({
            cantidad: 0,
            promedio: null,
            minimo: null,
            maximo: null
        });
    }

    // Calcular estadísticas
    const suma = filtradas.reduce((a, b) => a + b, 0);

    res.json({
        cantidad: filtradas.length,
        promedio: Math.round((suma / filtradas.length + Number.EPSILON) * 100) / 100,
        minimo: Math.min(...filtradas),
        maximo: Math.max(...filtradas)
    });
});

module.exports = app;

if (require.main === module) {
    app.listen(3002, () => console.log('Servidor iniciado en puerto 3002'));
}