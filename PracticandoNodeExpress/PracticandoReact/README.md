 Segunda Vida – Banco de materiales para maquetas

 Instalación y ejecución
Requisitos: 
    Node.js
    npm
Instalar dependencias
Descargar o clonar el repositorio.
Dentro de la carpeta PracticandoReact, ejecutar:
    npm install
    npm run dev
Abrir en el navegador la dirección que aparece en la terminal,  http://localhost:5173/.



 Ejercicio 1
1. ¿Qué hace y en qué archivos está?
Define los seis materiales iniciales y las tres funciones auxiliares que usa toda la aplicación. 
Está en src/data/materiales.js y src/utils/materiales.js.
2. ¿Qué conceptos utilicé?
Arreglos de objetos, export/import, una función declarada con function (obtenerInformacion), una flecha con retorno implícito (estaDisponible) y una flecha con bloque y return explícito (normalizarTexto).
3. ¿Qué datos recibe y qué resultado produce?
obtenerInformacion recibe un material y devuelve un texto como "Cartón corrugado - Estante A".
estaDisponible recibe un material y devuelve true si no está reservado. 
normalizarTexto recibe un texto y lo devuelve sin espacios al inicio y al final y en minúsculas. 
Las tres se usan en la app: en las tarjetas, en el detalle, en el filtro y en la validación del formulario.
4. ¿Qué dificultad encontré y cómo la resolví?
Lo difícil fue recordar la estructura de la funcion felcha con bloque
5. ¿Utilicé inteligencia artificial?
No. Para delcarar arreglo y todo eso no.


 Ejercicio 2
1. ¿Qué hace y en qué archivos está?
Divide la pantalla en componentes: encabezado, formulario, filtros, resumen, lista, tarjeta y detalle. 
Está en src/App.jsx y en src/components/ (Encabezado.jsx, Ejercicio3_Formulario.jsx, Ejercicio4_Filtros.jsx, ListaMateriales.jsx, TarjetaMaterial.jsx, Ejercicio5_Detalle.jsx, Ejercicio7_Resumen.jsx y Ejercicio8_Restablecer.jsx).
2. ¿Qué conceptos utilicé?
Componentes de función, props, map para generar las tarjetas, estado en el componente principal.
3. ¿Qué datos recibe y qué resultado produce?
Los componentes reciben información mediante props, como los materiales y las funciones para realizar acciones. Con esos datos muestran las diferentes partes de la interfaz.
4. ¿Qué dificultad encontré y cómo la resolví?
Una dificultad fue comprender cómo pasar información entre componentes. 
5. ¿Utilicé inteligencia artificial?
Sí. Se utilizó como apoyo para comprender cómo funcionan las props, entendi que sirven para compartir datos y permitir que los componentes trabajen con ellos sin modificar directamente la información original en el eje 2 se utilizaron para comunicar los componentes de la aplicación. Desde App.jsx se envían los materiales y las funciones necesarias a componentes como el formulario, los filtros y la lista de materiales. Los componentes hijos reciben esa información mediante props y la utilizan para mostrar los datos o solicitar acciones, como registrar o reservar materiale


 Ejercicio 3
1. ¿Qué hace y en qué archivos está?
Permite registrar un material nuevo con nombre, descripción, categoría (select) y ubicación. 
Valida los datos y muestra mensajes dentro de la página.
Está en src/components/Ejercicio3_Formulario.jsx, con existeDuplicado en src/utils/materiales.js y agregarMaterial en src/App.jsx.
2. ¿Qué conceptos utilicé?
useState, formularios controlados, eventos, onChange, onSubmit, preventDefault, validaciones y generación de identificadores
3. ¿Qué datos recibe y qué resultado produce?
Recibe el arreglo de materiales (para revisar duplicados) y la función onAgregar. 
Si algún campo está vacío o solo tiene espacios, muestra un error y conserva lo escrito. 
Si el nombre y la ubicación ya existen, muestra otro error. 
Si todo es válido, crea un material con id único y reservado: false, limpia el formulario y muestra una confirmación.
4. ¿Qué dificultad encontré y cómo la resolví?
Una dificultad fue el id: al principio usaba Math.random(), que no es estable, y lo cambié por "mat-" + Date.now(). (que ese se utilizo la ia para mejorar esa parte)
5. ¿Utilicé inteligencia artificial?
Para el id porque lo usaba con -ramdon pero me aparecio que no era lo mejor en este caos y sugirio poner: "mat-" + Date.now()



 Ejercicio 4
