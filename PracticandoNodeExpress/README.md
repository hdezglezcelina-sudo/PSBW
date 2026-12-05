Instalación y ejecución
    En la carpeta PracticandoNodeExpress: cd ruta\PracticandoNodeExpress
        npm install
    Preparar las bases de datos
        node material_apoyo/preparar.cjs 05 ejercicio05/muestras.sqlite
        node material_apoyo/preparar.cjs 06 ejercicio06/observaciones.sqlite
        node material_apoyo/preparar.cjs 07 ejercicio07/paquetes.sqlite
        node material_apoyo/preparar.cjs 09 ejercicio09/registros.sqlite
        node ejercicio10/init.cjs

Ejercicio 1
Archivos y comando exacto de ejecución, puerto cuando corresponda y ubicación del archivo SQLite3.
    Archivo: ejercicio01/app.cjs Pruebas: ejercicio01/pruebas.cjs
    Ejecución: node ejercicio01/pruebas.cjs (desde cd ruta \PracticandoNodeExpress)
    Puerto: 3001
Qué recibe, qué devuelve, validaciones aplicadas y evidencias de las pruebas.
    Recibe solicitudes POST /api/duraciones con {"segundos":[...]}.
    Validaciones: el arreglo debe existir y no estar vacío, cada elemento debe ser número entero seguro mayor o igual a cero y se validan todos los casos anteriores
    Devuelve 200 con resultados en el mismo orden (segundosOriginales, horas, minutos, segundos, si hay inválidos devuelve 400 con errores, si falta el arreglo o está vacío devuelve un error general.
    Evidencias: (tambien estan en la carpeta evidencias)
            Lote valido
            Estado: 200
            {
            resultados: [
                { segundosOriginales: 0, horas: 0, minutos: 0, segundos: 0 },
                { segundosOriginales: 65, horas: 0, minutos: 1, segundos: 5 },
                { segundosOriginales: 3661, horas: 1, minutos: 1, segundos: 1 }
            ]
            }
            Arreglo vacio
            Estado: 400
            { error: 'Debes enviar un arreglo no vacío de segundos.' }
            Elementos invalidos
            Estado: 400
            {
            errores: [
                {
                indice: 1,
                valor: -1,
                motivo: 'Debe ser un entero seguro mayor o igual a cero.'
                },
                {
                indice: 2,
                valor: '90',
                motivo: 'Debe ser un entero seguro mayor o igual a cero.'
                },
                {
                indice: 3,
                valor: 2.5,
                motivo: 'Debe ser un entero seguro mayor o igual a cero.'
                }
            ]
            }
            Falta el arreglo
            Estado: 400
            { error: 'Debes enviar un arreglo no vacío de segundos.' }

Una dificultad encontrada y cómo la resolviste. Declara si utilizaste IA, si la utilizaste, explica qué
solicitaste, qué incorporaste y cómo funciona.
    Sí encontre bastante dificultad ya que es un tema que no habia trabajado y por cuestiones no pude asistir a la ultima clase entonces no tuve conocimientos previos para hacerla.
    Aquí si use la IA para entender contexto del ejercicio, conceptos y como hacer las solicitudes, ya que no use postman, la IA me sugirio hacer las pruebas mediante fetch, entonces me dio el ejemplo de las peticiones, aquí entendí que la forma de que se enviar solictiudes, primero levanta el servidor en el puerto 300 y el numero de ejercicio, despues manda las peticiones por fetch
    Tambien para ejecutar el servidor, especificamente aqui: 
    if (require.main === module) {
        app.listen(3001, () => {  console.log('Servidor iniciado en puerto 3001'),}),
    }


Ejercicio 2 
Archivos y comando exacto de ejecución, puerto cuando corresponda y ubicación del archivo SQLite3. 
    Archivo: ejercicio02/app.cjs 
    Pruebas: ejercicio02/pruebas.cjs 
    Ejecución: node ejercicio02/pruebas.cjs (desde cd ruta \PracticandoNodeExpress)
    Puerto: 3002
Qué recibe, qué devuelve, validaciones aplicadas y evidencias de las pruebas
    Recibe solicitudes POST /api/estadisticas con {"mediciones": ,"minimo":,"maximo":}
    Validaciones:arreglo no vacío, los numeros deben ser finitos, que esten entre un rango de un minimo y maximo, minimo no puede ser mayor que maximo y no se convierten cadenas a números. 
    Devuelve 200 cuando pasa todos los filtro, si no hay coincidencias devuelve cantidad 0 y los otros valores en null, si hay datos inválidos devuelve 400 con errores. 
    Evidencias: (también están en la carpeta evidencias)
            Ejemplo
            Estado: 200
            { cantidad: 2, promedio: 20.5, minimo: 18, maximo: 23 }
            Sin coincidencias
            Estado: 200
            { cantidad: 0, promedio: null, minimo: null, maximo: null }
            Limites invertidos
            Estado: 400
            { error: 'El mínimo no puede ser mayor que el máximo.' }
            Dato incorrecto
            Estado: 400
            {
            errores: [
                {
                campo: 'mediciones[1]',
                valor: '2',
                motivo: 'Debe ser un número finito.'
                }
            ]
            }
Una dificultad encontrada y cómo la resolviste. Declara si utilizaste IA, si la utilizaste, explica qué solicitaste, qué incorporaste y cómo funciona. 
Una dificultad fue calcular las estadísticas solo con las mediciones que cumplen las condiciones. Lo resolví separando la validación de los datos del cálculo de las estadísticas, tambien ahi mismo con los calculos queria hacer operaciones pero no sabia o recordaba funciones por ejemplo: !Number.isFinite(maximo), suma / filtradas.length + Number.EPSILON
Aquí investigue funciones para hacer operaciones y como utilizarlas y para las pruebas seguí la logica del que ya tenia anteriomente del ejercicio 1


Ejercicio 3 
Archivos y comando exacto de ejecución, puerto cuando corresponda y ubicación del archivo SQLite3. 
    Archivo:ejercicio03/app.cjs Pruebas: ejercicio03/pruebas.cjs 
    Ejecución: node ejercicio03/pruebas.cjs (desde cd ruta \PracticandoNodeExpress)
    Puerto: 3003
Qué recibe, qué devuelve, validaciones aplicadas y evidencias de las pruebas. 
    Recibe solicitudes POST /api/coordenadas con {"latitud":19.19,"longitud":-96.13}. 
    Validaciones: latitud debe ser un número finito entre -90 y 90, la longitud debe ser un número finito entre -180 y 180 y no se convierten cadenas. 
    Devuelve 200: true y las coordenadas recibidas, si falta un campo o alguna coordenada es inválida devuelve 400 con los errores.
Evidencias: (también están en la carpeta evidencias)
        Caso válido
        Estado: 200
        { valida: true, coordenadas: { latitud: 19.4326, longitud: -99.1332 } }
        Extremos permitidos
        Estado: 200
        { valida: true, coordenadas: { latitud: -90, longitud: -180 } }
        Extremos permitidos
        Estado: 200
        { valida: true, coordenadas: { latitud: 90, longitud: 180 } }
        Errores simultáneos
        Estado: 400
        {
        errores: [
            { campo: 'latitud', motivo: 'Debe estar entre -90 y 90.' },
            { campo: 'longitud', motivo: 'Debe estar entre -180 y 180.' }
        ]
        }
Una dificultad encontrada y cómo la resolviste. Declara si utilizaste IA, si la utilizaste, explica qué solicitaste, qué incorporaste y cómo funciona. 
    Una dificultad fue cómo devolver todos los errores en una sola respuesta. Lo resolví revisando latitud y longitud por separado y juntando los errores antes de responder.
    La IA la utilice para ver la diferencia entre usar middleware para validar primero y la estructura de esta, aquí entendi que para usar middleware se puede crear una funcion con la finalidad que quiero y después ya hacer el post para recibir los datos, realizar las operaciones necesarias y devolver una respuesta al usuario.



Ejercicio 4
Archivos y comando exacto de ejecución, puerto cuando corresponda y ubicación del archivo SQLite3.
    Archivo: ejercicio04/app.cjs, ejercicio04/rutas/operaciones.cjs, ejercicio04/errores.cjs
    Pruebas: ejercicio04/pruebas.cjs
    Ejecución: node ejercicio04/pruebas.cjs (desde cd ruta\PracticandoNodeExpress)
    Puerto: 3004
Qué recibe, qué devuelve, validaciones aplicadas y evidencias de las pruebas.
    Recibe solicitudes GET /api/operaciones/division?a=12&b=3 y GET /api/operaciones/raiz?valor=81 
    Validaciones: los parámetros deben existir, no estar vacíos ni repetirse, deben tener formato numérico y convertirse en números finitos. La división no permite dividir entre cero y la raíz cuadrada no permite valores negativos.
    Devuelve 200 con el resultado de la operación. Devuelve 400 cuando falta un parámetro o es inválido, 422 cuando la operación no está permitida y 404 cuando la ruta no existe. Los errores se envían al manejador central.
    Evidencias: (también están en la carpeta evidencias)
        División 12/3
        Estado: 200
        { resultado: 4 }
        Raíz de 81
        Estado: 200
        { resultado: 9 }
        Ausencia de parámetro
        Estado: 400
        { error: 'Falta el parámetro b' }
        División entre cero
        Estado: 422
        { error: 'No se puede dividir entre cero' }
        Raíz de un negativo
        Estado: 422
        { error: 'No existe la raíz de un número negativo' }
        Ruta inexistente
        Estado: 404
        { error: 'Ruta no encontrada' }
Una dificultad encontrada y cómo la resolviste. Declara si utilizaste IA, si la utilizaste, explica qué solicitaste, qué incorporaste y cómo funciona.
    Una dificultad entender como manejar o programar los errores. Lo resolví Lo resolví creando clases para identificar los diferentes tipos de errores y asignarles su código de estado. 
    Sí utilicé IA para entender la creacion y manejo de clases y cómo enviar los errores, tambien para una explicación del router y de next



Ejercicio 5
Archivos y comando exacto de ejecución, puerto cuando corresponda y ubicación del archivo SQLite3.
    Archivo: ejercicio05/lote.cjs
    Pruebas: ejercicio05/pruebas.cjs
    Ejecución: node ejercicio05/pruebas.cjs (desde cd ruta\PracticandoNodeExpress)
    Puerto: No tiene, no utiliza servidor
    SQLite3: ejercicio05/muestras.sqlite
Qué recibe, qué devuelve, validaciones aplicadas y evidencias de las pruebas.
    Recibe un arreglo de muestras mediante la función insertarLote(db, muestras). Cada muestra contiene codigo y masa_gramos.
    Validaciones: el lote debe ser un arreglo no vacío, el codigo debe ser texto no vacío después de trim, masa_gramos debe ser un número finito mayor que cero. 
    Se valida el lote completo antes de iniciar.
    Devuelve { insertadas: cantidad } cuando todas las muestras se insertan correctamente.
    Evidencias: (también están en la carpeta evidencias)
        1. Lote correcto
        ANTES
        ┌─────────┬────┬────────┬─────────────┐
        │ (index) │ id │ codigo │ masa_gramos │
        ├─────────┼────┼────────┼─────────────┤
        │ 0       │ 1  │ 'M001' │ 2.5         │
        │ 1       │ 2  │ 'M002' │ 4           │
        │ 2       │ 3  │ 'M011' │ 1.1         │
        │ 3       │ 4  │ 'M012' │ 2.2         │
        └─────────┴────┴────────┴─────────────┘
        Error: SQLITE_CONSTRAINT: UNIQUE constraint failed: muestras.codigo
Una dificultad encontrada y cómo la resolviste. Declara si utilizaste IA, si la utilizaste, explica qué solicitaste, qué incorporaste y cómo funciona.
    Una dificultad fue cambiar la logica para hacer las pruebas ya que del ejercicio 1-4 lo hacia con fetch y ahora cambio porque ya no es un servidor si no se debe probar llamar la funcion directamente.
    Lo que hice fue llamar a la función insertarLote() desde el archivo de pruebas, enviándole la conexión a la base de datos y el arreglo de muestras.
    Use la IA para ver la estructura de como devolver una promesa, ya entendí que resolve devuelve el resultado cuando la operación termina correctamente y reject devuelve el error si algo falla y la estructura de una promesa y sus metodos: all, close , run


Ejercicio 6
Archivos y comando exacto de ejecución, puerto cuando corresponda y ubicación del archivo SQLite3.
    Archivo: ejercicio06/observaciones.cjs
    Pruebas: ejercicio06/pruebas.cjs
    Ejecución: node ejercicio06/pruebas.cjs (desde cd ruta\PracticandoNodeExpress)
    Puerto: No utiliza, no utiliza servidor.
    SQLite3: ejercicio06/observaciones.sqlite
Qué recibe, qué devuelve, validaciones aplicadas y evidencias de las pruebas.
    Recibe un objeto con categoria, texto, pagina y limite mediante la función buscarObservaciones.
    Validaciones: pagina debe ser un entero mayor o igual a 1, limite debe ser un entero entre 1 y 20. categoria y texto se agregan como filtros cuando se proporcionan. Las consultas utilizan parámetros y los resultados se ordenan por id ascendente.
    Devuelve total de coincidencias, pagina, limite y datos. La paginación predeterminada es página 1 con límite 5. Si no hay coincidencias devuelve total 0 y datos vacío. Si la página está fuera del rango conserva el total real y devuelve datos vacío.
    Evidencias: (también están en la carpeta evidencias)
        1. Filtros y paginación
        {
        total: 5,
        pagina: 2,
        limite: 2,
        datos: [
            {
            id: 6,
            categoria: 'flora',
            descripcion: 'Hojas secas bajo el arbol',
            fecha: '2026-10-06'
            },
            {
            id: 10,
            categoria: 'flora',
            descripcion: 'Hojas nuevas en el brote',
            fecha: '2026-10-10'
            }
        ]
        }

        2. Página sin filas
        { total: 5, pagina: 99, limite: 2, datos: [] }

        3. Paginación inválida
        Error: Página o límite inválido.

        Conexión cerrada
Una dificultad encontrada y cómo la resolviste. Declara si utilizaste IA, si la utilizaste, explica qué solicitaste, qué incorporaste y cómo funciona.
    Una dificultad fue combinar los filtros con la paginación sin perder el total de coincidencias. Lo resolví haciendo primero una consulta COUNT y después otra consulta para obtener los datos de la página solicitada. Sí utilicé IA para comprender cómo funcionan LIMIT y OFFSET y cómo se agregan condiciones SQL dependiendo de los filtros. Solicité ayuda para entender el cálculo de la paginación.



Ejercicio 7
Archivos y comando exacto de ejecución, puerto cuando corresponda y ubicación del archivo SQLite3.
    Archivo: ejercicio07/paquetes.cjs
    Pruebas: ejercicio07/pruebas.cjs
    Ejecución: node ejercicio07/pruebas.cjs (desde cd ruta\PracticandoNodeExpress)
    Puerto: No usa, no utiliza servidor.
    SQLite3: ejercicio07/paquetes.sqlite

Qué recibe, qué devuelve, validaciones aplicadas y evidencias de las pruebas.
    Recibe id y nuevoEstado mediante la función cambiarEstado(id, nuevoEstado).
    Validaciones: id debe ser un entero positivo y nuevoEstado debe ser recibido, clasificado o despachado. Solo permite avanzar un estado: recibido a clasificado y clasificado a despachado. No permite saltar estados, retroceder ni repetir el estado actual.
    Devuelve actualizado cuando cambia correctamente el estado, transicion_invalida cuando el paquete existe pero el cambio no está permitido y no_encontrado cuando el id no existe. Utiliza UPDATE con parámetros y revisa las filas afectadas, cuando no se actualiza ninguna fila consulta si el paquete existe.
    Evidencias: (también están en la carpeta evidencias)
        Resultado: actualizado
        Resultado: transicion_invalida
        Estado final: { id: 1, codigo: 'P001', estado: 'clasificado' }
        Estado final: { id: 2, codigo: 'P002', estado: 'clasificado' }
        Resultado: no_encontrado
        Estado final: No encontrado

Una dificultad encontrada y cómo la resolviste. Declara si utilizaste IA, si la utilizaste, explica qué solicitaste, qué incorporaste y cómo funciona.
    Una dificultad fue distinguir entre los resultados actualizado, no_encontrado y transicion_invalida.


Ejercicio 8
Archivos y comando exacto de ejecución, puerto cuando corresponda y ubicación del archivo SQLite3.
    Archivo: ejercicio08/estrellas.cjs
    Pruebas: ejercicio08/pruebas.cjs
    Ejecución: node ejercicio08/pruebas.cjs (desde cd ruta\PracticandoNodeExpress)
    Puerto: No usa, no utiliza servidor.
    SQLite3: ejercicio08/astronomia.sqlite
    Datos iniciales: material_apoyo/ejercicio08/datos.json
Qué recibe, qué devuelve, validaciones aplicadas y evidencias de las pruebas.
    Recibe los datos iniciales de constelaciones y estrellas desde datos.json. La función prepararBase crea las tablas e inserta los registros, resumenConstelaciones consulta la información relacionada.
    Validaciones: activa PRAGMA foreign_keys y comprueba que esté en 1, las tablas establecen claves primarias, nombres únicos y no vacíos, brillo no negativo y clave foránea de estrellas hacia constelaciones
    Evidencias: (también están en la carpeta evidencias)
        Primera preparación: [
        { id: 1, nombre: 'Orion', cantidad_estrellas: 2, promedio_brillo: 5 },
        { id: 2, nombre: 'Lira', cantidad_estrellas: 1, promedio_brillo: 8 },
        {
            id: 3,
            nombre: 'Cisne',
            cantidad_estrellas: 0,
            promedio_brillo: null
        }
        ]
        Segunda preparación: [
        { id: 1, nombre: 'Orion', cantidad_estrellas: 2, promedio_brillo: 5 },
        { id: 2, nombre: 'Lira', cantidad_estrellas: 1, promedio_brillo: 8 },
        {
            id: 3,
            nombre: 'Cisne',
            cantidad_estrellas: 0,
            promedio_brillo: null
        }
        ]

        Resumen de constelaciones:
        ┌─────────┬────┬─────────┬────────────────────┬─────────────────┐
        │ (index) │ id │ nombre  │ cantidad_estrellas │ promedio_brillo │
        ├─────────┼────┼─────────┼────────────────────┼─────────────────┤
        │ 0       │ 1  │ 'Orion' │ 2                  │ 5               │
        │ 1       │ 2  │ 'Lira'  │ 1                  │ 8               │
        │ 2       │ 3  │ 'Cisne' │ 0                  │ null            │
        └─────────┴────┴─────────┴────────────────────┴─────────────────┘

        Constelación vacía:
        [ { id: 3, nombre: 'Cisne' } ]

        Intentando insertar estrella en constelación 999:
        Error de clave foránea: SQLITE_CONSTRAINT: FOREIGN KEY constraint failed
        Fila guardada: 0

Una dificultad encontrada y cómo la resolviste. Declara si utilizaste IA, si la utilizaste, explica qué solicitaste, qué incorporaste y cómo funciona.
    Una dificultad fue entender cómo relacionar las dos tablas y cómo mostrar también las constelaciones que no tienen estrellas, tambien como activar un  PRAGMA foreign_keys = ON en la conexión ya que no conocia este termino. Lo anterior lo resolví utilizando LEFT JOIN y GROUP BY para agrupar los registros por constelación. 
    Sí utilicé IA para saber como activar PRAGMA foreign_keys = ON en la conexión. de ahi entendi De ahí entendí que las instrucciones PRAGMA se ejecutan mediante una consulta SQL sobre la conexión a la base de datos, antes de realizar las operaciones que necesitan las claves foráneas y se ejecutan mediante db.run(), utilizando estas líneas de código: db.run('PRAGMA foreign_keys = ON'),


Ejercicio 9
Archivos y comando exacto de ejecución, puerto cuando corresponda y ubicación del archivo SQLite3.
    Archivo: ejercicio09/app.cjs, ejercicio09/consultas.cjs, ejercicio09/validacion.cjs
    Pruebas: ejercicio09/pruebas.cjs
    Ejecución: node ejercicio09/pruebas.cjs (desde cd ruta\PracticandoNodeExpress)
    Puerto: 3009
    SQLite3: ejercicio09/registros.sqlite
Qué recibe, qué devuelve, validaciones aplicadas y evidencias de las pruebas.
    Recibe solicitudes GET /api/registros con filtros opcionales estacion, minimo, maximo, pagina y limite.
    Validaciones: estacion no puede estar vacía ni repetirse, minimo y maximo deben tener formato numérico y ser finitos, no pueden estar vacíos ni repetirse, minimo no puede ser mayor que maximo. pagina debe ser entero mayor o igual a 1, limite debe ser entero entre 1 y 20.
    Evidencias: (también están en la carpeta evidencias)
        1. Ejemplo correcto
        Estado HTTP: 200
        Total de registros: 3
        IDs encontrados: [ 1, 4 ]
        2. Segunda página
        IDs encontrados: [ 7 ]
        3. Sin coincidencias
        Total de registros: 0
        Datos: []
        4. Límites invertidos
        Estado HTTP: 400
        5. Paginación inválida
        Estado HTTP: 400
        Todas las pruebas fueron correctas.
Una dificultad encontrada y cómo la resolviste. Declara si utilizaste IA, si la utilizaste, explica qué solicitaste, qué incorporaste y cómo funciona.
   Se me dificultó hacer el archivo de pruebas, ya que tenía que realizar las peticiones con fetch y comprobar los resultados utilizando assert. Lo resolví revisando cómo enviar los parámetros en la URL, obtener la respuesta en formato JSON y comparar los resultados esperados con los obtenidos (cosa que investigue)


Ejercicio 10
Archivos y comando exacto de ejecución, puerto cuando corresponda y ubicación del archivo SQLite3.
    Archivo: ejercicio10/app.cjs, ejercicio10/app_defectuosa.cjs, ejercicio10/schema.sql, ejercicio10/init.cjs
    Pruebas: ejercicio10/pruebas.cjs
    Ejecución 1: node ejercicio10/init.cjs (desde cd ruta\PracticandoNodeExpress)
    Ejecución: node ejercicio10/pruebas.cjs
    Servidor manual: node ejercicio10/app.cjs
    Puerto: 3010 (servidor manual, las pruebas usan un puerto temporal)
    SQLite3: ejercicio10/etiquetas.sqlite
Qué recibe, qué devuelve, validaciones aplicadas y evidencias de las pruebas.
    Recibe GET /api/etiquetas?buscar=..., POST /api/etiquetas con nombre, PATCH /api/etiquetas/:id con nombre y DELETE /api/etiquetas/:id.
    Validaciones: nombre debe ser texto no vacío después de trim, id debe ser entero positivo, buscar debe ser un único texto. Los datos inválidos devuelven 400. La restricción UNIQUE se mantiene y un nombre repetido devuelve 409. Una ruta inexistente devuelve 404 en JSON y los errores inesperados devuelven 500 con mensaje genérico.
    Las consultas usan parámetros y las respuestas se envían después de terminar las operaciones de SQLite. Devuelve GET con el arreglo de etiquetas, POST exitoso con 201 y { id, nombre }, PATCH exitoso con 200 y { id, nombre }, DELETE exitoso con 204 sin cuerpo. Si PATCH o DELETE no encuentran el id devuelve 404.
    Evidencias: (también están en la carpeta evidencias)
       1. Insertar etiqueta
        Insertado: { id: 3, nombre: "D'Angelo" }

        2. Buscar etiqueta
        Encontrado: [ { id: 3, nombre: "D'Angelo" } ]

        3. Intentar insertar nombre repetido
        No se insertó el duplicado: { error: 'El nombre ya existe' }

        4. Actualizar ID inexistente
        No se actualizó ningún registro: { error: 'Etiqueta no encontrada' }

        5. Eliminar ID inexistente
        No se eliminó ningún registro: { error: 'Etiqueta no encontrada' }

        6. Intentar insertar nombre vacío
        No se insertó el nombre vacío: { error: 'Nombre inválido' }

        7. Comprobar que la API sigue funcionando
        Etiquetas que siguen registradas: [ { id: 3, nombre: "D'Angelo" } ]

        Todas las pruebas fueron correctas

Una dificultad encontrada y cómo la resolviste. Declara si utilizaste IA, si la utilizaste, explica qué solicitaste, qué incorporaste y cómo funciona.
    Una dificultad fue patch, ya que ese era el unico que no conocia,  en este caso lo investigue y su manera de usarlo
    Tambien use IA para componer mi pruebas porque no queria funcionar que hizo y que tenia mal: problemas con las peticiones fetch, las rutas de la API y la forma de comprobar las respuestas. 
    También conocí la función JSON.stringify() y entendí que se utiliza para convertir un objeto de JavaScript en una cadena de texto JSON. Esto permite enviar los datos correctamente en el cuerpo de las peticiones fetch().