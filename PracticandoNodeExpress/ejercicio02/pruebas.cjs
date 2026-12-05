const app = require('./app.cjs');

const servidor = app.listen(3002, async () => {
    const url = 'http://localhost:3002/api/estadisticas';

    async function probar(nombre, datos) {
        const respuesta = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });

        console.log('\n' + nombre);
        console.log('Estado:', respuesta.status);
        console.log(await respuesta.json());
    }

    try {
        await probar('Ejemplo', {
            mediciones: [12, 18, 23, 30],
            minimo: 15,
            maximo: 25
        });

        await probar('Sin coincidencias', {
            mediciones: [1, 2, 3],
            minimo: 10,
            maximo: 20
        });

        // lim invertidos
        await probar('Limites invertidos', {
            mediciones: [1, 2, 3],
            minimo: 5,
            maximo: 2
        });

        // tipo incorrecto
        await probar('Dato incorrecto', {
            mediciones: [1, '2', 3]
        });

    } finally {
        servidor.close();
    }
});