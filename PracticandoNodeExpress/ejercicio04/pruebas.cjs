const app = require('./app.cjs');

const servidor = app.listen(3004, async () => {
    const base = 'http://localhost:3004/api/operaciones';

    async function probar(nombre, ruta) {
        const respuesta = await fetch(base + ruta);

        console.log('\n' + nombre);
        console.log('Estado:', respuesta.status);
        console.log(await respuesta.json());
    }

    try {
        await probar('División 12/3', '/division?a=12&b=3');
        await probar('Raíz de 81', '/raiz?valor=81');
        await probar('Ausencia de parámetro', '/division?a=12');
        await probar('División entre cero', '/division?a=5&b=0');
        await probar('Raíz de un negativo', '/raiz?valor=-4');
        await probar('Ruta inexistente', '/potencia?a=2');
    } finally {
        servidor.close();
    }
});