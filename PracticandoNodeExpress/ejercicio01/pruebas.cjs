
const app = require('./app.cjs');

const servidor = app.listen(3001, async () => {
    const url = 'http://localhost:3001/api/duraciones';

    async function probar(nombre, datos) {
        const respuesta = await fetch(url, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(datos)
        });

        console.log('\n' + nombre);
        console.log('Estado:', respuesta.status);
        console.log(await respuesta.json());
    }

    try {
        await probar('Lote valido', {
            segundos: [0, 65, 3661]
        });

        await probar('Arreglo vacio', {
            segundos: []
        });

        await probar('Elementos invalidos', {
            segundos: [60, -1, '90', 2.5]
        });

        await probar('Falta el arreglo', {});

    } finally {
        servidor.close();
    }
});
