function Ejercicio8_Restablecer({ onRestablecer }) {
    return (
        <section className="panel">
            <h2>Restablecer datos</h2>
            <p>Recupera los seis materiales originales y elimina los agregados.</p>
            <button type="button" onClick={onRestablecer}>
                Restablecer datos iniciales
            </button>
        </section>
    );
}

export default Ejercicio8_Restablecer;