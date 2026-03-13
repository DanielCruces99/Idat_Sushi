// src/Components/Carta.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCarta } from "./CartaContext";

const CATEGORIAS = ["Todas", "Entradas", "Sopas/Ramen", "Sushi"];

const ESTADO_CFG = {
  "disponible":     { label: "Disponible",      color: "#7bc47b", bg: "rgba(100,180,100,0.1)",  dot: "#7bc47b", kanji: "有" },
  "insumo-faltante":{ label: "Insumo faltante", color: "#b4783c", bg: "rgba(180,120,60,0.12)",  dot: "#b4783c", kanji: "欠" },
  "no-disponible":  { label: "No disponible",   color: "#c46a6a", bg: "rgba(180,80,80,0.1)",    dot: "#c46a6a", kanji: "無" },
};

export const Carta = () => {
  const navigate = useNavigate();
  const { platos, toggleInsumo } = useCarta();

  const [categoria,    setCategoria]    = useState("Todas");
  const [expandido,    setExpandido]    = useState(null);
  const [filtroEstado, setFiltroEstado] = useState("todos");

  const filtrados = platos
    .filter(p => categoria === "Todas" || p.categoria === categoria)
    .filter(p => filtroEstado === "todos" || p.estado === filtroEstado);

  const totales = {
    disponible:      platos.filter(p => p.estado === "disponible").length,
    "insumo-faltante": platos.filter(p => p.estado === "insumo-faltante").length,
    "no-disponible": platos.filter(p => p.estado === "no-disponible").length,
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;700&family=Cinzel:wght@400;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .carta-root {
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
        .sidebar { position: fixed; top: 0; left: 0; width: 220px; height: 100vh; background: #0a0a0a; border-right: 1px solid #b4783c22; display: flex; flex-direction: column; padding: 32px 0; z-index: 100; }
        .sidebar-logo { padding: 0 24px 32px; border-bottom: 1px solid #b4783c22; }
        .sidebar-logo .kanji { font-size: 28px; color: #b4783c; display: block; margin-bottom: 4px; }
        .sidebar-logo .brand { font-family: 'Cinzel', serif; font-size: 13px; color: #c9a46a; letter-spacing: 2px; }
        .sidebar-logo .sub   { font-size: 10px; color: #555; letter-spacing: 1px; margin-top: 2px; }
        .sidebar-nav { flex: 1; padding: 24px 0; display: flex; flex-direction: column; gap: 2px; }
        .nav-item { display: flex; align-items: center; gap: 12px; padding: 10px 24px; font-size: 13px; color: #666; cursor: pointer; transition: all 0.2s; border-left: 2px solid transparent; letter-spacing: 0.5px; }
        .nav-item:hover  { color: #c9a46a; background: rgba(180,120,60,0.05); }
        .nav-item.active { color: #b4783c; border-left-color: #b4783c; background: rgba(180,120,60,0.07); }
        .nav-icon { font-size: 15px; width: 18px; text-align: center; }
        .sidebar-footer { padding: 20px 24px; border-top: 1px solid #b4783c22; }
        .logout-btn { width: 100%; padding: 9px; background: transparent; border: 1px solid #b4783c44; color: #b4783c; font-family: 'Noto Serif JP', serif; font-size: 12px; cursor: pointer; letter-spacing: 1px; transition: all 0.2s; border-radius: 3px; }
        .logout-btn:hover { background: rgba(180,120,60,0.1); border-color: #b4783c; }

        /* MAIN */
        .main { margin-left: 220px; padding: 40px; flex: 1; min-height: 100vh; }

        /* BTN BACK */
        .btn-back { display: flex; align-items: center; gap: 8px; background: transparent; border: 1px solid #b4783c44; color: #b4783c; font-family: 'Noto Serif JP', serif; font-size: 11px; letter-spacing: 1px; padding: 7px 14px; cursor: pointer; border-radius: 3px; transition: all 0.2s; margin-bottom: 24px; }
        .btn-back:hover { background: rgba(180,120,60,0.1); border-color: #b4783c; }

        /* TOPBAR */
        .topbar { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 28px; padding-bottom: 20px; border-bottom: 1px solid #b4783c22; }
        .topbar-title { font-family: 'Cinzel', serif; font-size: 22px; color: #f0e8dc; font-weight: 600; letter-spacing: 1px; }
        .topbar-sub   { font-size: 12px; color: #555; margin-top: 4px; letter-spacing: 0.5px; }

        /* STATS */
        .carta-stats { display: flex; gap: 12px; margin-bottom: 24px; flex-wrap: wrap; }
        .cstat { background: #0f0f0f; border: 1px solid #b4783c22; border-radius: 4px; padding: 14px 20px; display: flex; align-items: center; gap: 12px; cursor: pointer; transition: all 0.2s; animation: fadeUp 0.3s ease both; }
        .cstat:hover  { border-color: #b4783c44; }
        .cstat.active { border-color: var(--cstat-color); background: rgba(180,120,60,0.06); }
        .cstat-kanji  { font-size: 22px; opacity: 0.7; }
        .cstat-label  { font-size: 10px; color: #555; letter-spacing: 1.5px; text-transform: uppercase; }
        .cstat-value  { font-family: 'Cinzel', serif; font-size: 20px; margin-top: 2px; }

        /* FILTROS CATEGORÍA */
        .cat-tabs { display: flex; gap: 8px; margin-bottom: 24px; flex-wrap: wrap; }
        .cat-tab  { padding: 7px 18px; background: transparent; border: 1px solid #b4783c22; color: #555; font-family: 'Noto Serif JP', serif; font-size: 11px; cursor: pointer; letter-spacing: 1px; border-radius: 2px; transition: all 0.2s; }
        .cat-tab:hover  { color: #c9a46a; border-color: #b4783c44; }
        .cat-tab.active { background: rgba(180,120,60,0.12); border-color: #b4783c; color: #b4783c; }

        /* GRID TARJETAS */
        .carta-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }

        /* TARJETA */
        .plato-card { background: #0f0f0f; border: 1px solid #b4783c1a; border-radius: 6px; overflow: hidden; transition: border-color 0.2s, transform 0.15s; animation: fadeUp 0.35s ease both; cursor: pointer; }
        .plato-card:hover { border-color: #b4783c44; transform: translateY(-2px); }
        .plato-card.expandida { border-color: #b4783c66; }

        .card-top-bar { height: 3px; width: 100%; }

        .card-body { padding: 18px; }

        .card-header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 12px; }
        .card-emoji  { font-size: 36px; line-height: 1; }
        .card-estado-badge { display: flex; align-items: center; gap: 5px; padding: 3px 10px; border-radius: 2px; font-size: 9px; letter-spacing: 1px; text-transform: uppercase; }
        .estado-dot  { width: 5px; height: 5px; border-radius: 50%; flex-shrink: 0; }

        .card-nombre      { font-family: 'Cinzel', serif; font-size: 14px; color: #f0e8dc; margin-bottom: 6px; line-height: 1.3; }
        .card-descripcion { font-size: 11px; color: #555; line-height: 1.6; margin-bottom: 12px; letter-spacing: 0.3px; }

        .card-meta { display: flex; justify-content: space-between; align-items: center; padding-top: 10px; border-top: 1px solid #b4783c11; }
        .card-precio { font-family: 'Cinzel', serif; font-size: 16px; color: #b4783c; }
        .card-tiempo { font-size: 10px; color: #444; letter-spacing: 1px; }

        /* INSUMOS (expandido) */
        .card-insumos { padding: 0 18px 16px; border-top: 1px solid #b4783c11; margin-top: 0; }
        .insumos-title { font-size: 10px; color: #444; letter-spacing: 2px; text-transform: uppercase; padding: 12px 0 10px; }
        .insumo-row { display: flex; align-items: center; justify-content: space-between; padding: 7px 0; border-bottom: 1px solid #b4783c08; }
        .insumo-row:last-child { border-bottom: none; }
        .insumo-nombre { font-size: 12px; color: #888; letter-spacing: 0.3px; }
        .insumo-toggle { display: flex; align-items: center; gap: 8px; cursor: pointer; }
        .toggle-track { width: 32px; height: 16px; border-radius: 8px; transition: background 0.2s; position: relative; }
        .toggle-thumb { width: 12px; height: 12px; border-radius: 50%; background: #fff; position: absolute; top: 2px; transition: left 0.2s; }
        .toggle-label { font-size: 10px; letter-spacing: 0.5px; min-width: 60px; text-align: right; }

        .ver-insumos-btn { width: 100%; margin-top: 10px; padding: 7px; background: transparent; border: 1px solid #b4783c22; color: #555; font-family: 'Noto Serif JP', serif; font-size: 10px; cursor: pointer; letter-spacing: 1px; border-radius: 2px; transition: all 0.2s; }
        .ver-insumos-btn:hover { border-color: #b4783c44; color: #b4783c; }

        /* vacío */
        .carta-empty { text-align: center; padding: 60px 0; color: #2a2a2a; }
        .carta-empty-icon { font-size: 40px; margin-bottom: 12px; opacity: 0.3; }
        .carta-empty-txt  { font-size: 11px; letter-spacing: 2px; text-transform: uppercase; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="carta-root">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <span className="kanji">管</span>
            <span className="brand">Mi Restaurante</span>
            <span className="sub">Panel de Administración</span>
          </div>
          <nav className="sidebar-nav">
            {[
              { icon: "▦", label: "Dashboard", active: false, path: "/panel"           },
              { icon: "◈", label: "Pedidos",   active: false, path: "/admin/pedidos"   },
              { icon: "⊞", label: "Carta",     active: true,  path: "/admin/carta"     },
              { icon: "◎", label: "Reservas",  active: false, path: "/admin/reservas"  },
              { icon: "⊙", label: "Clientes",  active: false, path: "/admin/clientes"  },
              { icon: "◇", label: "Reportes",  active: false, path: "/admin/reportes"  },
            ].map(({ icon, label, active, path }) => (
              <div key={label} className={`nav-item${active ? " active" : ""}`} onClick={() => path && navigate(path)}>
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
          <button className="btn-back" onClick={() => navigate("/panel")}>← Volver al Dashboard</button>

          {/* TOPBAR */}
          <div className="topbar">
            <div>
              <div className="topbar-title">Carta del Restaurante</div>
              <div className="topbar-sub">Gestión de disponibilidad e insumos por plato</div>
            </div>
          </div>

          {/* STATS */}
          <div className="carta-stats">
            {[
              { key: "todos",           label: "Total platos",     value: platos.length,                      color: "#b4783c", kanji: "全" },
              { key: "disponible",      label: "Disponibles",      value: totales["disponible"],              color: "#7bc47b", kanji: "有" },
              { key: "insumo-faltante", label: "Insumo faltante",  value: totales["insumo-faltante"],         color: "#b4783c", kanji: "欠" },
              { key: "no-disponible",   label: "No disponibles",   value: totales["no-disponible"],           color: "#c46a6a", kanji: "無" },
            ].map((s, i) => (
              <div
                key={s.key}
                className={`cstat${filtroEstado === s.key ? " active" : ""}`}
                style={{ "--cstat-color": s.color, animationDelay: `${i * 0.05}s`, borderTopColor: s.color, borderTopWidth: 2 }}
                onClick={() => setFiltroEstado(s.key)}
              >
                <span className="cstat-kanji" style={{ color: s.color }}>{s.kanji}</span>
                <div>
                  <div className="cstat-label">{s.label}</div>
                  <div className="cstat-value" style={{ color: s.color }}>{s.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* TABS CATEGORÍA */}
          <div className="cat-tabs">
            {CATEGORIAS.map(c => (
              <button key={c} className={`cat-tab${categoria === c ? " active" : ""}`} onClick={() => setCategoria(c)}>
                {c}
              </button>
            ))}
          </div>

          {/* GRID */}
          {filtrados.length === 0 ? (
            <div className="carta-empty">
              <div className="carta-empty-icon">⊞</div>
              <div className="carta-empty-txt">Sin platos en esta categoría</div>
            </div>
          ) : (
            <div className="carta-grid">
              {filtrados.map((plato, idx) => {
                const cfg      = ESTADO_CFG[plato.estado];
                const isOpen   = expandido === plato.id;
                const faltantes = plato.insumos.filter(i => !i.disponible);
                return (
                  <div
                    key={plato.id}
                    className={`plato-card${isOpen ? " expandida" : ""}`}
                    style={{ animationDelay: `${idx * 0.04}s` }}
                  >
                    <div className="card-top-bar" style={{ background: cfg.color, opacity: 0.6 }} />
                    <div className="card-body">
                      <div className="card-header">
                        <span className="card-emoji">{plato.emoji}</span>
                        <span className="card-estado-badge" style={{ background: cfg.bg, color: cfg.color }}>
                          <span className="estado-dot" style={{ background: cfg.dot }} />
                          {cfg.label}
                        </span>
                      </div>
                      <div className="card-nombre">{plato.nombre}</div>
                      <div className="card-descripcion">{plato.descripcion}</div>
                      {faltantes.length > 0 && (
                        <div style={{ fontSize: 10, color: "#b4783c", marginBottom: 8, letterSpacing: "0.5px" }}>
                          ⚠ Falta: {faltantes.map(i => i.nombre).join(", ")}
                        </div>
                      )}
                      <div className="card-meta">
                        <span className="card-precio">{plato.precio}</span>
                        <span className="card-tiempo">⏱ {plato.tiempo}</span>
                      </div>
                      <button
                        className="ver-insumos-btn"
                        onClick={(e) => { e.stopPropagation(); setExpandido(isOpen ? null : plato.id); }}
                      >
                        {isOpen ? "▲ Ocultar insumos" : "▼ Ver y gestionar insumos"}
                      </button>
                    </div>

                    {/* INSUMOS EXPANDIDOS */}
                    {isOpen && (
                      <div className="card-insumos">
                        <div className="insumos-title">Insumos</div>
                        {plato.insumos.map(ins => (
                          <div className="insumo-row" key={ins.nombre}>
                            <span className="insumo-nombre">{ins.nombre}</span>
                            <div
                              className="insumo-toggle"
                              onClick={(e) => { e.stopPropagation(); toggleInsumo(plato.id, ins.nombre); }}
                            >
                              <span className="toggle-label" style={{ color: ins.disponible ? "#7bc47b" : "#c46a6a" }}>
                                {ins.disponible ? "Disponible" : "Faltante"}
                              </span>
                              <div
                                className="toggle-track"
                                style={{ background: ins.disponible ? "rgba(100,180,100,0.3)" : "rgba(180,80,80,0.3)" }}
                              >
                                <div
                                  className="toggle-thumb"
                                  style={{
                                    left: ins.disponible ? "18px" : "2px",
                                    background: ins.disponible ? "#7bc47b" : "#c46a6a",
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </>
  );
};
