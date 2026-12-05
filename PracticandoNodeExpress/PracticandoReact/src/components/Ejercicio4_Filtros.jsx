import { categorias } from "../data/materiales";

function Filtros({ busqueda, setBusqueda, categoria, setCategoria, soloDisponibles, setSoloDisponibles, onLimpiar }) {
    return (
        <section className="panel">
            <h2>Buscar y filtrar</h2>

            <label htmlFor="busqueda">Buscar por nombre</label>
            <input
                id="busqueda"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)} />

            <label htmlFor="filtroCategoria">Categoría</label>
            <select
                id="filtroCategoria"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}>
                <option value="Todas">Todas</option>
                {categorias.map((c) => (
                    <option key={c} value={c}>{c}</option>
                ))}
            </select>

            <label className="check">
                <input
                    type="checkbox"
                    checked={soloDisponibles}
                    onChange={(e) => setSoloDisponibles(e.target.checked)} />
                Solo disponibles
            </label>

            <button type="button" onClick={onLimpiar}>Limpiar filtros</button>
        </section>
    );
}

export default Filtros;