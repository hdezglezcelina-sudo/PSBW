import TarjetaMaterial from "./TarjetaMaterial";

function ListaMateriales({ materiales, onVerDetalle, onAlternarReserva }) {
    if (materiales.length === 0) {
        return <p>No hay materiales que coincidan con los filtros</p>;
    }

    return (
        <div className="lista">
            {materiales.map((material) => (
                <TarjetaMaterial
                    key={material.id}
                    material={material}
                    onVerDetalle={onVerDetalle}
                    onAlternarReserva={onAlternarReserva} />
            ))}
        </div>
    );
}

export default ListaMateriales;