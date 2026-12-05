import { useState } from "react";
import { categorias } from "../data/materiales";
import { normalizarTexto, existeDuplicado } from "../utils/materiales";

function FormularioMaterial({ materiales, onAgregar }) {
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [categoria, setCategoria] = useState("");
    const [ubicacion, setUbicacion] = useState("");
    const [error, setError] = useState("");
    const [exito, setExito] = useState("");

    function enviar(e) {
        e.preventDefault();
        setExito("");

        if (!normalizarTexto(nombre) || !normalizarTexto(descripcion) || !categoria || !normalizarTexto(ubicacion) ) {
            setError("Completa todos los campos (no pueden ser solo espacios)");
            return;
        }

        if (existeDuplicado(materiales, nombre, ubicacion)) {
            setError("Ya existe un material con ese nombre en esa ubicación");
            return;
        }

        const nuevo = {
            id: "mat-" + Date.now(),
            nombre: nombre.trim(),
            descripcion: descripcion.trim(),
            categoria: categoria,
            ubicacion: ubicacion.trim(),
            reservado: false
        };

        onAgregar(nuevo);
        setExito(`"${nuevo.nombre}" se registró correctamente`);
        setError("");
        setNombre("");
        setDescripcion("");
        setCategoria("");
        setUbicacion("");
    }

    return (
        <section className="panel">
            <h2>Registrar material</h2>
            <form onSubmit={enviar}>
                <label htmlFor="nombre">Nombre</label>
                <input
                    id="nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)} />

                <label htmlFor="descripcion">Descripción</label>
                <input
                    id="descripcion"
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)} />

                <label htmlFor="categoria">Categoría</label>
                <select
                    id="categoria"
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}>
                    <option value="">Selecciona una categoría</option>
                    {categorias.map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>

                <label htmlFor="ubicacion">Ubicación</label>
                <input
                    id="ubicacion"
                    value={ubicacion}
                    onChange={(e) => setUbicacion(e.target.value)} />

                <button type="submit">Registrar</button>
            </form>

            {error && <p className="mensaje error" role="alert">{error}</p>}
            {exito && <p className="mensaje exito">{exito}</p>}
        </section>
    );
}

export default FormularioMaterial;