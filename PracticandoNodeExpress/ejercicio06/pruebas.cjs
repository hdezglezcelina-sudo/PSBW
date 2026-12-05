const { buscarObservaciones, cerrarConexion } = require('./observaciones.cjs');

async function probar(nombre, filtros) {
    console.log('\n' + nombre);

    try {
        const resultado = await buscarObservaciones(filtros);
        console.log(resultado);
    } catch (error) {
        console.log('Error:', error.message);
    }
}

async function main() {
    try {
        await probar('1. Filtros y paginación', {
            categoria: 'flora',
            texto: 'hojas',
            pagina: 2,
            limite: 2
        });

        await probar('2. Página sin filas', {
            categoria: 'flora',
            texto: 'hojas',
            pagina: 99,
            limite: 2
        });

        await probar('3. Paginación inválida', {
            pagina: 0,
            limite: 2
        });

    } finally {
        await cerrarConexion();
        console.log('\nConexión cerrada.');
    }
}

main().catch(error => console.log(error.message));