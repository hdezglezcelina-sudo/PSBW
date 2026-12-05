
const DECIMAL = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/;
const ENTERO = /^[+-]?\d+$/;

function validarNumero(query, nombre, errores) {
    const valor = query[nombre];

    if (valor === undefined) {
        return undefined;
    }

    if (typeof valor !== 'string') {
        errores.push({ campo: nombre, motivo: 'no puede repetirse' });
        return undefined;
    }

    const texto = valor.trim();

    if (texto === '') {
        errores.push({ campo: nombre, motivo: 'está vacío' });
        return undefined;
    }

    if (!DECIMAL.test(texto)) {
        errores.push({ campo: nombre, motivo: 'debe ser numérico' });
        return undefined;
    }

    const numero = Number(texto);

    if (!Number.isFinite(numero)) {
        errores.push({ campo: nombre, motivo: 'debe ser un número finito' });
        return undefined;
    }

    return numero;
}

function validarEntero(query, nombre, defecto, minimo, maximo, errores) {
    const valor = query[nombre];

    if (valor === undefined) {
        return defecto;
    }

    if (typeof valor !== 'string') {
        errores.push({ campo: nombre, motivo: 'no puede repetirse' });
        return defecto;
    }

    const texto = valor.trim();

    if (!ENTERO.test(texto) || !Number.isSafeInteger(Number(texto))) {
        errores.push({ campo: nombre, motivo: 'debe ser un entero' });
        return defecto;
    }

    const numero = Number(texto);

    if (numero < minimo || (maximo !== undefined && numero > maximo)) {
        errores.push({ campo: nombre, motivo: 'está fuera del rango permitido' });
    }

    return numero;
}

function validarConsulta(query) {
    const errores = [];
    let estacion;

    if (query.estacion !== undefined) {
        if (typeof query.estacion !== 'string') {
            errores.push({ campo: 'estacion', motivo: 'no puede repetirse' });
        } 
        else if (query.estacion.trim() === '') {
            errores.push({ campo: 'estacion', motivo: 'está vacío' });
        } 
        else {
            estacion = query.estacion.trim();
        }
    }

    const minimo = validarNumero(query, 'minimo', errores);
    const maximo = validarNumero(query, 'maximo', errores);

    if (minimo !== undefined && maximo !== undefined && minimo > maximo) {
        errores.push({
            campo: 'minimo',
            motivo: 'no puede ser mayor que maximo'
        });
    }

    const pagina = validarEntero(query, 'pagina', 1, 1, undefined, errores);
    const limite = validarEntero(query, 'limite', 5, 1, 20, errores);

    if (errores.length > 0) {
        return { errores: errores };
    }

    return { filtros: { estacion: estacion, minimo: minimo, maximo: maximo, pagina: pagina, limite: limite } };
}

module.exports = { validarConsulta };
