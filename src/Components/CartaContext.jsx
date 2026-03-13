// src/Components/CartaContext.jsx
import { createContext, useContext, useState } from "react";

const CARTA_INICIAL = [
  // ── ENTRADAS ──
  {
    id: 1, categoria: "Entradas", emoji: "🥟", nombre: "Gyozas al Vapor",
    descripcion: "Dumplings rellenos de cerdo y verduras con salsa ponzu",
    precio: "S/ 22", tiempo: "10 min",
    insumos: [
      { nombre: "Masa de gyoza",   disponible: true  },
      { nombre: "Cerdo molido",    disponible: true  },
      { nombre: "Col napa",        disponible: true  },
      { nombre: "Salsa ponzu",     disponible: true  },
    ],
    estado: "disponible",
  },
  {
    id: 2, categoria: "Entradas", emoji: "🍢", nombre: "Takoyaki",
    descripcion: "Bolitas de pulpo crujientes con mayonesa japonesa y katsuobushi",
    precio: "S/ 24", tiempo: "12 min",
    insumos: [
      { nombre: "Pulpo",           disponible: true  },
      { nombre: "Harina takoyaki", disponible: true  },
      { nombre: "Katsuobushi",     disponible: false },
      { nombre: "Mayo japonesa",   disponible: true  },
    ],
    estado: "insumo-faltante",
  },
  {
    id: 3, categoria: "Entradas", emoji: "🥗", nombre: "Edamame Salteado",
    descripcion: "Vainas de soja salteadas con sal marina y limón",
    precio: "S/ 14", tiempo: "5 min",
    insumos: [
      { nombre: "Edamame",         disponible: true  },
      { nombre: "Sal marina",      disponible: true  },
      { nombre: "Limón",           disponible: true  },
    ],
    estado: "disponible",
  },
  {
    id: 4, categoria: "Entradas", emoji: "🍤", nombre: "Ebi Tempura",
    descripcion: "Langostinos en tempura ligera con salsa tentsuyu",
    precio: "S/ 32", tiempo: "15 min",
    insumos: [
      { nombre: "Langostinos",     disponible: false },
      { nombre: "Harina tempura",  disponible: false },
      { nombre: "Salsa tentsuyu",  disponible: true  },
    ],
    estado: "no-disponible",
  },

  // ── SOPAS / RAMEN ──
  {
    id: 5, categoria: "Sopas/Ramen", emoji: "🍜", nombre: "Ramen Tonkotsu",
    descripcion: "Caldo cremoso de hueso de cerdo, chashu, huevo y nori",
    precio: "S/ 38", tiempo: "20 min",
    insumos: [
      { nombre: "Caldo tonkotsu",  disponible: true  },
      { nombre: "Fideos ramen",    disponible: true  },
      { nombre: "Chashu de cerdo", disponible: true  },
      { nombre: "Huevo marinado",  disponible: true  },
      { nombre: "Nori",            disponible: true  },
    ],
    estado: "disponible",
  },
  {
    id: 6, categoria: "Sopas/Ramen", emoji: "🍵", nombre: "Ramen Shoyu",
    descripcion: "Caldo claro de soya con pollo, bambú y cebollín",
    precio: "S/ 34", tiempo: "18 min",
    insumos: [
      { nombre: "Caldo shoyu",     disponible: true  },
      { nombre: "Fideos ramen",    disponible: true  },
      { nombre: "Pollo chashu",    disponible: false },
      { nombre: "Brotes de bambú", disponible: true  },
    ],
    estado: "insumo-faltante",
  },
  {
    id: 7, categoria: "Sopas/Ramen", emoji: "🥣", nombre: "Miso Ramen",
    descripcion: "Base de miso blanco con maíz, mantequilla y carne molida",
    precio: "S/ 36", tiempo: "18 min",
    insumos: [
      { nombre: "Pasta miso",      disponible: true  },
      { nombre: "Fideos ramen",    disponible: true  },
      { nombre: "Maíz dulce",      disponible: true  },
      { nombre: "Mantequilla",     disponible: true  },
    ],
    estado: "disponible",
  },
  {
    id: 8, categoria: "Sopas/Ramen", emoji: "🍲", nombre: "Sopa Miso",
    descripcion: "Sopa tradicional con tofu sedoso, alga wakame y cebollín",
    precio: "S/ 18", tiempo: "8 min",
    insumos: [
      { nombre: "Pasta miso",      disponible: true  },
      { nombre: "Tofu sedoso",     disponible: true  },
      { nombre: "Alga wakame",     disponible: false },
    ],
    estado: "insumo-faltante",
  },

  // ── SUSHI ──
  {
    id: 9, categoria: "Sushi", emoji: "🍣", nombre: "Sushi Mixto x12",
    descripcion: "Selección de nigiri y maki: salmón, atún, pepino y aguacate",
    precio: "S/ 58", tiempo: "25 min",
    insumos: [
      { nombre: "Arroz sushi",     disponible: true  },
      { nombre: "Salmón fresco",   disponible: true  },
      { nombre: "Atún fresco",     disponible: true  },
      { nombre: "Aguacate",        disponible: true  },
      { nombre: "Nori",            disponible: true  },
    ],
    estado: "disponible",
  },
  {
    id: 10, categoria: "Sushi", emoji: "🌯", nombre: "Sashimi Especial",
    descripcion: "Láminas frescas de salmón, atún y hamachi con jengibre",
    precio: "S/ 65", tiempo: "15 min",
    insumos: [
      { nombre: "Salmón fresco",   disponible: true  },
      { nombre: "Atún fresco",     disponible: true  },
      { nombre: "Hamachi",         disponible: false },
      { nombre: "Jengibre encurtido", disponible: true },
    ],
    estado: "insumo-faltante",
  },
  {
    id: 11, categoria: "Sushi", emoji: "🍱", nombre: "Dragon Roll",
    descripcion: "Roll de langostino tempura cubierto de aguacate y salsa unagi",
    precio: "S/ 48", tiempo: "20 min",
    insumos: [
      { nombre: "Langostinos",     disponible: false },
      { nombre: "Aguacate",        disponible: true  },
      { nombre: "Salsa unagi",     disponible: true  },
      { nombre: "Arroz sushi",     disponible: true  },
    ],
    estado: "no-disponible",
  },
  {
    id: 12, categoria: "Sushi", emoji: "🥢", nombre: "California Roll x8",
    descripcion: "Roll clásico de cangrejo, pepino y aguacate con semillas de sésamo",
    precio: "S/ 32", tiempo: "15 min",
    insumos: [
      { nombre: "Cangrejo imitación", disponible: true },
      { nombre: "Pepino",          disponible: true  },
      { nombre: "Aguacate",        disponible: true  },
      { nombre: "Arroz sushi",     disponible: true  },
    ],
    estado: "disponible",
  },
];