1. ¿Qué hace y en qué archivos está?
Permite buscar por nombre, filtrar por categoría o todas y tambien mostrar solo los disponibles.
Está en src/components/Ejercicio4_Filtros.jsx, filtrarMateriales en src/utils/materiales.js y los estados en src/App.jsx.
2. ¿Qué conceptos utilicé?
filter, includes y funciones recibidas por props
3. ¿Qué datos recibe y qué resultado produce?
filtrarMateriales recibe el arreglo, el texto de búsqueda, la categoría y si se piden solo disponibles. 
Devuelve un arreglo nuevo con los materiales que cumplen las tres condiciones. 
Si no hay resultados, ListaMateriales muestra "No hay materiales que coincidan con los filtros". "Limpiar filtros" regresa los tres controles a su valor inicial.
4. ¿Qué dificultad encontré y cómo la resolví?
Juntar los tres filtros sin modificar la lista original. Lo resolví usando un solo filter, donde reviso las tres condiciones al mismo tiempo con &&. Así, los resultados se guardan en un arreglo nuevo y la lista original se mantiene igual.
5. ¿Utilicé inteligencia artificial?
Solo por dudas en este caso


 Ejercicio 5
1. ¿Qué hace y en qué archivos está?
Permite seleccionar un material para consultar toda su información y cerrar la sección de detalle cuando ya no se necesite
Está en src/components/Ejercicio5_Detalle.jsx y src/App.jsx.
2. ¿Qué conceptos utilicé?
useState, find, identificadores, props
3. ¿Qué datos recibe y qué resultado produce?
Recibe idSeleccionado, el material encontrado y la función onCerrar. 
Sin selección muestra "Selecciona un material para consultar sus datos",
con selección muestra id, descripción, categoría, ubicación y estado
y si el id ya no corresponde a ningún material, muestra un mensaje de que ya no existe.
4. ¿Qué dificultad encontré y cómo la resolví?
Tuve problemas para que el detalle del material siguiera apareciendo al usar los filtros. Lo solucioné buscando el material en la lista completa y guardando su ID para que la información se actualice cuando se reserva o se libera.
5. ¿Utilicé inteligencia artificial?
No

 Ejercicio 6
1. ¿Qué hace y en qué archivos está?
Cada tarjeta tiene un botón "Reservar" o "Liberar" según su estado.  Permite cambiar la disponibilidad de los materiales. Cuando un material está disponible se puede reservar y cuando está reservado se puede liberar.
Está en src/components/TarjetaMaterial.jsx (botón) y en la función alternarReserva de src/App.jsx.
2. ¿Qué conceptos utilicé?
map, spread operator (...), useState, props, funciones flecha y actualización inmutable del estado.
3. ¿Qué datos recibe y qué resultado produce?
Recibe el id del material. Devuelve un arreglo nuevo donde solo ese material cambia su reservado, y los demás quedan igual. Como todo se calcula desde el estado, la tarjeta, el detalle, el filtro "Solo disponibles" y el resumen se actualizan solos.
4. ¿Qué dificultad encontré y cómo la resolví?
Evitar la asignación directa (material.reservado = true). Lo resolví creando siempre objetos y arreglos nuevos.
5. ¿Utilicé inteligencia artificial?
Sí. La utilize por la estrcutura del spread operator y lo de nuevos arreglos y objetos para actualizar correctamente el estado



 Ejercicio 7
1. ¿Qué hace y en qué archivos está?
Muestra el total de materiales, los disponibles, los reservados y cuántos resultados dan los filtros actuales, además de mensajes según la situación. 
Está en src/components/Ejercicio7_Resumen.jsx y los cálculos en src/App.jsx.
2. ¿Qué conceptos utilicé?
filter, operador ternario para alternar entre dos mensajes y && para mostrar un aviso solo cuando se cumple una condición
3. ¿Qué datos recibe y qué resultado produce?
Recibe cuatro números: total, disponibles, reservados y resultados. 
Muestra los cuatro totales: con ternario muestra "No hay materiales disponibles" o "Hay materiales disponibles" y con && muestra "Hay materiales reservados" solo si hay al menos uno.
4. ¿Qué dificultad encontré y cómo la resolví?
Una dificultad fue mantener los totales actualizados después de registrar, reservar, liberar o filtrar materiales. La resolví calculando los valores a partir de los arreglos actuales, en lugar de mantener contadores independientes.
5. ¿Utilicé inteligencia artificial?
Sí, la utilice en App.jsx para los calculos, 
especificamente aquí:const totalDisponibles = materiales.filter(estaDisponible).length;
                     const totalReservados = materiales.length - totalDisponibles;
