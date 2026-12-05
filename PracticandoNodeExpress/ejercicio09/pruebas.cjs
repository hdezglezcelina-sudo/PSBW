
const assert = require('node:assert');
const { abrirConexion, cerrarConexion } = require('./consultas.cjs');
const { crearApp } = require('./app.cjs');

async function ejecutarPruebas() {
    const db = await abrirConexion();
    const servidor = crearApp(db).listen(3009);
    const url = 'http://localhost:3009/api/registros';

    try {
        console.log('\n1. Ejemplo correcto');

        let respuesta = await fetch(url + '?estacion=Norte&minimo=12&maximo=20&pagina=1&limite=2');
        let datos = await respuesta.json();

        assert.strictEqual(respuesta.status, 200);
        assert.strictEqual(datos.total, 3);
        assert.deepStrictEqual(datos.datos.map(r => r.id), [1, 4]);

        console.log('Estado HTTP:', respuesta.status);
        console.log('Total de registros:', datos.total);
        console.log('IDs encontrados:', datos.datos.map(r => r.id));

        console.log('\n2. Segunda página');

        respuesta = await fetch(url + '?estacion=Norte&minimo=12&maximo=20&pagina=2&limite=2');
        datos = await respuesta.json();

        assert.deepStrictEqual(datos.datos.map(r => r.id), [7]);

        console.log('IDs encontrados:', datos.datos.map(r => r.id));

        console.log('\n3. Sin coincidencias');

        respuesta = await fetch(url + '?estacion=Inexistente');
        datos = await respuesta.json();

        assert.strictEqual(datos.total, 0);
        assert.deepStrictEqual(datos.datos, []);

        console.log('Total de registros:', datos.total);
        console.log('Datos:', datos.datos);

        console.log('\n4. Límites invertidos');

        respuesta = await fetch(url + '?minimo=20&maximo=10');
        assert.strictEqual(respuesta.status, 400);

        console.log('Estado HTTP:', respuesta.status);

        console.log('\n5. Paginación inválida');

        respuesta = await fetch(url + '?pagina=0');
        assert.strictEqual(respuesta.status, 400);

        console.log('Estado HTTP:', respuesta.status);

        console.log('\nTodas las pruebas fueron correctas.');

    } finally {
        await new Promise(resolve => servidor.close(resolve));
        await cerrarConexion(db);
    }
}

ejecutarPruebas();