export const CartaContext = createContext(null); //la caja de contexto

export function CartaProvider({ children }) { //Este componente usamos en App.js
  const [platos, setPlatos] = useState(CARTA_INICIAL);

  const cambiarEstado = (id, nuevoEstado) =>
    setPlatos(prev => prev.map(p => p.id === id ? { ...p, estado: nuevoEstado } : p));

  const toggleInsumo = (platoId, insumoNombre) => {
    setPlatos(prev => prev.map(p => {
      if (p.id !== platoId) return p;
      const nuevosInsumos = p.insumos.map(ins =>
        ins.nombre === insumoNombre ? { ...ins, disponible: !ins.disponible } : ins
      );
      // Recalcular estado automáticamente
      const faltantes = nuevosInsumos.filter(i => !i.disponible).length;
      const total     = nuevosInsumos.length;
      const nuevoEstado =
        faltantes === 0           ? "disponible"      :
        faltantes === total       ? "no-disponible"   : "insumo-faltante";
      return { ...p, insumos: nuevosInsumos, estado: nuevoEstado };
    }));
  };

  return (
    <CartaContext.Provider value={{ platos, cambiarEstado, toggleInsumo }}>
      {children}
    </CartaContext.Provider>
  );
}

export function useCarta() {
  return useContext(CartaContext);
}
