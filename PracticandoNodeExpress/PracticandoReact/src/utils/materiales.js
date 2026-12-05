// ej 1 

// 1. recibe un material y devuelva un texto con su nombre y ubicación
export function obtenerInformacion(material){
  return material.nombre + " - " + material.ubicacion;
}

// 2. función flecha, si un material está disponible
export const estaDisponible = (material) => !material.reservado;


// 3.  normalice un texto
export const normalizarTexto = (texto) => {
  return texto.trim().toLowerCase();
};


// Ejercicio 3,  material con el mismo nombre y ubicación 
export const existeDuplicado = (lista, nombre, ubicacion) =>
  lista.some((m) =>
      normalizarTexto(m.nombre) === normalizarTexto(nombre) &&
      normalizarTexto(m.ubicacion) === normalizarTexto(ubicacion)

    );

    
// Ejercicio 4: aplica los tres filtros a la vez (no modifica el arreglo original)
export const filtrarMateriales = (lista, busqueda, categoria, soloDisponibles) => {
  const texto = normalizarTexto(busqueda);
  return lista.filter((m) => {
    const coincideNombre = normalizarTexto(m.nombre).includes(texto);
    const coincideCategoria = categoria === "Todas" || m.categoria === categoria;
    const coincideDisponible = !soloDisponibles || estaDisponible(m);
    return coincideNombre && coincideCategoria && coincideDisponible;
  });
};