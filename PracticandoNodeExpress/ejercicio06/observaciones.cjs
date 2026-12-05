const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const archivo = path.join(__dirname, 'observaciones.sqlite');
let db;

function obtenerConexion() {
    if (!db) db = new sqlite3.Database(archivo);
    return db;
}

function consultar(sql, datos = []) {
    return new Promise((resolve, reject) => {
        obtenerConexion().all(sql, datos, (error, filas) => {
            if (error) reject(error);
            else resolve(filas);
        });
    });
}

async function buscarObservaciones({ categoria, texto, pagina = 1, limite = 5 } = {}) {
    if (!Number.isInteger(pagina) || pagina < 1 ||
        !Number.isInteger(limite) || limite < 1 || limite > 20) {
        throw new Error('Página o límite inválido.');
    }

    const condiciones = [];
    const parametros = [];

    if (categoria !== undefined) {
        condiciones.push('categoria = ?');
        parametros.push(categoria);
    }

    if (texto !== undefined) {
        condiciones.push('descripcion LIKE ?');
        parametros.push('%' + texto + '%');
    }

    const where = condiciones.length ? ' WHERE ' + condiciones.join(' AND ') : '';

    const resultado = await consultar(
        'SELECT COUNT(*) AS total FROM observaciones' + where,
        parametros
    );

    const total = resultado[0].total;
    const offset = (pagina - 1) * limite;

    const datos = await consultar(
        'SELECT * FROM observaciones' + where + ' ORDER BY id ASC LIMIT ? OFFSET ?',
        [...parametros, limite, offset]
    );

    return { total, pagina, limite, datos };
}

function cerrarConexion() {
    return new Promise((resolve, reject) => {
        if (!db) return resolve();

        db.close(error => {
            if (error) reject(error);
            else {
                db = null;
                resolve();
            }
        });
    });
}

module.exports = { buscarObservaciones, cerrarConexion };