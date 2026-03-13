// src/Components/PedidosContext.jsx
import { createContext, useContext, useState } from "react";

const PEDIDOS_INICIALES = [
  { id: 1, mesa: "Mesa 3", cliente: "Carlos Mendoza",  platos: ["Ramen Tonkotsu", "Gyozas x6"],       total: "S/ 52", hora: "19:45", estado: "en-espera" },
  { id: 2, mesa: "Mesa 7", cliente: "Lucía Fernández", platos: ["Sushi Mixto", "Sake"],               total: "S/ 68", hora: "20:10", estado: "en-cocina" },
  { id: 3, mesa: "Mesa 1", cliente: "Roberto Silva",   platos: ["Bento Especial x3", "Miso Soup x3"], total: "S/ 95", hora: "19:30", estado: "entregado" },
  { id: 4, mesa: "Mesa 5", cliente: "Ana Torres",      platos: ["Pad Thai", "Limonada"],              total: "S/ 34", hora: "20:30", estado: "cancelado" },
  { id: 5, mesa: "Mesa 9", cliente: "Miguel Quispe",   platos: ["Ramen Tonkotsu x2", "Takoyaki"],     total: "S/ 78", hora: "21:00", estado: "en-espera" },
  { id: 6, mesa: "Mesa 4", cliente: "Sofía Paredes",   platos: ["Dim Sum x6", "Té Verde"],            total: "S/ 44", hora: "20:00", estado: "en-cocina" },
  { id: 7, mesa: "Mesa 2", cliente: "Diego Castillo",  platos: ["Sashimi Especial", "Edamame"],       total: "S/ 82", hora: "19:15", estado: "entregado" },
  { id: 8, mesa: "Mesa 6", cliente: "Valeria Ríos",    platos: ["Gyozas x6", "Ramen Shoyu"],          total: "S/ 49", hora: "21:15", estado: "en-espera" },
];

export const PedidosContext = createContext(null);

export function PedidosProvider({ children }) {
  const [pedidos, setPedidos]   = useState(PEDIDOS_INICIALES);
  const [nextId,  setNextId]    = useState(PEDIDOS_INICIALES.length + 1);

  const agregarPedido = (datos) => {
    const nuevo = {
      id:      nextId,
      mesa:    datos.mesa,
      cliente: datos.cliente,
      platos:  datos.platos,
      total:   datos.total,
      hora:    new Date().toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" }),
      estado:  "en-espera",
    };
    setPedidos(prev => [nuevo, ...prev]);
    setNextId(n => n + 1);
    return nuevo;
  };

  const cambiarEstado = (id, nuevoEstado) =>
    setPedidos(prev => prev.map(p => p.id === id ? { ...p, estado: nuevoEstado } : p));

  const eliminar = (id) =>
    setPedidos(prev => prev.filter(p => p.id !== id));

  return (
    <PedidosContext.Provider value={{ pedidos, agregarPedido, cambiarEstado, eliminar }}>
      {children}
    </PedidosContext.Provider>
  );
}

export function usePedidos() {
  return useContext(PedidosContext);
}
