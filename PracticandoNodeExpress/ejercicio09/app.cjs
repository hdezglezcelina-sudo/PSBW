
const express = require('express');
const { abrirConexion, buscarRegistros } = require('./consultas.cjs');
const { validarConsulta } = require('./validacion.cjs');

function crearApp(db) {
    const app = express();

    app.get('/api/registros', async (req, res) => {
        const resultado = validarConsulta(req.query);

        if (resultado.errores) {
            return res.status(400).json({
                error: 'Parámetros inválidos',
                detalles: resultado.errores
            });
        }

        const { pagina, limite } = resultado.filtros;

        try {
            const resultadoConsulta = await buscarRegistros(db, resultado.filtros);

            res.status(200).json({
                total: resultadoConsulta.total,
                pagina: pagina,
                limite: limite,
                datos: resultadoConsulta.datos
            });
        } catch (error) {
            console.error(error.message);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    });

    return app;
}

module.exports = { crearApp };

if (require.main === module) {
    const puerto = Number(process.env.PORT) || 3009;

    abrirConexion().then((db) => {
        const app = crearApp(db);

        app.listen(puerto, () => {
            console.log('Servidor iniciado en el puerto ' + puerto);
        });
    }).catch((error) => {
        console.error('No se pudo abrir la base de datos');
        process.exitCode = 1;
    });
}
