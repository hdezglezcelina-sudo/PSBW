import { estaDisponible } from "../utils/materiales";

function DetalleMaterial({ idSeleccionado, material, onCerrar }) {
    let contenido;

    if (idSeleccionado === null) {
        contenido = <p>Selecciona un material</p>;
    }
    else if (!material) {
        contenido = <p>El material seleccionado ya no existe</p>;
    } 
    else {
        contenido = (
            <>
                <h3>{material.nombre}</h3>
                <p>ID: {material.id}</p>
                <p>Descripción: {material.descripcion}</p>
                <p>Categoría: {material.categoria}</p>
                <p>Ubicación: {material.ubicacion}</p>
                <p>Estado: {estaDisponible(material) ? "Disponible" : "Reservado"}</p>
            </>
        );
    }

    return (
        <section className="panel">
            <h2>Detalle</h2>
            {contenido}
            {idSeleccionado !== null && (
                <button type="button" onClick={onCerrar}>Cerrar detalle</button>
            )}
        </section>
    );
}

export default DetalleMaterial;