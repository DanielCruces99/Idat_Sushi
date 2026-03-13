// src/Components/Reportes.jsx
import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useReservas } from "./ReservasContext";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend,
} from "recharts";

// ── Paleta ────────────────────────────────────────────────────────────────────
const ORO   = "#b4783c";
const ORO2  = "#c9a46a";
const VERDE = "#7bc47b";
const AZUL  = "#7bacd4";
const ROJO  = "#c0392b";
const BG    = "#0f0f0f";
const PIE_COLORS = [ORO, VERDE, ROJO, AZUL, "#9b59b6", "#e67e22"];

const TooltipCustom = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background:"#111", border:"1px solid #b4783c33", borderRadius:3,
      padding:"8px 14px", fontSize:11, color:"#c9a46a", letterSpacing:0.5,
    }}>
      {label && <div style={{ color:"#555", marginBottom:4 }}>{label}</div>}
      {payload.map((p, i) => (
        <div key={i}>{p.name}: <strong style={{ color: ORO }}>{p.value}</strong></div>
      ))}
    </div>
  );
};

export const Reportes = () => {
  const navigate = useNavigate();
  const { reservas } = useReservas();
  const [periodo, setPeriodo] = useState("todo");

  // ── Filtrar por período ────────────────────────────────────────────────────
  const reservasFiltradas = useMemo(() => {
    if (periodo === "todo") return reservas;
    const hoy   = new Date();
    const desde = new Date();
    if (periodo === "7d")  desde.setDate(hoy.getDate() - 7);
    if (periodo === "30d") desde.setDate(hoy.getDate() - 30);
    return reservas.filter(r => new Date(r.fecha) >= desde);
  }, [reservas, periodo]);

  // ── KPIs ──────────────────────────────────────────────────────────────────
  const total       = reservasFiltradas.length;
  const confirmadas = reservasFiltradas.filter(r => r.estado === "confirmada").length;
  const pendientes  = reservasFiltradas.filter(r => r.estado === "pendiente").length;
  const canceladas  = reservasFiltradas.filter(r => r.estado === "cancelada").length;
  const tasaConf    = total ? Math.round((confirmadas / total) * 100) : 0;

  // ── Reservas por fecha ────────────────────────────────────────────────────
  const porFecha = useMemo(() => {
    const mapa = {};
    reservasFiltradas.forEach(r => {
      mapa[r.fecha] = (mapa[r.fecha] || 0) + 1;
    });
    return Object.entries(mapa)
      .sort(([a],[b]) => a.localeCompare(b))
      .map(([fecha, total]) => ({
        fecha: fecha.slice(5), // MM-DD
        total,
      }));
  }, [reservasFiltradas]);

  // ── Horas pico ───────────────────────────────────────────────────────────
  const porHora = useMemo(() => {
    const mapa = {};
    reservasFiltradas.forEach(r => { mapa[r.hora] = (mapa[r.hora] || 0) + 1; });
    return Object.entries(mapa)
      .sort(([a],[b]) => a.localeCompare(b))
      .map(([hora, reservas]) => ({ hora, reservas }));
  }, [reservasFiltradas]);

  // ── Mesas más solicitadas ─────────────────────────────────────────────────
  const porMesa = useMemo(() => {
    const mapa = {};
    reservasFiltradas.forEach(r => { mapa[r.mesa] = (mapa[r.mesa] || 0) + 1; });
    return Object.entries(mapa)
      .sort(([,a],[,b]) => b - a)
      .slice(0, 8)
      .map(([mesa, reservas]) => ({ mesa: mesa.replace("Mesa ","M"), reservas }));
  }, [reservasFiltradas]);

  // ── Estados (dona) ───────────────────────────────────────────────────────
  const estadosDona = [
    { name: "Confirmada", value: confirmadas },
    { name: "Pendiente",  value: pendientes  },
    { name: "Cancelada",  value: canceladas  },
  ].filter(d => d.value > 0);

  // ── Ocasiones ────────────────────────────────────────────────────────────
  const porOcasion = useMemo(() => {
    const mapa = {};
    reservasFiltradas.forEach(r => {
      const oc = r.nota?.trim() || "Sin ocasión";
      mapa[oc] = (mapa[oc] || 0) + 1;
    });
    return Object.entries(mapa)
      .sort(([,a],[,b]) => b - a)
      .slice(0, 6)
      .map(([name, value]) => ({ name, value }));
  }, [reservasFiltradas]);

  // ── Personas promedio ─────────────────────────────────────────────────────
  const promedioPersonas = useMemo(() => {
    if (!reservasFiltradas.length) return 0;
    const suma = reservasFiltradas.reduce((acc, r) => acc + (parseInt(r.personas) || 0), 0);
    return (suma / reservasFiltradas.length).toFixed(1);
  }, [reservasFiltradas]);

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

        .main { margin-left: 220px; padding: 40px; min-height: 100vh; }

        .back-btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 7px 14px; background: transparent;
          border: 1px solid #b4783c44; border-radius: 3px;
          color: #b4783c; font-size: 11px; letter-spacing: 1px;
          cursor: pointer; transition: all 0.2s; margin-bottom: 24px;
          font-family: 'Noto Serif JP', serif;
        }
        .back-btn:hover { background: rgba(180,120,60,0.08); border-color: #b4783c; }

        .topbar {
          display: flex; justify-content: space-between; align-items: flex-end;
          margin-bottom: 28px; padding-bottom: 20px; border-bottom: 1px solid #b4783c22;
        }
        .topbar-title { font-family: 'Cinzel', serif; font-size: 22px; color: #f0e8dc; font-weight: 600; letter-spacing: 1px; }
        .topbar-sub   { font-size: 12px; color: #555; margin-top: 4px; letter-spacing: 0.5px; }
        .topbar-right { display: flex; align-items: center; gap: 8px; }
        .topbar-date  { font-size: 12px; color: #555; text-align: right; letter-spacing: 0.5px; }
        .topbar-date span { display: block; color: #b4783c; font-size: 14px; font-family: 'Cinzel', serif; }

        .periodo-btn {
          padding: 6px 14px; background: transparent;
          border: 1px solid #2a2a2a; border-radius: 3px;
          color: #555; font-size: 10px; cursor: pointer;
          transition: all 0.2s; letter-spacing: 1px;
          font-family: 'Noto Serif JP', serif;
        }
        .periodo-btn:hover  { border-color: #b4783c44; color: #888; }
        .periodo-btn.active { border-color: #b4783c; color: #b4783c; background: rgba(180,120,60,0.07); }

        /* KPI CARDS */
        .stats-grid {
          display: grid; grid-template-columns: repeat(5, 1fr);
          gap: 14px; margin-bottom: 24px;
        }
        .stat-card {
          background: #0f0f0f; border: 1px solid #b4783c22;
          border-radius: 4px; padding: 18px 16px; position: relative;
          overflow: hidden; transition: border-color 0.2s;
          animation: fadeUp 0.4s ease both;
        }
        .stat-card:nth-child(1){animation-delay:0.05s}
        .stat-card:nth-child(2){animation-delay:0.10s}
        .stat-card:nth-child(3){animation-delay:0.15s}
        .stat-card:nth-child(4){animation-delay:0.20s}
        .stat-card:nth-child(5){animation-delay:0.25s}
        .stat-card::before {
          content:''; position:absolute; top:0; left:0; right:0;
          height:2px; background:#b4783c; opacity:0.6;
        }
        .stat-card:hover { border-color: #b4783c55; }
        .stat-label { font-size:10px; color:#555; letter-spacing:2px; text-transform:uppercase; margin-bottom:8px; }
        .stat-value { font-family:'Cinzel',serif; font-size:24px; color:#f0e8dc; }
        .stat-sub   { font-size:10px; color:#b4783c; margin-top:4px; }
        .stat-icon  { position:absolute; right:12px; top:16px; font-size:20px; opacity:0.12; }

        /* CHART CARDS */
        .charts-grid-top {
          display: grid; grid-template-columns: 2fr 1fr;
          gap: 16px; margin-bottom: 16px;
        }
        .charts-grid-bot {
          display: grid; grid-template-columns: 1fr 1fr 1fr;
          gap: 16px;
        }
        .chart-card {
          background: #0f0f0f; border: 1px solid #b4783c22;
          border-radius: 4px; padding: 24px;
          animation: fadeUp 0.4s ease 0.3s both;
        }
        .chart-title {
          font-family: 'Cinzel', serif; font-size: 11px; color: #b4783c;
          letter-spacing: 2px; text-transform: uppercase;
          margin-bottom: 20px; padding-bottom: 10px; border-bottom: 1px solid #b4783c22;
        }
        .empty-chart {
          height: 160px; display: flex; align-items: center; justify-content: center;
          font-size: 11px; color: #333; letter-spacing: 1px;
        }

        /* Ocasiones list */
        .ocasion-row {
          display: flex; align-items: center; gap: 10px;
          padding: 7px 0; border-bottom: 1px solid #b4783c11;
          font-size: 11px;
        }
        .ocasion-row:last-child { border-bottom: none; }
        .ocasion-bar-wrap { flex: 1; height: 3px; background: #1a1a1a; border-radius: 2px; }
        .ocasion-bar-fill { height: 100%; background: #b4783c; border-radius: 2px; }
        .ocasion-name  { width: 110px; color: #888; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .ocasion-count { color: #b4783c; font-family: 'Cinzel', serif; font-size: 13px; width: 24px; text-align: right; }

        @keyframes fadeUp {
          from { opacity:0; transform:translateY(12px); }
          to   { opacity:1; transform:translateY(0); }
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
              { icon:"▦", label:"Dashboard", path:"/panel"           },
              { icon:"◈", label:"Pedidos",   path:"/admin/pedidos"   },
              { icon:"⊞", label:"Carta",     path:"/admin/carta"     },
              { icon:"◎", label:"Reservas",  path:"/admin/reservas"  },
              { icon:"⊙", label:"Clientes",  path:"/admin/clientes"  },
              { icon:"◇", label:"Reportes",  path:"/admin/reportes", active: true },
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
              <div className="topbar-title">Reportes</div>
              <div className="topbar-sub">Análisis de reservas y ocupación</div>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:16 }}>
              <div style={{ display:"flex", gap:6 }}>
                {[["todo","Todo"],["30d","30 días"],["7d","7 días"]].map(([val,lbl]) => (
                  <button key={val}
                    className={`periodo-btn${periodo === val ? " active" : ""}`}
                    onClick={() => setPeriodo(val)}
                  >{lbl}</button>
                ))}
              </div>
              <div className="topbar-date">
                Hoy
                <span>{new Date().toLocaleDateString("es-PE",{ weekday:"long", day:"numeric", month:"long" }).toUpperCase()}</span>
              </div>
            </div>
          </div>

          {/* KPIs */}
          <div className="stats-grid">
            {[
              { label:"Total Reservas",   value: total,             sub: "en el período",        icon:"📋" },
              { label:"Confirmadas",      value: confirmadas,       sub: `${tasaConf}% tasa`,    icon:"✅" },
              { label:"Pendientes",       value: pendientes,        sub: "por gestionar",         icon:"⧗"  },
              { label:"Canceladas",       value: canceladas,        sub: "en el período",        icon:"✖"  },
              { label:"Personas / Mesa",  value: promedioPersonas,  sub: "promedio",             icon:"👥" },
            ].map(({ label, value, sub, icon }) => (
              <div className="stat-card" key={label}>
                <span className="stat-icon">{icon}</span>
                <div className="stat-label">{label}</div>
                <div className="stat-value">{value}</div>
                <div className="stat-sub">{sub}</div>
              </div>
            ))}
          </div>

          {/* FILA 1: Reservas por fecha + Dona estados */}
          <div className="charts-grid-top">

            <div className="chart-card">
              <div className="chart-title">Reservas por Fecha</div>
              {porFecha.length === 0 ? (
                <div className="empty-chart">Sin datos en este período</div>
              ) : (
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={porFecha}>
                    <XAxis dataKey="fecha" tick={{ fill:"#555", fontSize:10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill:"#555", fontSize:10 }} axisLine={false} tickLine={false} allowDecimals={false} />
                    <Tooltip content={<TooltipCustom />} />
                    <Line
                      type="monotone" dataKey="total" name="Reservas"
                      stroke={ORO} strokeWidth={2} dot={{ fill: ORO, r: 3 }}
                      activeDot={{ r: 5, fill: ORO2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>

            <div className="chart-card">
              <div className="chart-title">Estados</div>
              {estadosDona.length === 0 ? (
                <div className="empty-chart">Sin datos</div>
              ) : (
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie
                      data={estadosDona} dataKey="value" nameKey="name"
                      cx="50%" cy="50%" innerRadius={45} outerRadius={70}
                      paddingAngle={3}
                    >
                      {estadosDona.map((_, i) => (
                        <Cell key={i} fill={[ORO, AZUL, ROJO][i] || ORO} />
                      ))}
                    </Pie>
                    <Tooltip content={<TooltipCustom />} />
                    <Legend
                      iconType="circle" iconSize={7}
                      formatter={v => <span style={{ color:"#666", fontSize:10, letterSpacing:1 }}>{v.toUpperCase()}</span>}
                    />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* FILA 2: Horas pico + Mesas + Ocasiones */}
          <div className="charts-grid-bot">

            <div className="chart-card">
              <div className="chart-title">Horas Pico</div>
              {porHora.length === 0 ? (
                <div className="empty-chart">Sin datos</div>
              ) : (
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={porHora} barSize={14}>
                    <XAxis dataKey="hora" tick={{ fill:"#555", fontSize:10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill:"#555", fontSize:10 }} axisLine={false} tickLine={false} allowDecimals={false} />
                    <Tooltip content={<TooltipCustom />} />
                    <Bar dataKey="reservas" name="Reservas" fill={ORO} radius={[2,2,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            <div className="chart-card">
              <div className="chart-title">Mesas Más Solicitadas</div>
              {porMesa.length === 0 ? (
                <div className="empty-chart">Sin datos</div>
              ) : (
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={porMesa} barSize={14} layout="vertical">
                    <XAxis type="number" tick={{ fill:"#555", fontSize:10 }} axisLine={false} tickLine={false} allowDecimals={false} />
                    <YAxis type="category" dataKey="mesa" tick={{ fill:"#888", fontSize:10 }} axisLine={false} tickLine={false} width={28} />
                    <Tooltip content={<TooltipCustom />} />
                    <Bar dataKey="reservas" name="Reservas" fill={ORO2} radius={[0,2,2,0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            <div className="chart-card">
              <div className="chart-title">Ocasiones</div>
              {porOcasion.length === 0 ? (
                <div className="empty-chart">Sin datos</div>
              ) : (() => {
                const max = porOcasion[0]?.value || 1;
                return porOcasion.map(({ name, value }) => (
                  <div className="ocasion-row" key={name}>
                    <span className="ocasion-name">{name}</span>
                    <div className="ocasion-bar-wrap">
                      <div className="ocasion-bar-fill" style={{ width:`${(value/max)*100}%` }} />
                    </div>
                    <span className="ocasion-count">{value}</span>
                  </div>
                ));
              })()}
            </div>

          </div>
        </main>
      </div>
    </>
  );
};

export default Reportes;
