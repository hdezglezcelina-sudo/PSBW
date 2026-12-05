const {
    db,
    prepararBase,
    resumenConstelaciones,
    ejecutar,
    consultar
} = require('./estrellas.cjs');

async function iniciar() {

    await prepararBase();
    console.log('Primera preparación:', await resumenConstelaciones());

    await prepararBase();
    console.log('Segunda preparación:', await resumenConstelaciones());

    console.log('\nResumen de constelaciones:');
    console.table(await resumenConstelaciones());

    console.log('\nConstelación vacía:');
    const vacia = await consultar(
        "SELECT * FROM constelaciones WHERE nombre = 'Cisne'"
    );
    console.log(vacia);

    console.log('\nIntentando insertar estrella en constelación 999:');

    try {
        await ejecutar(
            'INSERT INTO estrellas VALUES (?, ?, ?, ?)',
            [900, 'Estrella Fantasma', 1, 999]
        );
    } catch (error) {
        console.log('Error de clave foránea:', error.message);
    }

    const guardada = await consultar(
        'SELECT * FROM estrellas WHERE id = 900'
    );

    console.log('Fila guardada:', guardada.length);

    db.close();
}

iniciar();