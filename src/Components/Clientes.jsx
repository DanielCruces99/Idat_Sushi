// src/Components/Clientes.jsx
import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useReservas } from "./ReservasContext";

export const Clientes = () => {
  const navigate = useNavigate();
  const { reservas } = useReservas();
  const [busqueda, setBusqueda]       = useState("");
  const [clienteAbierto, setClienteAbierto] = useState(null);
  const [filtroEtiqueta, setFiltroEtiqueta] = useState("Todos");

  // ── Construir lista de clientes únicos desde reservas ──────────────────────
  const clientes = useMemo(() => {
    const mapa = {};
    reservas.forEach(r => {
      const key = r.telefono;
      if (!mapa[key]) {
        mapa[key] = {
          nombre:    r.nombre,
          telefono:  r.telefono,
          reservas:  [],
        };
      }
      mapa[key].reservas.push(r);
    });

    return Object.values(mapa).map(c => {
      const total      = c.reservas.length;
      const confirmadas = c.reservas.filter(r => r.estado === "confirmada").length;
      const canceladas  = c.reservas.filter(r => r.estado === "cancelada").length;
      const ocasiones   = c.reservas.map(r => r.nota).filter(Boolean);
      const ultimaFecha = c.reservas
        .map(r => r.fecha)
        .sort()
        .reverse()[0];

      let etiqueta = "Nuevo";
      if (total >= 5)      etiqueta = "VIP";
      else if (total >= 3) etiqueta = "Frecuente";
      else if (total >= 2) etiqueta = "Regular";

      return { ...c, total, confirmadas, canceladas, ocasiones, ultimaFecha, etiqueta };
    }).sort((a, b) => b.total - a.total);
  }, [reservas]);

  // ── Filtros ────────────────────────────────────────────────────────────────
  const clientesFiltrados = useMemo(() => {
    return clientes.filter(c => {
      const matchBusq = c.nombre.toLowerCase().includes(busqueda.toLowerCase())
        || c.telefono.includes(busqueda);
      const matchEtiq = filtroEtiqueta === "Todos" || c.etiqueta === filtroEtiqueta;
      return matchBusq && matchEtiq;
    });
  }, [clientes, busqueda, filtroEtiqueta]);

  // ── Stats ──────────────────────────────────────────────────────────────────
  const totalClientes   = clientes.length;
  const vips            = clientes.filter(c => c.etiqueta === "VIP").length;
  const frecuentes      = clientes.filter(c => c.etiqueta === "Frecuente").length;
  const nuevos          = clientes.filter(c => c.etiqueta === "Nuevo").length;

  const colorEtiqueta = {
    VIP:      { bg: "rgba(180,120,60,0.18)",  color: "#c9a46a"  },
    Frecuente:{ bg: "rgba(100,180,100,0.12)", color: "#7bc47b"  },
    Regular:  { bg: "rgba(100,140,220,0.12)", color: "#7bacd4"  },
    Nuevo:    { bg: "rgba(150,150,150,0.1)",  color: "#888"     },
  };

  const clienteDetalle = clienteAbierto
    ? clientes.find(c => c.telefono === clienteAbierto)
    : null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;700&family=Cinzel:wght@400;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        .panel-root {
          min-height: 100vh;
          background-color: #080808;
          background-image:
            radial-gradient(ellipse at 20% 50%, rgba(180,120,60,0.04) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(180,120,60,0.03) 0%, transparent 50%);
          font-family: 'Noto Serif JP', serif;
          color: #f0e8dc;
        }

        /* SIDEBAR */
        .sidebar {
          position: fixed; top: 0; left: 0;
          width: 220px; height: 100vh;
          background: #0a0a0a; border-right: 1px solid #b4783c22;
          display: flex; flex-direction: column; padding: 32px 0; z-index: 100;
        }
        .sidebar-logo { padding: 0 24px 32px; border-bottom: 1px solid #b4783c22; }
        .sidebar-logo .kanji { font-size: 28px; color: #b4783c; display: block; margin-bottom: 4px; }
        .sidebar-logo .brand { font-family: 'Cinzel', serif; font-size: 13px; color: #c9a46a; letter-spacing: 2px; text-transform: uppercase; }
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
        .main { margin-left: 220px; padding: 40px; min-height: 100vh; }

        .topbar {
          display: flex; justify-content: space-between; align-items: flex-end;
          margin-bottom: 32px; padding-bottom: 20px; border-bottom: 1px solid #b4783c22;
        }
        .topbar-title { font-family: 'Cinzel', serif; font-size: 22px; color: #f0e8dc; font-weight: 600; letter-spacing: 1px; }
        .topbar-sub   { font-size: 12px; color: #555; margin-top: 4px; letter-spacing: 0.5px; }
        .topbar-date  { font-size: 12px; color: #555; text-align: right; letter-spacing: 0.5px; }
        .topbar-date span { display: block; color: #b4783c; font-size: 14px; font-family: 'Cinzel', serif; }

        .back-btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 7px 14px; background: transparent;
          border: 1px solid #b4783c44; border-radius: 3px;
          color: #b4783c; font-size: 11px; letter-spacing: 1px;
          cursor: pointer; transition: all 0.2s; margin-bottom: 24px;
          font-family: 'Noto Serif JP', serif;
        }
        .back-btn:hover { background: rgba(180,120,60,0.08); border-color: #b4783c; }

        /* STATS */
        .stats-grid {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 16px; margin-bottom: 28px;
        }
        .stat-card {
          background: #0f0f0f; border: 1px solid #b4783c22;
          border-radius: 4px; padding: 20px; position: relative;
          overflow: hidden; transition: border-color 0.2s;
          animation: fadeUp 0.4s ease both;
        }
        .stat-card:nth-child(1){animation-delay:0.05s}
        .stat-card:nth-child(2){animation-delay:0.10s}
        .stat-card:nth-child(3){animation-delay:0.15s}
        .stat-card:nth-child(4){animation-delay:0.20s}
        .stat-card::before {
          content:''; position:absolute; top:0; left:0; right:0;
          height:2px; background:#b4783c; opacity:0.6;
        }
        .stat-card:hover { border-color: #b4783c55; }
        .stat-label { font-size:10px; color:#555; letter-spacing:2px; text-transform:uppercase; margin-bottom:8px; }
        .stat-value { font-family:'Cinzel',serif; font-size:26px; color:#f0e8dc; }
        .stat-icon  { position:absolute; right:14px; top:18px; font-size:22px; opacity:0.12; }

        /* TOOLBAR */
        .toolbar {
          display: flex; align-items: center; gap: 12px; margin-bottom: 20px; flex-wrap: wrap;
        }
        .search-input {
          flex: 1; min-width: 200px; padding: 9px 14px;
          background: #0f0f0f; border: 1px solid #2a2a2a; border-radius: 3px;
          color: #f0e8dc; font-family: 'Noto Serif JP', serif; font-size: 12px;
          outline: none; transition: border-color 0.2s; letter-spacing: 0.5px;
        }
        .search-input:focus { border-color: #b4783c; }
        .search-input::placeholder { color: #333; }
        .filter-btn {
          padding: 8px 16px; background: transparent;
          border: 1px solid #2a2a2a; border-radius: 3px;
          color: #555; font-size: 11px; cursor: pointer;
          transition: all 0.2s; letter-spacing: 1px;
          font-family: 'Noto Serif JP', serif;
        }
        .filter-btn:hover  { border-color: #b4783c44; color: #888; }
        .filter-btn.active { border-color: #b4783c; color: #b4783c; background: rgba(180,120,60,0.07); }

        /* TABLE */
        .panel-card {
          background: #0f0f0f; border: 1px solid #b4783c22;
          border-radius: 4px; padding: 24px;
          animation: fadeUp 0.4s ease 0.25s both;
        }
        .panel-card-title {
          font-family: 'Cinzel', serif; font-size: 12px; color: #b4783c;
          letter-spacing: 2px; text-transform: uppercase;
          margin-bottom: 20px; padding-bottom: 12px; border-bottom: 1px solid #b4783c22;
        }

        .cl-table { width: 100%; border-collapse: collapse; }
        .cl-table th {
          font-size: 10px; color: #555; letter-spacing: 1.5px;
          text-transform: uppercase; text-align: left; padding: 0 0 10px;
        }
        .cl-table td {
          font-size: 12px; color: #c9a46a;
          padding: 11px 0; border-top: 1px solid #b4783c11;
          vertical-align: middle;
        }
        .cl-table tr { transition: background 0.15s; }
        .cl-table tbody tr:hover { background: rgba(180,120,60,0.03); cursor: pointer; }

        .etiqueta-badge {
          display: inline-block; padding: 2px 8px; border-radius: 2px;
          font-size: 10px; letter-spacing: 1px;
        }

        .ver-btn {
          padding: 4px 12px; background: transparent;
          border: 1px solid #b4783c44; border-radius: 2px;
          color: #b4783c; font-size: 10px; cursor: pointer;
          transition: all 0.15s; letter-spacing: 1px;
          font-family: 'Noto Serif JP', serif;
        }
        .ver-btn:hover { background: rgba(180,120,60,0.1); border-color: #b4783c; }

        .empty-state {
          text-align: center; padding: 40px 0;
          font-size: 12px; color: #333; letter-spacing: 1px;
        }

        /* MODAL DETALLE */
        .modal-overlay {
          position: fixed; inset: 0; background: rgba(0,0,0,0.75);
          display: flex; align-items: center; justify-content: center;
          z-index: 200; padding: 20px;
          animation: fadeIn 0.2s ease;
        }
        .modal {
          background: #0f0f0f; border: 1px solid #b4783c44;
          border-radius: 4px; padding: 32px; width: 100%; max-width: 520px;
          position: relative; max-height: 80vh; overflow-y: auto;
          animation: fadeUp 0.25s ease;
        }
        .modal::before {
          content:''; display:block; height:2px; background:#b4783c;
          margin: -32px -32px 28px; opacity:0.7;
        }
        .modal-close {
          position: absolute; top: 16px; right: 16px;
          background: transparent; border: none; color: #555;
          font-size: 18px; cursor: pointer; transition: color 0.2s;
        }
        .modal-close:hover { color: #b4783c; }
        .modal-nombre { font-family: 'Cinzel', serif; font-size: 18px; color: #f0e8dc; margin-bottom: 4px; }
        .modal-tel    { font-size: 11px; color: #555; letter-spacing: 1px; margin-bottom: 20px; }

        .modal-stats {
          display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; margin-bottom: 24px;
        }
        .modal-stat {
          background: #1a1a1a; border: 1px solid #b4783c22; border-radius: 3px;
          padding: 12px; text-align: center;
        }
        .modal-stat-val { font-family:'Cinzel',serif; font-size:20px; color:#b4783c; }
        .modal-stat-lbl { font-size:9px; color:#555; letter-spacing:1.5px; text-transform:uppercase; margin-top:4px; }

        .modal-section-title {
          font-size:10px; color:#b4783c; letter-spacing:2px;
          text-transform:uppercase; margin-bottom:12px;
          padding-bottom:8px; border-bottom:1px solid #b4783c22;
        }
        .historial-row {
          display: flex; justify-content: space-between; align-items: center;
          padding: 8px 0; border-bottom: 1px solid #b4783c11; font-size: 11px;
        }
        .historial-row:last-child { border-bottom: none; }
        .historial-fecha { color: #666; }
        .historial-mesa  { color: #c9a46a; }
        .historial-nota  { color: #555; font-style: italic; }

        @keyframes fadeUp {
          from { opacity:0; transform:translateY(12px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity:0; } to { opacity:1; }
        }
      `}</style>

      <div className="panel-root">

        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <span className="kanji">管</span>
            <span className="brand">Mi Restaurante</span>
            <span className="sub">Panel de Administración</span>
          </div>
          <nav className="sidebar-nav">
            {[
              { icon:"▦", label:"Dashboard", path:"/panel"          },
              { icon:"◈", label:"Pedidos",   path:"/admin/pedidos"  },
              { icon:"⊞", label:"Carta",     path:"/admin/carta"    },
              { icon:"◎", label:"Reservas",  path:"/admin/reservas" },
              { icon:"⊙", label:"Clientes",  path:"/admin/clientes", active: true },
              { icon:"◇", label:"Reportes",  path:"/admin/reportes/"},
            ].map(({ icon, label, path, active }) => (
              <div key={label}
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
          <button className="back-btn" onClick={() => navigate("/panel")}>← Volver al Dashboard</button>

          <div className="topbar">
            <div>
              <div className="topbar-title">Clientes</div>
              <div className="topbar-sub">Historial y seguimiento de clientes</div>
            </div>
            <div className="topbar-date">
              Hoy
              <span>{new Date().toLocaleDateString("es-PE", { weekday:"long", day:"numeric", month:"long" }).toUpperCase()}</span>
            </div>
          </div>

          {/* STATS */}
          <div className="stats-grid">
            {[
              { label:"Total Clientes",  value: totalClientes, icon:"👥" },
              { label:"VIP",             value: vips,          icon:"⭐" },
              { label:"Frecuentes",      value: frecuentes,    icon:"🔁" },
              { label:"Nuevos",          value: nuevos,        icon:"✦"  },
            ].map(({ label, value, icon }) => (
              <div className="stat-card" key={label}>
                <span className="stat-icon">{icon}</span>
                <div className="stat-label">{label}</div>
                <div className="stat-value">{value}</div>
              </div>
            ))}
          </div>

          {/* TOOLBAR */}
          <div className="toolbar">
            <input
              className="search-input"
              placeholder="Buscar por nombre o teléfono..."
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
            />
            {["Todos","VIP","Frecuente","Regular","Nuevo"].map(et => (
              <button
                key={et}
                className={`filter-btn${filtroEtiqueta === et ? " active" : ""}`}
                onClick={() => setFiltroEtiqueta(et)}
              >
                {et}
              </button>
            ))}
          </div>

          {/* TABLE */}
          <div className="panel-card">
            <div className="panel-card-title">Lista de Clientes ({clientesFiltrados.length})</div>

            {clientesFiltrados.length === 0 ? (
              <div className="empty-state">No se encontraron clientes</div>
            ) : (
              <table className="cl-table">
                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Teléfono</th>
                    <th>Reservas</th>
                    <th>Confirmadas</th>
                    <th>Última visita</th>
                    <th>Etiqueta</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {clientesFiltrados.map(c => {
                    const col = colorEtiqueta[c.etiqueta];
                    return (
                      <tr key={c.telefono} onClick={() => setClienteAbierto(c.telefono)}>
                        <td style={{ color:"#f0e8dc", fontWeight: c.etiqueta === "VIP" ? 700 : 400 }}>
                          {c.nombre}
                          {c.etiqueta === "VIP" && <span style={{marginLeft:6, fontSize:10, color:"#c9a46a"}}>★</span>}
                        </td>
                        <td>{c.telefono}</td>
                        <td style={{ fontFamily:"'Cinzel',serif", color:"#b4783c" }}>{c.total}</td>
                        <td>{c.confirmadas}</td>
                        <td style={{ color:"#666" }}>{c.ultimaFecha}</td>
                        <td>
                          <span className="etiqueta-badge" style={{ background: col.bg, color: col.color }}>
                            {c.etiqueta.toUpperCase()}
                          </span>
                        </td>
                        <td>
                          <button className="ver-btn" onClick={e => { e.stopPropagation(); setClienteAbierto(c.telefono); }}>
                            Ver
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </main>
      </div>

      {/* MODAL DETALLE CLIENTE */}
      {clienteDetalle && (
        <div className="modal-overlay" onClick={() => setClienteAbierto(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setClienteAbierto(null)}>✕</button>

            <div className="modal-nombre">{clienteDetalle.nombre}</div>
            <div className="modal-tel">📞 {clienteDetalle.telefono}</div>

            <div className="modal-stats">
              <div className="modal-stat">
                <div className="modal-stat-val">{clienteDetalle.total}</div>
                <div className="modal-stat-lbl">Reservas</div>
              </div>
              <div className="modal-stat">
                <div className="modal-stat-val">{clienteDetalle.confirmadas}</div>
                <div className="modal-stat-lbl">Confirmadas</div>
              </div>
              <div className="modal-stat">
                <div className="modal-stat-val">{clienteDetalle.canceladas}</div>
                <div className="modal-stat-lbl">Canceladas</div>
              </div>
            </div>

            <div className="modal-section-title">Historial de Reservas</div>
            {clienteDetalle.reservas
              .sort((a,b) => b.fecha.localeCompare(a.fecha))
              .map((r, i) => {
                const col = colorEtiqueta[
                  r.estado === "confirmada" ? "Frecuente"
                  : r.estado === "cancelada" ? "Nuevo"
                  : "Regular"
                ];
                return (
                  <div className="historial-row" key={i}>
                    <span className="historial-fecha">{r.fecha} · {r.hora}</span>
                    <span className="historial-mesa">{r.mesa}</span>
                    <span className="historial-nota">{r.nota || "—"}</span>
                    <span className="etiqueta-badge" style={{ background: col.bg, color: col.color, fontSize:9 }}>
                      {r.estado.toUpperCase()}
                    </span>
                  </div>
                );
              })
            }
          </div>
        </div>
      )}
    </>
  );
};

export default Clientes;
