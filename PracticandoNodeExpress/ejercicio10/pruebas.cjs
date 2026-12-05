
const assert = require('node:assert');
const app = require('./app.cjs');

async function ejecutarPruebas() {
    const servidor = app.listen(0, '127.0.0.1');
    await new Promise(resolve => servidor.on('listening', resolve));

    const url = 'http://127.0.0.1:' + servidor.address().port + '/api/etiquetas';

    try {
        console.log('\n1. Insertar etiqueta');

        let respuesta = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre: "D'Angelo" })
        });

        const registro = await respuesta.json();
        assert.strictEqual(respuesta.status, 201);

        console.log('Insertado:', registro);

        console.log('\n2. Buscar etiqueta');

        respuesta = await fetch(url + '?buscar=D%27Angelo');
        let datos = await respuesta.json();

        assert.strictEqual(respuesta.status, 200);
        assert.ok(datos.some(etiqueta => etiqueta.id === registro.id));

        console.log('Encontrado:', datos);

        console.log('\n3. Intentar insertar nombre repetido');

        respuesta = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre: "D'Angelo" })
        });

        datos = await respuesta.json();
        assert.strictEqual(respuesta.status, 409);

        console.log('No se insertó el duplicado:', datos);

        console.log('\n4. Actualizar ID inexistente');

        respuesta = await fetch(url + '/999', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre: 'Prueba' })
        });

        datos = await respuesta.json();
        assert.strictEqual(respuesta.status, 404);

        console.log('No se actualizó ningún registro:', datos);

        console.log('\n5. Eliminar ID inexistente');

        respuesta = await fetch(url + '/999', {
            method: 'DELETE'
        });

        datos = await respuesta.json();
        assert.strictEqual(respuesta.status, 404);

        console.log('No se eliminó ningún registro:', datos);

        console.log('\n6. Intentar insertar nombre vacío');

        respuesta = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre: '   ' })
        });

        datos = await respuesta.json();
        assert.strictEqual(respuesta.status, 400);

        console.log('No se insertó el nombre vacío:', datos);

        console.log('\n7. Comprobar que la API sigue funcionando');

        respuesta = await fetch(url + '?buscar=D%27Angelo');
        datos = await respuesta.json();

        assert.strictEqual(respuesta.status, 200);

        console.log('Etiquetas que siguen registradas:', datos);

        console.log('\nTodas las pruebas fueron correctas.');

    } finally {
        await new Promise(resolve => servidor.close(resolve));
    }
}

ejecutarPruebas().catch(error => {
    console.error('Error en las pruebas:', error.message);
    process.exitCode = 1;
});
