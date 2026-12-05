const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./ejercicio07/paquetes.sqlite');

function cambiarEstado(id, nuevoEstado) {
    return new Promise((resolve, reject) => {

        const estados = ['recibido', 'clasificado', 'despachado'];

        if (!Number.isInteger(id) || id <= 0 || !estados.includes(nuevoEstado)) {
            return reject('Argumentos inválidos');
        }

        const anteriores = {
            clasificado: 'recibido',
            despachado: 'clasificado'
        };

        const anterior = anteriores[nuevoEstado];

        if (!anterior) {
            return db.get(
                'SELECT id FROM paquetes WHERE id = ?',
                [id],
                (error, fila) => {
                    if (error) return reject(error);
                    resolve(fila ? 'transicion_invalida' : 'no_encontrado');
                }
            );
        }

        db.run(
            'UPDATE paquetes SET estado = ? WHERE id = ? AND estado = ?',
            [nuevoEstado, id, anterior],
            function (error) {
                if (error) return reject(error);

                if (this.changes > 0) {
                    resolve('actualizado');
                } 
                else {
                    db.get(
                        'SELECT id FROM paquetes WHERE id = ?',
                        [id],
                        (error, fila) => {
                            if (error) return reject(error);
                            resolve(fila ? 'transicion_invalida' : 'no_encontrado');
                        }
                    );
                }
            }
        );
    });
}

module.exports = { cambiarEstado };