
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePedidos } from "./PedidosContext";

const COLUMNAS = [
  { id: "en-espera", label: "En Espera",  kanji: "待",  color: "#b4783c", bg: "rgba(180,120,60,0.08)"   },
  { id: "en-cocina", label: "En Cocina",  kanji: "調",  color: "#7bacd4", bg: "rgba(100,140,220,0.08)"  },
  { id: "entregado", label: "Entregado",  kanji: "済",  color: "#7bc47b", bg: "rgba(100,180,100,0.08)"  },
  { id: "cancelado", label: "Cancelado",  kanji: "消",  color: "#c46a6a", bg: "rgba(180,80,80,0.08)"    },
];

const SIGUIENTE = {
  "en-espera": "en-cocina",
  "en-cocina": "entregado",
};

export const Pedidos = () => {
  const navigate = useNavigate();
  const { pedidos, cambiarEstado, eliminar } = usePedidos();
  const [filtro, setFiltro] = useState("todos");

  const pedidosFiltrados = filtro === "todos"
    ? pedidos
    : pedidos.filter(p => p.estado === filtro);

  const porColumna = (id) => pedidosFiltrados.filter(p => p.estado === id);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;700&family=Cinzel:wght@400;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .ped-root {
          min-height: 100vh;
          background-color: #080808;
          background-image:
            radial-gradient(ellipse at 20% 50%, rgba(180,120,60,0.04) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(180,120,60,0.03) 0%, transparent 50%);
          font-family: 'Noto Serif JP', serif;
          color: #f0e8dc;
          display: flex;
        }

        /* SIDEBAR */
        .sidebar {
          position: fixed;
          top: 0; left: 0;
          width: 220px; height: 100vh;
          background: #0a0a0a;
          border-right: 1px solid #b4783c22;
          display: flex; flex-direction: column;
          padding: 32px 0; z-index: 100;
        }
        .sidebar-logo { padding: 0 24px 32px; border-bottom: 1px solid #b4783c22; }
        .sidebar-logo .kanji { font-size: 28px; color: #b4783c; display: block; margin-bottom: 4px; }
        .sidebar-logo .brand { font-family: 'Cinzel', serif; font-size: 13px; color: #c9a46a; letter-spacing: 2px; }
        .sidebar-logo .sub   { font-size: 10px; color: #555; letter-spacing: 1px; margin-top: 2px; }
        .sidebar-nav { flex: 1; padding: 24px 0; display: flex; flex-direction: column; gap: 2px; }
        .nav-item {
          display: flex; align-items: center; gap: 12px;
          padding: 10px 24px; font-size: 13px; color: #666;
          cursor: pointer; transition: all 0.2s;
          border-left: 2px solid transparent; letter-spacing: 0.5px;
        }
        .nav-item:hover  { color: #c9a46a; background: rgba(180,120,60,0.05); }
        .nav-item.active { color: #b4783c; border-left-color: #b4783c; background: rgba(180,120,60,0.07); }
        .nav-icon { font-size: 15px; width: 18px; text-align: center; }
        .sidebar-footer { padding: 20px 24px; border-top: 1px solid #b4783c22; }
        .logout-btn {
          width: 100%; padding: 9px; background: transparent;
          border: 1px solid #b4783c44; color: #b4783c;
          font-family: 'Noto Serif JP', serif; font-size: 12px;
          cursor: pointer; letter-spacing: 1px; transition: all 0.2s; border-radius: 3px;
        }
        .logout-btn:hover { background: rgba(180,120,60,0.1); border-color: #b4783c; }

        /* MAIN */
        .main { margin-left: 220px; padding: 40px; flex: 1; min-height: 100vh; }

        /* TOPBAR */
        .topbar {
          display: flex; justify-content: space-between; align-items: flex-end;
          margin-bottom: 32px; padding-bottom: 20px; border-bottom: 1px solid #b4783c22;
        }
        
        .topbar-title { font-family: 'Cinzel', serif; font-size: 22px; color: #f0e8dc; font-weight: 600; letter-spacing: 1px; }
        .btn-back {
  display: flex; align-items: center; gap: 8px;
  background: transparent; border: 1px solid #b4783c44;
  color: #b4783c; font-family: 'Noto Serif JP', serif;
  font-size: 11px; letter-spacing: 1px; padding: 7px 14px;
  cursor: pointer; border-radius: 3px; transition: all 0.2s;
  margin-bottom: 24px;
}
.btn-back:hover { background: rgba(180,120,60,0.1); border-color: #b4783c; }
        .topbar-sub   { font-size: 12px; color: #555; margin-top: 4px; letter-spacing: 0.5px; }

        /* FILTROS */
        .filtros {
          display: flex; gap: 8px; margin-bottom: 28px; flex-wrap: wrap;
        }
        .filtro-btn {
          padding: 6px 16px; background: transparent;
          border: 1px solid #b4783c33; color: #666;
          font-family: 'Noto Serif JP', serif; font-size: 11px;
          cursor: pointer; letter-spacing: 1px; transition: all 0.2s; border-radius: 2px;
        }
        .filtro-btn:hover  { border-color: #b4783c; color: #c9a46a; }
        .filtro-btn.active { background: rgba(180,120,60,0.12); border-color: #b4783c; color: #b4783c; }

        /* STATS RÁPIDAS */
        .quick-stats {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 12px; margin-bottom: 28px;
        }
        .qs-card {
          background: #0f0f0f; border: 1px solid #b4783c22;
          border-radius: 4px; padding: 16px 18px;
          display: flex; align-items: center; gap: 14px;
          animation: fadeUp 0.3s ease both;
        }
        .qs-kanji { font-size: 26px; opacity: 0.7; }
        .qs-info  {}
        .qs-label { font-size: 10px; color: #555; letter-spacing: 1.5px; text-transform: uppercase; }
        .qs-value { font-family: 'Cinzel', serif; font-size: 22px; margin-top: 2px; }

        /* KANBAN */
        .kanban {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          align-items: start;
        }

        .columna {
          background: #0c0c0c;
          border: 1px solid #b4783c1a;
          border-radius: 4px;
          overflow: hidden;
          animation: fadeUp 0.4s ease both;
        }
        .columna:nth-child(1) { animation-delay: 0.05s; }
        .columna:nth-child(2) { animation-delay: 0.10s; }
        .columna:nth-child(3) { animation-delay: 0.15s; }
        .columna:nth-child(4) { animation-delay: 0.20s; }

        .col-header {
          padding: 14px 16px;
          display: flex; align-items: center; justify-content: space-between;
          border-bottom: 1px solid #b4783c1a;
        }
        .col-header-left { display: flex; align-items: center; gap: 10px; }
        .col-kanji  { font-size: 20px; opacity: 0.8; }
        .col-label  { font-family: 'Cinzel', serif; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; }
        .col-badge  {
          min-width: 22px; height: 22px; border-radius: 2px;
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-family: 'Cinzel', serif;
        }

        .col-body { padding: 12px; display: flex; flex-direction: column; gap: 10px; min-height: 120px; }

        /* CARD PEDIDO */
        .pedido-card {
          background: #111; border: 1px solid #b4783c1a;
          border-radius: 3px; padding: 14px;
          transition: border-color 0.2s, transform 0.15s;
          animation: fadeUp 0.3s ease both;
        }
        .pedido-card:hover { border-color: #b4783c44; transform: translateY(-1px); }

        .card-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }
        .card-mesa { font-family: 'Cinzel', serif; font-size: 13px; color: #c9a46a; }
        .card-hora { font-size: 10px; color: #444; letter-spacing: 1px; }
        .card-cliente { font-size: 11px; color: #555; margin-bottom: 8px; letter-spacing: 0.5px; }

        .card-platos { margin-bottom: 10px; }
        .card-plato {
          font-size: 11px; color: #888; padding: 2px 0;
          border-bottom: 1px solid #b4783c0a;
        }
        .card-plato:last-child { border-bottom: none; }

        .card-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; }
        .card-total  { font-family: 'Cinzel', serif; font-size: 14px; color: #b4783c; }

        .card-actions { display: flex; gap: 6px; }
        .action-btn {
          padding: 4px 10px; font-size: 10px; letter-spacing: 1px;
          border-radius: 2px; cursor: pointer; transition: all 0.2s;
          font-family: 'Noto Serif JP', serif;
        }
        .btn-avanzar {
          background: transparent; border: 1px solid currentColor;
        }
        .btn-eliminar {
          background: transparent; border: 1px solid #c46a6a44;
          color: #c46a6a;
        }
        .btn-eliminar:hover { background: rgba(180,80,80,0.1); border-color: #c46a6a; }

        /* Vacío */
        .col-empty { text-align: center; padding: 24px 0; color: #333; font-size: 11px; letter-spacing: 1px; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="ped-root">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <span className="kanji">管</span>
            <span className="brand">Mi Restaurante</span>
            <span className="sub">Panel de Administración</span>
          </div>
          <nav className="sidebar-nav">
            {[
              { icon: "▦", label: "Dashboard", active: false, path: "/panel" },
              { icon: "◈", label: "Pedidos",   active: true,  path: "admin/pedidos"},
              { icon: "⊞", label: "Carta",     active: false, path: "/admin/carta"    },
              { icon: "◎", label: "Reservas",  active: false, path: "/admin/reservas"  },
              { icon: "⊙", label: "Clientes",  active: false, path: "/admin/clientes"  },
              { icon: "◇", label: "Reportes",  active: false, path: "/admin/reportes"},
            ].map(({ icon, label, active, path }) => (
              <div
                key={label}
                className={`nav-item${active ? " active" : ""}`}
                onClick={() => path && navigate(path)}
              >
                <span className="nav-icon">{icon}</span>
                {label}
              </div>
            ))}
          </nav>
          <div className="sidebar-footer">
            <button className="logout-btn" onClick={() => navigate("/")}>Cerrar Sesión</button>
          </div>
        </aside>

        {/* MAIN */}
        <main className="main">
            <button className="btn-back" onClick={() => navigate("/panel")}>
             ← Volver al Dashboard
            </button>
          {/* TOPBAR */}
          <div className="topbar">
            <div>
              <div className="topbar-title">Pedidos</div>
              <div className="topbar-sub">Seguimiento en tiempo real del estado de los pedidos</div>
            </div>
          </div>

          {/* STATS RÁPIDAS */}
          <div className="quick-stats">
            {COLUMNAS.map(col => (
              <div className="qs-card" key={col.id} style={{ borderTopColor: col.color, borderTopWidth: 2 }}>
                <span className="qs-kanji" style={{ color: col.color }}>{col.kanji}</span>
                <div className="qs-info">
                  <div className="qs-label">{col.label}</div>
                  <div className="qs-value" style={{ color: col.color }}>
                    {pedidos.filter(p => p.estado === col.id).length}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* FILTROS */}
          <div className="filtros">
            {[{ id: "todos", label: "Todos" }, ...COLUMNAS.map(c => ({ id: c.id, label: c.label }))].map(f => (
              <button
                key={f.id}
                className={`filtro-btn${filtro === f.id ? " active" : ""}`}
                onClick={() => setFiltro(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* KANBAN */}
          <div className="kanban">
            {COLUMNAS.map(col => (
              <div className="columna" key={col.id}>
                <div className="col-header" style={{ borderBottomColor: col.color + "22" }}>
                  <div className="col-header-left">
                    <span className="col-kanji" style={{ color: col.color }}>{col.kanji}</span>
                    <span className="col-label"  style={{ color: col.color }}>{col.label}</span>
                  </div>
                  <span
                    className="col-badge"
                    style={{ background: col.bg, color: col.color }}
                  >
                    {porColumna(col.id).length}
                  </span>
                </div>

                <div className="col-body">
                  {porColumna(col.id).length === 0 && (
                    <div className="col-empty">— sin pedidos —</div>
                  )}
                  {porColumna(col.id).map(pedido => (
                    <div className="pedido-card" key={pedido.id}>
                      <div className="card-top">
                        <span className="card-mesa">{pedido.mesa}</span>
                        <span className="card-hora">{pedido.hora}</span>
                      </div>
                      <div className="card-cliente">{pedido.cliente}</div>
                      <div className="card-platos">
                        {pedido.platos.map((p, i) => (
                          <div className="card-plato" key={i}>· {p}</div>
                        ))}
                      </div>
                      <div className="card-footer">
                        <span className="card-total">{pedido.total}</span>
                        <div className="card-actions">
                          {SIGUIENTE[pedido.estado] && (
                            <button
                              className="action-btn btn-avanzar"
                              style={{ color: col.color, borderColor: col.color + "66" }}
                              onClick={() => cambiarEstado(pedido.id, SIGUIENTE[pedido.estado])}
                            >
                              Avanzar
                            </button>
                          )}
                          {pedido.estado === "en-espera" && (
                            <button
                              className="action-btn btn-eliminar"
                              onClick={() => cambiarEstado(pedido.id, "cancelado")}
                            >
                              Cancelar
                            </button>
                          )}
                          {(pedido.estado === "entregado" || pedido.estado === "cancelado") && (
                            <button
                              className="action-btn btn-eliminar"
                              onClick={() => eliminar(pedido.id)}
                            >
                              Eliminar
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </>
  );
};
