const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./ejercicio08/astronomia.sqlite');

function ejecutar(sql, datos = []) {
    return new Promise((resolve, reject) => {
        db.run(sql, datos, function (error) {
            if (error) reject(error);
            else resolve();
        });
    });
}

function consultar(sql, datos = []) {
    return new Promise((resolve, reject) => {
        db.all(sql, datos, (error, filas) => {
            if (error) reject(error);
            else resolve(filas);
        });
    });
}

async function prepararBase() {
    const datos = JSON.parse(
        fs.readFileSync('./material_apoyo/ejercicio08/datos.json', 'utf8')
    );

    await ejecutar('PRAGMA foreign_keys = ON');

    const resultado = await consultar('PRAGMA foreign_keys');

    if (resultado[0].foreign_keys !== 1) {
        throw new Error('Claves foráneas desactivadas');
    }

    await ejecutar(`
        CREATE TABLE IF NOT EXISTS constelaciones (
            id INTEGER PRIMARY KEY,
            nombre TEXT NOT NULL UNIQUE CHECK(nombre <> '')
        )
    `);

    await ejecutar(`
        CREATE TABLE IF NOT EXISTS estrellas (
            id INTEGER PRIMARY KEY,
            nombre TEXT NOT NULL CHECK(nombre <> ''),
            brillo_registrado REAL NOT NULL CHECK(brillo_registrado >= 0),
            constelacion_id INTEGER NOT NULL,
            FOREIGN KEY (constelacion_id) REFERENCES constelaciones(id)
        )
    `);

    for (const c of datos.constelaciones) {
        await ejecutar(
            'INSERT OR IGNORE INTO constelaciones VALUES (?, ?)',
            [c.id, c.nombre]
        );
    }

    for (const e of datos.estrellas) {
        await ejecutar(
            'INSERT OR IGNORE INTO estrellas VALUES (?, ?, ?, ?)',
            [e.id, e.nombre, e.brillo_registrado, e.constelacion_id]
        );
    }
}

function resumenConstelaciones() {
    return consultar(`
        SELECT c.id, c.nombre,
               COUNT(e.id) AS cantidad_estrellas,
               AVG(e.brillo_registrado) AS promedio_brillo
        FROM constelaciones c
        LEFT JOIN estrellas e ON c.id = e.constelacion_id
        GROUP BY c.id
        ORDER BY c.id
    `);
}

module.exports = { db, prepararBase, resumenConstelaciones, ejecutar, consultar };