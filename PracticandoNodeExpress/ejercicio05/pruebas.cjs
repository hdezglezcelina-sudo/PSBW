
const fs = require('fs');
const path = require('path');
const { insertarLote, abrir, cerrar, consultar } = require('./lote.cjs');

const archivo = path.resolve(process.argv[2] || path.join(__dirname, 'muestras.sqlite'));

async function mostrar(db, titulo) {
    const filas = await consultar(db, 'SELECT * FROM muestras ORDER BY id');
    console.log('\n' + titulo);
    console.table(filas);
}

async function probar(db, nombre, muestras) {
    console.log('\n' + nombre);

    await mostrar(db, 'ANTES');

    try {
        const resultado = await insertarLote(db, muestras);
        console.log('Insertadas:', resultado.insertadas);
    } catch (error) {
        console.log('Error:', error.message);
    }

    await mostrar(db, 'DESPUÉS');
}

async function main() {
    if (!fs.existsSync(archivo)) {
        console.log('No existe la base de datos. Primero debes prepararla.');
        return;
    }

    const db = await abrir(archivo);

    try {
        await probar(db, '1. Lote correcto', [
            { codigo: 'M011', masa_gramos: 1.1 },
            { codigo: 'M012', masa_gramos: 2.2 }
        ]);

        await probar(db, '2. Código repetido', [
            { codigo: 'M010', masa_gramos: 1.2 },
            { codigo: 'M001', masa_gramos: 5 }
        ]);

        await probar(db, '3. Masa inválida', [
            { codigo: 'M020', masa_gramos: 3 },
            { codigo: 'M021', masa_gramos: -2 }
        ]);

    } finally {
        await cerrar(db);
        console.log('\nConexión cerrada.');
    }
}

main().catch(error => console.log(error.message));
