import { useState, useEffect } from "react";
import "./App.css";
import { materialesIniciales } from "./data/materiales";
import { filtrarMateriales, estaDisponible } from "./utils/materiales";
import Encabezado from "./components/Encabezado";
import FormularioMaterial from "./components/Ejercicio3_Formulario";
import Filtros from "./components/Ejercicio4_Filtros";
import ListaMateriales from "./components/ListaMateriales";
import DetalleMaterial from "./components/Ejercicio5_Detalle";
import Ejercicio7_Resumen from "./components/Ejercicio7_Resumen";
import Ejercicio8_Restablecer from "./components/Ejercicio8_Restablecer";

const CLAVE_STORAGE = "segunda-vida-materiales";

// Eje 8, lee localStorage
// consultado con ia: (porque no recordaba) :(
function cargarMateriales() {
    try {
        const guardado = localStorage.getItem(CLAVE_STORAGE);
        if (!guardado) {
            return materialesIniciales;
        }
        const datos = JSON.parse(guardado);
        return Array.isArray(datos) ? datos : materialesIniciales;
    } catch {
        return materialesIniciales;
    }
}

function App() {
    const [materiales, setMateriales] = useState(cargarMateriales);
    const [busqueda, setBusqueda] = useState("");
    const [categoria, setCategoria] = useState("Todas");
    const [soloDisponibles, setSoloDisponibles] = useState(false);
    const [idSeleccionado, setIdSeleccionado] = useState(null);

    const [reinicioFormulario, setReinicioFormulario] = useState(0);

    // consultado con ia: (porque no recordaba) :(
    useEffect(() => {
        localStorage.setItem(CLAVE_STORAGE, JSON.stringify(materiales));
    }, [materiales]);

    // eje 3
    function agregarMaterial(nuevo) {
        setMateriales(actuales => [...actuales, nuevo]);
    }

    // eje 6
    function alternarReserva(id) {
        setMateriales(actuales =>
            actuales.map(m => m.id === id ? { ...m, reservado: !m.reservado } : m)
        );
    }

    // eje 4
    function limpiarFiltros() {
        setBusqueda("");
        setCategoria("Todas");
        setSoloDisponibles(false);
    }

    // eje 8
    function restablecerDatos() {
        setMateriales(materialesIniciales);
        setIdSeleccionado(null);
        limpiarFiltros();
        setReinicioFormulario(r => r + 1);
    }

    // eje 4
    const materialesFiltrados = filtrarMateriales(materiales, busqueda, categoria, soloDisponibles);
    const materialSeleccionado = materiales.find(m => m.id === idSeleccionado);  // eje, el detalle sigue aunque el filtro oculte la tarjeta

    // eje 7, totales calculados
    const totalDisponibles = materiales.filter(estaDisponible).length;
    const totalReservados = materiales.length - totalDisponibles;

    return (
        <div className="app">
            <Encabezado />

            <main className="contenido">
    <div>
        <FormularioMaterial key={reinicioFormulario} materiales={materiales} onAgregar={agregarMaterial} />
        
        <Filtros busqueda={busqueda} setBusqueda={setBusqueda} categoria={categoria} setCategoria={setCategoria} soloDisponibles={soloDisponibles} 
        setSoloDisponibles={setSoloDisponibles} onLimpiar={limpiarFiltros} />
        
        <Ejercicio8_Restablecer onRestablecer={restablecerDatos} />
    </div>

    <section>
        <Ejercicio7_Resumen totalMateriales={materiales.length} totalDisponibles={totalDisponibles} totalReservados={totalReservados} totalResultados={materialesFiltrados.length} />
        
        <h2>Materiales</h2>
        <ListaMateriales materiales={materialesFiltrados} onVerDetalle={setIdSeleccionado} onAlternarReserva={alternarReserva} />
        
        <DetalleMaterial idSeleccionado={idSeleccionado} material={materialSeleccionado} onCerrar={() => setIdSeleccionado(null)} />
    </section>
</main>
        </div>
    );
}

export default App;