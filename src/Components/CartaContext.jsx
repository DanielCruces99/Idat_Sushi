// src/Components/CartaContext.jsx
// Conectado al backend: /api/carta

import { createContext, useContext, useState, useEffect } from "react";
import { api } from "../api";

export const CartaContext = createContext(null);

export function CartaProvider({ children }) {
  const [platos,   setPlatos]   = useState([]);
  const [cargando, setCargando] = useState(false);

  // ── Cargar platos desde la API al montar ────────────────────────────────
  useEffect(() => {
    cargarCarta();
  }, []);

  const cargarCarta = async () => {
    setCargando(true);
    try {
      const data = await api.get("/carta");
      setPlatos(data);
    } catch (err) {
      console.error("Error cargando carta:", err.message);
    } finally {
      setCargando(false);
    }
  };

  // ── Toggle insumo (activa/desactiva disponibilidad) ─────────────────────
  const toggleInsumo = async (platoId, insumoNombre) => {
    try {
      const actualizado = await api.patch(
        `/carta/${platoId}/insumos/${encodeURIComponent(insumoNombre)}`
      );
      setPlatos(prev =>
        prev.map(p => p.id === platoId ? actualizado : p)
      );
    } catch (err) {
      console.error("Error toggling insumo:", err.message);
    }
  };

  // ── Cambiar estado manualmente ──────────────────────────────────────────
  const cambiarEstado = (id, nuevoEstado) => {
    setPlatos(prev =>
      prev.map(p => p.id === id ? { ...p, estado: nuevoEstado } : p)
    );
  };

  return (
    <CartaContext.Provider value={{
      platos,
      cargando,
      toggleInsumo,
      cambiarEstado,
      recargar: cargarCarta,
    }}>
      {children}
    </CartaContext.Provider>
  );
}

export function useCarta() {
  return useContext(CartaContext);
}
