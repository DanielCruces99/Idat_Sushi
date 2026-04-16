// src/Components/ReservasContext.jsx
// Conectado al backend: /api/reservas y /api/mesas

import { createContext, useContext, useState, useEffect } from "react";
import { api } from "../api";

export const MESAS_DISPONIBLES = [
  "Mesa 1","Mesa 2","Mesa 3","Mesa 4","Mesa 5",
  "Mesa 6","Mesa 7","Mesa 8","Mesa 9","Mesa 10",
  "Mesa 11","Mesa 12","Mesa 13","Mesa 14","Mesa 15",
];

export const CAPACIDAD_MESA = {
  "Mesa 1":6,"Mesa 2":8,"Mesa 3":4,"Mesa 4":2,"Mesa 5":4,
  "Mesa 6":2,"Mesa 7":4,"Mesa 8":6,"Mesa 9":5,"Mesa 10":4,
  "Mesa 11":3,"Mesa 12":2,"Mesa 13":2,"Mesa 14":6,"Mesa 15":8,
};

export const ReservasContext = createContext(null);

export function ReservasProvider({ children }) {
  const [reservas,  setReservas]  = useState([]);
  const [newCount,  setNewCount]  = useState(0);
  const [cargando,  setCargando]  = useState(false);

  // ── Cargar reservas desde la API al montar ──────────────────────────────
  useEffect(() => {
    cargarReservas();
  }, []);

  const cargarReservas = async () => {
    setCargando(true);
    try {
      const data = await api.get("/reservas");
      setReservas(data);
    } catch (err) {
      console.error("Error cargando reservas:", err.message);
    } finally {
      setCargando(false);
    }
  };

  // ── Crear nueva reserva (formulario público del cliente) ────────────────
  const agregarReserva = async (datos) => {
    try {
      const nueva = await api.post("/reservas", {
        nombre:      datos.nombre,
        telefono:    datos.telefono,
        fecha:       datos.fecha,
        hora:        datos.hora,
        personas:    datos.personas,
        ocasion:     datos.ocasion || "",
        notas:       datos.notas  || "",
        mesa_nombre: datos.mesaElegida || null,
      });
      setReservas(prev => [nueva, ...prev]);
      setNewCount(n => n + 1);
      return nueva;
    } catch (err) {
      throw err;
    }
  };

  // ── Cambiar estado (confirmar / cancelar) ───────────────────────────────
  const cambiarEstado = async (id, nuevoEstado) => {
    try {
      const actualizada = await api.patch(`/reservas/${id}/estado`, {
        estado: nuevoEstado,
      });
      setReservas(prev =>
        prev.map(r => r.id === id ? actualizada : r)
      );
    } catch (err) {
      console.error("Error cambiando estado:", err.message);
    }
  };

  // ── Editar fecha y hora ─────────────────────────────────────────────────
  const editarFechaHora = async (id, fecha, hora) => {
    try {
      const actualizada = await api.patch(`/reservas/${id}/fecha`, {
        fecha, hora,
      });
      setReservas(prev =>
        prev.map(r => r.id === id ? actualizada : r)
      );
    } catch (err) {
      console.error("Error editando fecha:", err.message);
    }
  };

  // ── Eliminar reserva ────────────────────────────────────────────────────
  const eliminar = async (id) => {
    try {
      await api.delete(`/reservas/${id}`);
      setReservas(prev => prev.filter(r => r.id !== id));
    } catch (err) {
      console.error("Error eliminando reserva:", err.message);
    }
  };

  // ── Estado visual de mesas para fecha+hora ──────────────────────────────
  // Consulta el backend en vez de calcularlo localmente
  const calcularEstadoMesas = async (fecha, hora) => {
    try {
      const data = await api.get(
        `/reservas/mesas-estado?fecha=${fecha}&hora=${hora}`
      );
      return data;
    } catch (err) {
      console.error("Error obteniendo estado mesas:", err.message);
      return {};
    }
  };

  const mesaDisponible = (mesa, fecha, hora) => {
    return !reservas.some(
      r => r.mesa === mesa &&
           r.fecha === fecha &&
           r.hora  === hora  &&
           r.estado !== "cancelada"
    );
  };

  const clearNewCount = () => setNewCount(0);

  return (
    <ReservasContext.Provider value={{
      reservas,
      newCount,
      cargando,
      agregarReserva,
      cambiarEstado,
      eliminar,
      editarFechaHora,
      clearNewCount,
      mesaDisponible,
      calcularEstadoMesas,
      recargar: cargarReservas,
    }}>
      {children}
    </ReservasContext.Provider>
  );
}

export function useReservas() {
  return useContext(ReservasContext);
}
