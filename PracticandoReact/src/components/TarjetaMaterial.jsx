import { obtenerInformacion, estaDisponible } from "../utils/materiales";

function TarjetaMaterial({ material, onVerDetalle, onAlternarReserva }) {
    const disponible = estaDisponible(material);

    return (
        <article className={disponible ? "tarjeta" : "tarjeta reservada"}>
            <h3>{material.nombre}</h3>
            <p>{obtenerInformacion(material)}</p>
            <p>Categoría: {material.categoria}</p>
            <p>Estado: {disponible ? "Disponible" : "Reservado"}</p>

            <button type="button" onClick={() => onVerDetalle(material.id)}>
                Ver detalle
            </button>
            <button type="button" onClick={() => onAlternarReserva(material.id)}>
                {disponible ? "Reservar" : "Liberar"}
            </button>
        </article>
    );
}

export default TarjetaMaterial;