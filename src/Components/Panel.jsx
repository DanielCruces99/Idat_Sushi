import React from 'react'
import { useNavigate } from "react-router-dom";

export const Panel = () => {
  const navigate = useNavigate();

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
          position: fixed;
          top: 0; left: 0;
          width: 220px;
          height: 100vh;
          background: #0a0a0a;
          border-right: 1px solid #b4783c22;
          display: flex;
          flex-direction: column;
          padding: 32px 0;
          z-index: 100;
        }

        .sidebar-logo {
          padding: 0 24px 32px;
          border-bottom: 1px solid #b4783c22;
        }

        .sidebar-logo .kanji {
          font-size: 28px;
          color: #b4783c;
          display: block;
          margin-bottom: 4px;
        }

        .sidebar-logo .brand {
          font-family: 'Cinzel', serif;
          font-size: 13px;
          color: #c9a46a;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .sidebar-logo .sub {
          font-size: 10px;
          color: #555;
          letter-spacing: 1px;
          margin-top: 2px;
        }

        .sidebar-nav {
          flex: 1;
          padding: 24px 0;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 24px;
          font-size: 13px;
          color: #666;
          cursor: pointer;
          transition: all 0.2s;
          border-left: 2px solid transparent;
          letter-spacing: 0.5px;
        }

        .nav-item:hover {
          color: #c9a46a;
          background: rgba(180,120,60,0.05);
        }

        .nav-item.active {
          color: #b4783c;
          border-left-color: #b4783c;
          background: rgba(180,120,60,0.07);
        }

        .nav-icon { font-size: 15px; width: 18px; text-align: center; }

        .sidebar-footer {
          padding: 20px 24px;
          border-top: 1px solid #b4783c22;
        }

        .logout-btn {
          width: 100%;
          padding: 9px;
          background: transparent;
          border: 1px solid #b4783c44;
          color: #b4783c;
          font-family: 'Noto Serif JP', serif;
          font-size: 12px;
          cursor: pointer;
          letter-spacing: 1px;
          transition: all 0.2s;
          border-radius: 3px;
        }

        .logout-btn:hover {
          background: rgba(180,120,60,0.1);
          border-color: #b4783c;
        }

        /* MAIN */
        .main {
          margin-left: 220px;
          padding: 40px;
          min-height: 100vh;
        }

        /* HEADER */
        .topbar {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 40px;
          padding-bottom: 20px;
          border-bottom: 1px solid #b4783c22;
        }

        .topbar-title {
          font-family: 'Cinzel', serif;
          font-size: 22px;
          color: #f0e8dc;
          font-weight: 600;
          letter-spacing: 1px;
        }

        .topbar-sub {
          font-size: 12px;
          color: #555;
          margin-top: 4px;
          letter-spacing: 0.5px;
        }

        .topbar-date {
          font-size: 12px;
          color: #555;
          text-align: right;
          letter-spacing: 0.5px;
        }

        .topbar-date span {
          display: block;
          color: #b4783c;
          font-size: 14px;
          font-family: 'Cinzel', serif;
        }

        /* STAT CARDS */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 32px;
        }

        .stat-card {
          background: #0f0f0f;
          border: 1px solid #b4783c22;
          border-radius: 4px;
          padding: 22px 20px;
          position: relative;
          overflow: hidden;
          transition: border-color 0.2s;
        }

        .stat-card:hover { border-color: #b4783c55; }

        .stat-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: #b4783c;
          opacity: 0.6;
        }

        .stat-label {
          font-size: 10px;
          color: #555;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 10px;
        }

        .stat-value {
          font-family: 'Cinzel', serif;
          font-size: 26px;
          color: #f0e8dc;
          margin-bottom: 6px;
        }

        .stat-change {
          font-size: 11px;
          color: #b4783c;
        }

        .stat-icon {
          position: absolute;
          right: 16px;
          top: 20px;
          font-size: 22px;
          opacity: 0.15;
        }

        /* BOTTOM GRID */
        .bottom-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .panel-card {
          background: #0f0f0f;
          border: 1px solid #b4783c22;
          border-radius: 4px;
          padding: 24px;
        }

        .panel-card-title {
          font-family: 'Cinzel', serif;
          font-size: 12px;
          color: #b4783c;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 20px;
          padding-bottom: 12px;
          border-bottom: 1px solid #b4783c22;
        }

        /* ORDER TABLE */
        .order-table { width: 100%; border-collapse: collapse; }

        .order-table th {
          font-size: 10px;
          color: #555;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          text-align: left;
          padding: 0 0 10px;
        }

        .order-table td {
          font-size: 12px;
          color: #c9a46a;
          padding: 10px 0;
          border-top: 1px solid #b4783c11;
        }

        .status-badge {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 2px;
          font-size: 10px;
          letter-spacing: 1px;
        }

        .status-pending { background: rgba(180,120,60,0.15); color: #b4783c; }
        .status-done    { background: rgba(100,180,100,0.1);  color: #7bc47b; }
        .status-prep    { background: rgba(100,140,220,0.1);  color: #7bacd4; }

        /* POPULAR ITEMS */
        .menu-item-row {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 10px 0;
          border-bottom: 1px solid #b4783c11;
        }

        .menu-item-row:last-child { border-bottom: none; }

        .menu-emoji { font-size: 20px; }

        .menu-info { flex: 1; }

        .menu-name { font-size: 13px; color: #c9a46a; }

        .menu-cat {
          font-size: 10px;
          color: #444;
          letter-spacing: 1px;
          margin-top: 2px;
        }

        .menu-count {
          font-family: 'Cinzel', serif;
          font-size: 16px;
          color: #b4783c;
        }

        .bar-wrap {
          width: 60px;
          height: 3px;
          background: #1a1a1a;
          border-radius: 2px;
          margin-top: 4px;
        }

        .bar-fill {
          height: 100%;
          background: #b4783c;
          border-radius: 2px;
        }

        /* Animations */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .stat-card { animation: fadeUp 0.4s ease both; }
        .stat-card:nth-child(1) { animation-delay: 0.05s; }
        .stat-card:nth-child(2) { animation-delay: 0.10s; }
        .stat-card:nth-child(3) { animation-delay: 0.15s; }
        .stat-card:nth-child(4) { animation-delay: 0.20s; }
        .panel-card { animation: fadeUp 0.4s ease 0.25s both; }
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
              { icon: "▦", label: "Dashboard", active: true, path: "/panel" },
              { icon: "◈", label: "Pedidos",     active: false, path: "/admin/pedidos" }, //rutea con Pedidos.jsx
              { icon: "⊞", label: "Carta",       active: false, path: "/admin/carta"   },//Rutea con Carta.jsx
              { icon: "◎", label: "Reservas",    active: false, path: "/admin/reservas" }, //Rutea con Reservas.jsx
              { icon: "⊙", label: "Clientes",    active: false, path: "/admin/clientes" },//Rutea con Clientes.jsx
              { icon:"◇", label:"Reportes", active: false, path: "/admin/reportes" },//Rutea con Reportes.jsx
            ].map(({ icon, label, active, path }) => (
              <div
                key={label}
                className={`nav-item${active ? " active" : ""}`}
                onClick={() => path && navigate(path)}  // ← solo navega si hay path
              >
                <span className="nav-icon">{icon}</span>
                {label}
              </div>
            ))}
          </nav>

          <div className="sidebar-footer">
            <button className="logout-btn" onClick={() => navigate("/")}>
              Cerrar Sesión
            </button>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="main">
          {/* TOPBAR */} 
          <div className="topbar">
            <div>
              <div className="topbar-title"> PANEL DE CONTROL</div>
              <div className="topbar-sub">Resumen de operaciones del día</div>
            </div>
            <div className="topbar-date">
              Hoy
              <span>{new Date().toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long" })}</span>
            </div>
          </div>

          {/* STAT CARDS */}
          <div className="stats-grid">
            {[
              { label: "Ventas Hoy",     value: "S/ 1,240", change: "+12% vs ayer", icon: "💴" },
              { label: "Pedidos",        value: "38",        change: "6 pendientes", icon: "🧾" },
              { label: "Clientes",       value: "94",        change: "+5 nuevos",    icon: "👥" },
              { label: "Plato Estrella", value: "Ramen",     change: "24 pedidos",   icon: "🍜" },
            ].map(({ label, value, change, icon }) => (
              <div className="stat-card" key={label}>
                <span className="stat-icon">{icon}</span>
                <div className="stat-label">{label}</div>
                <div className="stat-value">{value}</div>
                <div className="stat-change">{change}</div>
              </div>
            ))}
          </div>

          {/* BOTTOM */}
          <div className="bottom-grid">
            {/* RECENT ORDERS */}
            <div className="panel-card">
              <div className="panel-card-title">Últimos Pedidos</div>
              <table className="order-table">
                <thead>
                  <tr>
                    <th>Mesa</th>
                    <th>Plato</th>
                    <th>Total</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { mesa: "Mesa 4", plato: "Ramen Tonkotsu", total: "S/ 38", status: "done",    label: "Listo"     },
                    { mesa: "Mesa 7", plato: "Gyozas + Sake",  total: "S/ 52", status: "prep",    label: "En cocina" },
                    { mesa: "Mesa 2", plato: "Sushi Mixto",    total: "S/ 65", status: "pending", label: "Pendiente" },
                    { mesa: "Mesa 9", plato: "Pad Thai",       total: "S/ 29", status: "done",    label: "Listo"     },
                    { mesa: "Mesa 1", plato: "Dim Sum x6",     total: "S/ 44", status: "prep",    label: "En cocina" },
                  ].map((o, i) => (
                    <tr key={i}>
                      <td>{o.mesa}</td>
                      <td>{o.plato}</td>
                      <td>{o.total}</td>
                      <td><span className={`status-badge status-${o.status}`}>{o.label}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* POPULAR ITEMS */}
            <div className="panel-card">
              <div className="panel-card-title">Platos Más Pedidos</div>
              {[
                { emoji: "🍜", name: "Ramen Tonkotsu", cat: "Sopas",    count: 24, pct: 90 },
                { emoji: "🍱", name: "Bento Especial", cat: "Combos",   count: 18, pct: 68 },
                { emoji: "🥟", name: "Gyozas",         cat: "Entradas", count: 15, pct: 56 },
                { emoji: "🍣", name: "Sushi Mixto",    cat: "Sushi",    count: 12, pct: 45 },
                { emoji: "🍛", name: "Pad Thai",       cat: "Wok",      count: 9,  pct: 34 },
              ].map((item) => (
                <div className="menu-item-row" key={item.name}>
                  <span className="menu-emoji">{item.emoji}</span>
                  <div className="menu-info">
                    <div className="menu-name">{item.name}</div>
                    <div className="menu-cat">{item.cat}</div>
                    <div className="bar-wrap">
                      <div className="bar-fill" style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                  <div className="menu-count">{item.count}</div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </>
  );
};
