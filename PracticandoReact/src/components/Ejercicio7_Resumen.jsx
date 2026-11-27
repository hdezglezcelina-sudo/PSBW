function Ejercicio7_Resumen({ totalMateriales, totalDisponibles, totalReservados, totalResultados }) {
    return (
        <section className="panel">
            <h2>Resumen</h2>

            <p>Total registrados: {totalMateriales}</p>
            <p>Disponibles: {totalDisponibles}</p>
            <p>Reservados: {totalReservados}</p>
            <p>Resultados de los filtros: {totalResultados}</p>

            {totalDisponibles === 0 ? <p className="mensaje error">No hay materiales disponibles</p> : <p className="mensaje exito">Hay materiales disponibles</p>}
            
            {totalReservados > 0 && <p>Hay materiales reservados</p>}
        </section>
    );
}

export default Ejercicio7_Resumen;