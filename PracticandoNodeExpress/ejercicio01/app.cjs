
const express = require('express');

const app = express();
app.use(express.json());

app.post('/api/duraciones', (req, res) => {
    const lista = req.body?.segundos;

    // arreglo con datos
    if (!Array.isArray(lista) || lista.length === 0) {
        return res.status(400).json({
            error: 'Debes enviar un arreglo no vacío de segundos.'
        });
    }
    const errores = [];

    lista.forEach((valor, indice) => {
        if (
            typeof valor !== 'number' ||
            !Number.isSafeInteger(valor) ||
            valor < 0
        ) {
            errores.push({
                indice,
                valor,
                motivo: 'Debe ser un entero seguro mayor o igual a cero.'
            });
        }
    });

    if (errores.length > 0) {
        return res.status(400).json({ errores });
    }

    // conv los segundos
    const resultados = lista.map(total => ({
        segundosOriginales: total,
        horas: Math.floor(total / 3600),
        minutos: Math.floor((total % 3600) / 60),
        segundos: total % 60
    }));

    res.status(200).json({ resultados });
});

module.exports = app;

if (require.main === module) {
    app.listen(3001, () => {  console.log('Servidor iniciado en puerto 3001');});
}
