
const sqlite3 = require('sqlite3').verbose();

function ejecutar(db, sql, datos = []) {
    return new Promise((resolve, reject) => {
        db.run(sql, datos, function (error) {
            if (error) reject(error);
            else resolve(this);
        });
    });
}

function consultar(db, sql) {
    return new Promise((resolve, reject) => {
        db.all(sql, (error, filas) => {
            if (error) reject(error);
            else resolve(filas);
        });
    });
}

function abrir(archivo) {
    return new Promise((resolve, reject) => {
        const db = new sqlite3.Database(archivo, error => {
            if (error) reject(error);
            else resolve(db);
        });
    });
}

function cerrar(db) {
    return new Promise((resolve, reject) => {
        db.close(error => {
            if (error) reject(error);
            else resolve();
        });
    });
}

async function insertarLote(db, muestras) {
    if (!Array.isArray(muestras) || muestras.length === 0) {
        throw new Error('El lote debe ser un arreglo no vacío.');
    }

    for (const m of muestras) {
        if (!m || typeof m.codigo !== 'string' || !m.codigo.trim() ||
            typeof m.masa_gramos !== 'number' ||
            !Number.isFinite(m.masa_gramos) || m.masa_gramos <= 0) {
            throw new Error('La muestra contiene datos inválidos.');
        }
    }

    await ejecutar(db, 'BEGIN TRANSACTION');

    try {
        for (const m of muestras) {
            await ejecutar(
                db,
                'INSERT INTO muestras (codigo, masa_gramos) VALUES (?, ?)',
                [m.codigo.trim(), m.masa_gramos]
            );
        }

        await ejecutar(db, 'COMMIT');
        return { insertadas: muestras.length };

    } catch (error) {
        await ejecutar(db, 'ROLLBACK');
        throw error;
    }
}

module.exports = { insertarLote, abrir, cerrar, consultar };
