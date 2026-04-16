// src/Components/PedidosContext.jsx
// Conectado al backend: /api/pedidos

import { createContext, useContext, useState, useEffect } from "react";
import { api } from "../api";

export const PedidosContext = createContext(null);

export function PedidosProvider({ children }) {
  const [pedidos,  setPedidos]  = useState([]);
  const [cargando, setCargando] = useState(false);

  // ── Cargar pedidos desde la API al montar ───────────────────────────────
  useEffect(() => {
    cargarPedidos();
  }, []);

  const cargarPedidos = async () => {
    setCargando(true);
    try {
      const data = await api.get("/pedidos");
      setPedidos(data);
    } catch (err) {
      console.error("Error cargando pedidos:", err.message);
    } finally {
      setCargando(false);
    }
  };

  // ── Cambiar estado del pedido (avanzar en el kanban) ────────────────────
  const cambiarEstado = async (id, nuevoEstado) => {
    try {
      const actualizado = await api.patch(`/pedidos/${id}/estado`, {
        estado: nuevoEstado,
      });
      setPedidos(prev =>
        prev.map(p => p.id === id ? actualizado : p)
      );
    } catch (err) {
      console.error("Error cambiando estado pedido:", err.message);
    }
  };

  // ── Eliminar pedido ─────────────────────────────────────────────────────
  const eliminar = async (id) => {
    try {
      await api.delete(`/pedidos/${id}`);
      setPedidos(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      console.error("Error eliminando pedido:", err.message);
    }
  };

  // ── Agregar pedido nuevo ────────────────────────────────────────────────
  const agregarPedido = async (datos) => {
    try {
      const nuevo = await api.post("/pedidos", datos);
      setPedidos(prev => [nuevo, ...prev]);
      return nuevo;
    } catch (err) {
      throw err;
    }
  };

  return (
    <PedidosContext.Provider value={{
      pedidos,
      cargando,
      agregarPedido,
      cambiarEstado,
      eliminar,
      recargar: cargarPedidos,
    }}>
      {children}
    </PedidosContext.Provider>
  );
}

export function usePedidos() {
  return useContext(PedidosContext);
}
