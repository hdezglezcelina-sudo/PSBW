
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('node:path');

const app = express();
app.use(express.json());

const db = new sqlite3.Database(
    process.env.ETIQUETAS_BD || path.join(__dirname, 'etiquetas.sqlite')
);

function validarNombre(nombre) {
    if (typeof nombre !== 'string' || nombre.trim() === '') {
        throw new Error('nombre');
    }

    return nombre.trim();
}

function validarId(id) {
    if (!/^\d+$/.test(id) || !Number.isSafeInteger(Number(id)) || Number(id) <= 0) {
        throw new Error('id');
    }

    return Number(id);
}

// buscar etiquetas
app.get('/api/etiquetas', (req, res, next) => {
    try {
        const buscar = req.query.buscar || '';

        if (typeof buscar !== 'string') {
            return res.status(400).json({ error: 'Búsqueda inválida' });
        }

        db.all(
            'SELECT id, nombre FROM etiquetas WHERE nombre LIKE ? ORDER BY id',
            ['%' + buscar + '%'],
            (error, filas) => {
                if (error) return next(error);
                res.status(200).json(filas);
            }
        );
    } catch (error) {
        next(error);
    }
});

// registrar etiqueta
app.post('/api/etiquetas', (req, res, next) => {
    try {
        const nombre = validarNombre(req.body && req.body.nombre);

        db.run(
            'INSERT INTO etiquetas(nombre) VALUES(?)',
            [nombre],
            function (error) {
                if (error) return next(error);
                res.status(201).json({ id: this.lastID, nombre: nombre });
            }
        );
    } catch (error) {
        if (error.message === 'nombre') {
            return res.status(400).json({ error: 'Nombre inválido' });
        }
        next(error);
    }
});

// actualizar etiqueta
app.patch('/api/etiquetas/:id', (req, res, next) => {
    try {
        const id = validarId(req.params.id);
        const nombre = validarNombre(req.body && req.body.nombre);

        db.run(
            'UPDATE etiquetas SET nombre = ? WHERE id = ?',
            [nombre, id],
            function (error) {
                if (error) return next(error);
                if (this.changes === 0) {
                    return res.status(404).json({ error: 'Etiqueta no encontrada' });
                }

                res.status(200).json({ id: id, nombre: nombre });
            }
        );
    } catch (error) {
        if (error.message === 'id' || error.message === 'nombre') {
            return res.status(400).json({ error: 'Datos inválidos' });
        }
        next(error);
    }
});

//eliminar etiqueta
app.delete('/api/etiquetas/:id', (req, res, next) => {
    try {
        const id = validarId(req.params.id);

        db.run(
            'DELETE FROM etiquetas WHERE id = ?',
            [id],
            function (error) {
                if (error) return next(error);
                if (this.changes === 0) {
                    return res.status(404).json({ error: 'Etiqueta no encontrada' });
                }

                res.status(204).end();
            }
        );
    } catch (error) {
        if (error.message === 'id') {
            return res.status(400).json({ error: 'Id inválido' });
        }
        next(error);
    }
});

// Ruta inexistente
app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

// Manejo de errores
app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);

    if (error.code === 'SQLITE_CONSTRAINT' &&
        error.message.includes('UNIQUE')) {
        return res.status(409).json({ error: 'El nombre ya existe' });
    }

    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'JSON inválido' });
    }

    console.error(error.message);
    res.status(500).json({ error: 'Error interno del servidor' });
});

module.exports = app;

if (require.main === module) {
    const puerto = 3010;

    app.listen(puerto, '127.0.0.1', () => {
        console.log('Servidor iniciado en el puerto ' + puerto);
    });
}
