
const path = require('node:path');
const sqlite3 = require('sqlite3').verbose();

const rutaBD = process.env.BD_REGISTROS || path.join(__dirname, 'registros.sqlite');

function abrirConexion() {
    return new Promise((resolve, reject) => {
        const db = new sqlite3.Database(rutaBD, (error) => {
            if (error) {
                reject(error);
            } else {
                resolve(db);
            }
        });
    });
}

function cerrarConexion(db) {
    return new Promise((resolve, reject) => {
        db.close((error) => {
            if (error) {
                reject(error);
            } else {
                resolve();
            }
        });
    });
}

function consultar(db, sql, parametros) {
    return new Promise((resolve, reject) => {
        db.all(sql, parametros, (error, filas) => {
            if (error) {
                reject(error);
            } else {
                resolve(filas);
            }
        });
    });
}

async function buscarRegistros(db, filtros) {
    const condiciones = [];
    const parametros = [];

    if (filtros.estacion !== undefined) {
        condiciones.push('estacion = ? COLLATE NOCASE');
        parametros.push(filtros.estacion);
    }

    if (filtros.minimo !== undefined) {
        condiciones.push('temperatura >= ?');
        parametros.push(filtros.minimo);
    }

    if (filtros.maximo !== undefined) {
        condiciones.push('temperatura <= ?');
        parametros.push(filtros.maximo);
    }

    let where = '';

    if (condiciones.length > 0) {
        where = ' WHERE ' + condiciones.join(' AND ');
    }

    const resultadoTotal = await consultar(
        db,
        'SELECT COUNT(*) AS total FROM registros' + where,
        parametros
    );

    const total = resultadoTotal[0].total;
    const inicio = (filtros.pagina - 1) * filtros.limite;

    if (inicio >= total) {
        return { total: total, datos: [] };
    }

    const datos = await consultar(
        db,
        'SELECT id, estacion, temperatura, fecha FROM registros' +
        where +
        ' ORDER BY id ASC LIMIT ? OFFSET ?',
        [...parametros, filtros.limite, inicio]
    );

    return { total: total, datos: datos };
}

module.exports = {
    abrirConexion,
    cerrarConexion,
    buscarRegistros
};