La primera cuenta los materiales disponibles utilizando filter y la segunda obtiene los reservados restando los disponibles al total de materiales.



 Ejercicio 8 · Persistencia con JSON y useEffect
1. ¿Qué hace y en qué archivos está?
Guarda los materiales en localStorage para recuperarlos al recargar, y tiene un botón "Restablecer datos iniciales". 
Está en src/App.jsx (cargarMateriales, el useEffect y restablecerDatos) y en src/components/Ejercicio8_Restablecer.jsx.
2. ¿Qué conceptos utilicé?
localStorage, JSON.stringify y JSON.parse, useEffect con dependencia [materiales],  try/catch por si el dato guardado está dañado, y la propiedad key para reiniciar el formulario.
3. ¿Qué datos recibe y qué resultado produce?
Al iniciar lee el JSON guardado, si no existe, usa los seis iniciales. 
Cada vez que cambia el arreglo de materiales, el useEffect lo guarda. 
El botón de restablecer vuelve a los seis materiales originales (todos disponibles), borra los agregados, limpia selección, filtros, mensajes y formulario, y como eso también se guarda, el resultado se mantiene al recargar.
4. ¿Qué dificultad encontré y cómo la resolví?
Una dificultad fue recuperar los datos guardados sin sobrescribirlos con los materiales iniciales. Se resolvió creando una función cargarMateriales() que comprueba si existen datos guardados y utiliza los materiales iniciales cuando no hay información
5. ¿Utilicé inteligencia artificial?
Sí, la utilice para ver cómo funcionan:
    localStorage.getItem: permite recuperar los materiales que se guardaron anteriormente en el navegador
    JSON.parse: convierte los datos guardados en texto JSON nuevamente en un arreglo de objetos para poder utilizarlos.
    cargarMateriales(): comprueba si existen materiales guardados. Si existen, los recupera, si no, utiliza los seis materiales iniciales


Explicación breve:
• Qué información llega mediante props y cuál se conserva en estado.
    utilicé props para pasar información y funciones entre los componentes. Por ejemplo, desde App.jsx envío la lista de materiales al formulario, los filtros y la lista de tarjetas, además de las funciones para agregar, reservar y liberar materiales.

• Por qué filtrar no debe eliminar materiales del arreglo original.
    Porque los filtros solo deberian ocultar informacion es importante que al aplicar un filtro no se eliminen los materiales que no coinciden, porque podrían necesitarse después. Por se utiliza filter

• Por qué actualizar el estado requiere crear nuevos arreglos u objetos.
    Porque React necesita detectar que el estado cambió para actualizar la interfaz. 
    Cuando agrego un material o cambio su disponibilidad al reservarlo o liberarlo, creo un nuevo arreglo u objeto en lugar de modificar directamente el original. Así React puede reconocer los cambios y mostrar la información actualizada.

• Qué hace el useEffect de persistencia y de qué depende.
    El useEffect se encarga de guardar los materiales en localStorage cada vez que cambia la lista y depende de los materiales recuperados de localStorage.getItem y JSON.parse

• Por qué esta aplicación puede cambiar su interfaz sin recargar y por qué eso no significa que tenga un
servidor propio
    Porque React detecta los cambios en el estado y actualiza automáticamente los componentes que necesitan mostrar información nueva.
    No tiene swervidor propio porque los datos se manejan directamente en el navegador y se guardan en localStorage, sin utilizar una base de datos ni un servidor para administrar los materiales.



DATO ADICIONAL A LOS EJERCICIOS: Utilicé un poco de IA como apoyo para crear y mejorar los estilos CSS de la aplicación para que tuviera formato y se viera mas bonito