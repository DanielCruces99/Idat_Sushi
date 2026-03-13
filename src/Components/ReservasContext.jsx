// src/Components/ReservasContext.jsx
import { createContext, useContext, useState } from "react";

const RESERVAS_INICIALES = [
  { id: 1, nombre: "Carlos Mendoza",  telefono: "987-654-321", fecha: "2025-07-10", hora: "20:00", personas: 4, mesa: "Mesa 3",  estado: "confirmada", nota: "Cumpleaños" },
  { id: 2, nombre: "Lucía Fernández", telefono: "912-345-678", fecha: "2025-07-10", hora: "21:00", personas: 2, mesa: "Mesa 7",  estado: "pendiente",  nota: "" },
  { id: 3, nombre: "Roberto Silva",   telefono: "945-111-222", fecha: "2025-07-10", hora: "19:30", personas: 6, mesa: "Mesa 1",  estado: "confirmada", nota: "Reunión empresa" },
  { id: 4, nombre: "Ana Torres",      telefono: "933-777-888", fecha: "2025-07-11", hora: "20:30", personas: 3, mesa: "Mesa 5",  estado: "cancelada",  nota: "" },
 
];

export const MESAS_DISPONIBLES = [
  "Mesa 1","Mesa 2","Mesa 3","Mesa 4","Mesa 5",
  "Mesa 6","Mesa 7","Mesa 8","Mesa 9","Mesa 10",
  "Mesa 11","Mesa 12","Mesa 13","Mesa 14","Mesa 15",
];

// Capacidad sugerida por mesa
export const CAPACIDAD_MESA = {
  "Mesa 1": 6, "Mesa 2": 8, "Mesa 3": 4, "Mesa 4": 2,  "Mesa 5": 4,
  "Mesa 6": 2, "Mesa 7": 4, "Mesa 8": 6, "Mesa 9": 5,  "Mesa 10": 4,
  "Mesa 11":3, "Mesa 12":2, "Mesa 13":2, "Mesa 14":6,  "Mesa 15":8,
};

function asignarMesa(reservas, fecha, hora) {
  const ocupadas = reservas
    .filter(r => r.fecha === fecha && r.hora === hora && r.estado !== "cancelada")
    .map(r => r.mesa);
  return MESAS_DISPONIBLES.find(m => !ocupadas.includes(m)) || "Mesa 15";
}

// Devuelve el estado visual de cada mesa para una fecha+hora dada
export function calcularEstadoMesas(reservas, fecha, hora) {
  const estadoMesas = {};
  MESAS_DISPONIBLES.forEach(mesa => {
    const reserva = reservas.find(
      r => r.mesa === mesa && r.fecha === fecha && r.hora === hora && r.estado !== "cancelada"
    );
    if (!reserva) {
      estadoMesas[mesa] = { estado: "libre", reserva: null };
    } else if (reserva.estado === "confirmada") {
      estadoMesas[mesa] = { estado: "ocupada", reserva };
    } else if (reserva.estado === "pendiente") {
      estadoMesas[mesa] = { estado: "pendiente", reserva };
    }
  });
  return estadoMesas;
}

export const ReservasContext = createContext(null);

export function ReservasProvider({ children }) {
  const [reservas, setReservas] = useState(RESERVAS_INICIALES);
  const [nextId,   setNextId]   = useState(RESERVAS_INICIALES.length + 1);
  const [newCount, setNewCount] = useState(0);

  const agregarReserva = (datos) => {
    // Si el cliente eligió una mesa, verificar que siga libre antes de guardar
    // (puede haber cambiado entre que vio el mapa y que confirmó)
    let mesa = datos.mesaElegida;

    if (mesa) {
      const yaOcupada = reservas.some(
        r => r.mesa === mesa &&
             r.fecha === datos.fecha &&
             r.hora  === datos.hora  &&
             r.estado !== "cancelada"
      );
      // Si ya está ocupada, asignar la siguiente libre automáticamente
      if (yaOcupada) {
        mesa = asignarMesa(reservas, datos.fecha, datos.hora);
      }
    } else {
      mesa = asignarMesa(reservas, datos.fecha, datos.hora);
    }

    const nueva = {
      id: nextId,
      nombre:   datos.nombre,
      telefono: datos.telefono,
      fecha:    datos.fecha,
      hora:     datos.hora,
      personas: parseInt(datos.personas) || datos.personas,
      mesa,
      estado: "pendiente",
      nota:   datos.ocasion || datos.notas || "",
      esNueva: true,
    };
    setReservas(prev => [nueva, ...prev]);
    setNextId(n => n + 1);
    setNewCount(n => n + 1);
    return nueva;
  };

  const cambiarEstado = (id, nuevoEstado) =>
    setReservas(prev => prev.map(r => r.id === id ? { ...r, estado: nuevoEstado } : r));

  const eliminar = (id) =>
    setReservas(prev => prev.filter(r => r.id !== id));

  const editarFechaHora = (id, fecha, hora) =>
    setReservas(prev => prev.map(r => r.id === id ? { ...r, fecha, hora } : r));

  const clearNewCount = () => setNewCount(0);

  // Verificar si una mesa está disponible para fecha+hora
  const mesaDisponible = (mesa, fecha, hora) => {
    return !reservas.some(
      r => r.mesa === mesa && r.fecha === fecha && r.hora === hora && r.estado !== "cancelada"
    );
  };

  return (
    <ReservasContext.Provider value={{
      reservas,
      newCount,
      agregarReserva,
      cambiarEstado,
      eliminar,
      editarFechaHora,
      clearNewCount,
      mesaDisponible,
      calcularEstadoMesas: (fecha, hora) => calcularEstadoMesas(reservas, fecha, hora),
    }}>
      {children}
    </ReservasContext.Provider>
  );
}

export function useReservas() {
  return useContext(ReservasContext);
}
