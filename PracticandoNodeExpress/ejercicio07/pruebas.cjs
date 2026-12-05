const { cambiarEstado } = require('./paquetes.cjs');
const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./ejercicio07/paquetes.sqlite');

async function probar(id, estado) {
    try {
        console.log('Resultado:', await cambiarEstado(id, estado));
    } catch (error) {
        console.log(error);
    }

    db.get(
        'SELECT * FROM paquetes WHERE id = ?',
        [id],
        (error, fila) => {
            console.log('Estado final:', fila || 'No encontrado');
        }
    );
}

async function iniciar() {
    await probar(1, 'clasificado');
    await probar(2, 'recibido');
    await probar(999, 'clasificado');

    db.close();
}

iniciar();