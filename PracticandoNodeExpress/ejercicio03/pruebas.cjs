
const app = require('./app.cjs');

const servidor = app.listen(3003, async () => {
    const url = 'http://localhost:3003/api/coordenadas';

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
        await probar('Caso válido', {
            latitud: 19.4326,
            longitud: -99.1332
        });

        // extremos permitidos
        await probar('Extremos permitidos', {
            latitud: -90,
            longitud: -180
        });

        await probar('Extremos permitidos', {
            latitud: 90,
            longitud: 180
        });

        // invertidos
        await probar('Errores simultáneos', {
            latitud: 100,
            longitud: 200
        });

    } finally {
        servidor.close();
    }
});
