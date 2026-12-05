const express = require('express');
class ErrorSolicitud extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.status = 400;
    }
}

class ErrorOperacionNoPermitida extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.status = 422;
    }
}

const router = express.Router();

function leerNumero(query, nombre) {
    const texto = query[nombre];

    if (texto === undefined || texto === '') {
        throw new ErrorSolicitud('Falta el parámetro ' + nombre);
    }

    if (typeof texto !== 'string' || !/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(texto.trim())) {
        throw new ErrorSolicitud('El parámetro ' + nombre + ' no es válido');
    }

    const numero = Number(texto);

    if (!Number.isFinite(numero)) {
        throw new ErrorSolicitud('El parámetro ' + nombre + ' no es finito');
    }

    return numero;
}

router.get('/division', (req, res, next) => {
    try {
        const a = leerNumero(req.query, 'a');
        const b = leerNumero(req.query, 'b');

        if (b === 0) {
            throw new ErrorOperacionNoPermitida('No se puede dividir entre cero');
        }

        res.json({ resultado: a / b });
    } catch (error) {
        next(error);
    }
});

router.get('/raiz', (req, res, next) => {
    try {
        const valor = leerNumero(req.query, 'valor');

        if (valor < 0) {
            throw new ErrorOperacionNoPermitida('No existe la raíz de un número negativo');
        }

        res.json({ resultado: Math.sqrt(valor) });
    } catch (error) {
        next(error);
    }
});

module.exports = router;