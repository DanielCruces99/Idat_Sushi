// src/Components/LoginReservar.jsx
// Conectado al backend: /api/reservas (admin)

import React, { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useReservas } from "./ReservasContext";

const ESTADO_CFG = {
  confirmada: { label: "Confirmada", color: "#7bc47b", bg: "rgba(100,180,100,0.1)"  },
  pendiente:  { label: "Pendiente",  color: "#b4783c", bg: "rgba(180,120,60,0.15)"  },
  cancelada:  { label: "Cancelada",  color: "#c97b7b", bg: "rgba(200,80,80,0.1)"    },
};

const DIAS  = ["Do","Lu","Ma","Mi","Ju","Vi","Sa"];
const MESES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio",
               "Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

function Calendar({ reservas, calYear, calMonth, setCalYear, setCalMonth, selectedDate, setSelectedDate }) {
  const firstDay    = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const counts = useMemo(() => {
    const map = {};
    reservas.forEach(r => {
      const fecha = r.fecha;
      const [y, m, d] = fecha.split("-").map(Number);
      if (y === calYear && m - 1 === calMonth) {
        if (!map[d]) map[d] = { confirmada: 0, pendiente: 0, cancelada: 0 };
        map[d][r.estado]++;
      }
    });
    return map;
  }, [reservas, calYear, calMonth]);

  const prev = () => { if (calMonth === 0) { setCalYear(y => y-1); setCalMonth(11); } else setCalMonth(m => m-1); };
  const next = () => { if (calMonth === 11) { setCalYear(y => y+1); setCalMonth(0);  } else setCalMonth(m => m+1); };

  return (
    <div className="cal-wrap">
      <div className="cal-header">
        <button className="cal-nav" onClick={prev}>‹</button>
        <span className="cal-month-label">
          {MESES[calMonth]} <span style={{ color: "#555" }}>{calYear}</span>
        </span>
        <button className="cal-nav" onClick={next}>›</button>
      </div>
      <div className="cal-grid">
        {DIAS.map(d => <div key={d} className="cal-dow">{d}</div>)}
        {cells.map((day, i) => {
          if (!day) return <div key={`e${i}`} />;
          const dateStr = `${calYear}-${String(calMonth+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
          const isSel  = selectedDate === dateStr;
          const c      = counts[day];
          const hasAny = c && (c.confirmada + c.pendiente + c.cancelada) > 0;
          return (
            <div key={day}
              className={`cal-day${isSel ? " cal-day-sel" : ""}${hasAny ? " cal-day-has" : ""}`}
              onClick={() => setSelectedDate(isSel ? null : dateStr)}>
              <span className="cal-day-num">{day}</span>
              {hasAny && (
                <div className="cal-dots">
                  {c.confirmada > 0 && <span className="cdot cdot-c" />}
                  {c.pendiente  > 0 && <span className="cdot cdot-p" />}
                  {c.cancelada  > 0 && <span className="cdot cdot-x" />}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="cal-legend">
        <span><span className="cdot cdot-c" /> Confirmada</span>
        <span><span className="cdot cdot-p" /> Pendiente</span>
        <span><span className="cdot cdot-x" /> Cancelada</span>
      </div>
    </div>
  );
}

function EditDateModal({ reserva, onSave, onClose }) {
  const [fecha, setFecha] = useState(reserva.fecha);
  const [hora,  setHora]  = useState(reserva.hora);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box edit-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title" style={{ marginBottom: 4, fontSize: 13 }}>Editar Fecha & Hora</div>
        <div className="modal-sub" style={{ marginBottom: 20 }}>{reserva.nombre} — {reserva.mesa}</div>
        <div className="edit-fields">
          <div className="ef-group">
            <label className="ef-label">Fecha</label>
            <input type="date" className="ef-input" value={fecha} onChange={e => setFecha(e.target.value)} />
          </div>
          <div className="ef-group">
            <label className="ef-label">Hora</label>
            <input type="time" className="ef-input" value={hora} onChange={e => setHora(e.target.value)} />
          </div>
        </div>
        <div className="modal-btns" style={{ marginTop: 24 }}>
          <button className="modal-btn mbtn-cancel" onClick={onClose}>Cancelar</button>
          <button className="modal-btn mbtn-save" onClick={() => onSave(reserva.id, fecha, hora)}>Guardar</button>
        </div>
      </div>
    </div>
  );
}

export const LoginReservar = () => {
  const {
    reservas, newCount, cambiarEstado, eliminar,
    editarFechaHora, clearNewCount, cargando, recargar,
  } = useReservas();

  const navigate = useNavigate();
  const [filtro,       setFiltro]       = useState("todas");
  const [selected,     setSelected]     = useState(null);
  const [busqueda,     setBusqueda]     = useState("");
  const [modalDel,     setModalDel]     = useState(null);
  const [editModal,    setEditModal]    = useState(null);
  const [showCal,      setShowCal]      = useState(true);
  const [selectedDate, setSelectedDate] = useState(null);
  const [calYear,      setCalYear]      = useState(new Date().getFullYear());
  const [calMonth,     setCalMonth]     = useState(new Date().getMonth());

  // Recargar reservas al montar
  useEffect(() => { recargar(); }, []);

  const doEliminar = async (id) => {
    await eliminar(id);
    if (selected?.id === id) setSelected(null);
    setModalDel(null);
  };

  const doEditarFecha = async (id, fecha, hora) => {
    await editarFechaHora(id, fecha, hora);
    if (selected?.id === id) setSelected(prev => ({ ...prev, fecha, hora }));
    setEditModal(null);
  };

  const doCambiarEstado = async (id, estado) => {
    await cambiarEstado(id, estado);
    if (selected?.id === id) setSelected(prev => ({ ...prev, estado }));
  };

  const filtradas = reservas
    .filter(r => filtro === "todas" || r.estado === filtro)
    .filter(r => selectedDate ? r.fecha === selectedDate : true)
    .filter(r =>
      busqueda === "" ||
      r.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      r.mesa.toLowerCase().includes(busqueda.toLowerCase()) ||
      r.telefono.includes(busqueda)
    );

  const totales = {
    todas:      reservas.length,
    confirmada: reservas.filter(r => r.estado === "confirmada").length,
    pendiente:  reservas.filter(r => r.estado === "pendiente").length,
    cancelada:  reservas.filter(r => r.estado === "cancelada").length,
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;700&family=Cinzel:wght@400;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        .lr-root { min-height:100vh; background-color:#080808; font-family:'Noto Serif JP',serif; color:#f0e8dc; display:flex; }
        .sidebar { position:fixed; top:0; left:0; width:220px; height:100vh; background:#0a0a0a; border-right:1px solid #b4783c22; display:flex; flex-direction:column; padding:32px 0; z-index:100; }
        .sidebar-logo { padding:0 24px 32px; border-bottom:1px solid #b4783c22; }
        .sidebar-logo .kanji { font-size:28px; color:#b4783c; display:block; margin-bottom:4px; }
        .sidebar-logo .brand { font-family:'Cinzel',serif; font-size:13px; color:#c9a46a; letter-spacing:2px; }
        .sidebar-logo .sub   { font-size:10px; color:#555; letter-spacing:1px; margin-top:2px; }
        .sidebar-nav { flex:1; padding:24px 0; display:flex; flex-direction:column; gap:2px; }
        .nav-item { display:flex; align-items:center; gap:12px; padding:10px 24px; font-size:13px; color:#666; cursor:pointer; transition:all 0.2s; border-left:2px solid transparent; letter-spacing:0.5px; }
        .nav-item:hover  { color:#c9a46a; background:rgba(180,120,60,0.05); }
        .nav-item.active { color:#b4783c; border-left-color:#b4783c; background:rgba(180,120,60,0.07); }
        .nav-icon { font-size:15px; width:18px; text-align:center; }
        .sidebar-footer { padding:20px 24px; border-top:1px solid #b4783c22; }
        .logout-btn { width:100%; padding:9px; background:transparent; border:1px solid #b4783c44; color:#b4783c; font-family:'Noto Serif JP',serif; font-size:12px; cursor:pointer; letter-spacing:1px; transition:all 0.2s; border-radius:3px; }
        .logout-btn:hover { background:rgba(180,120,60,0.1); border-color:#b4783c; }
        .lr-main { margin-left:220px; padding:40px; flex:1; min-height:100vh; }
        .lr-topbar { display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:32px; padding-bottom:20px; border-bottom:1px solid #b4783c22; }
        .lr-title { font-family:'Cinzel',serif; font-size:22px; color:#f0e8dc; font-weight:600; letter-spacing:1px; }
        .lr-sub   { font-size:12px; color:#555; margin-top:4px; letter-spacing:0.5px; }
        .btn-back { display:flex; align-items:center; gap:8px; background:transparent; border:1px solid #b4783c44; color:#b4783c; font-family:'Noto Serif JP',serif; font-size:11px; letter-spacing:1px; padding:7px 14px; cursor:pointer; border-radius:3px; transition:all 0.2s; margin-bottom:24px; }
        .btn-back:hover { background:rgba(180,120,60,0.1); border-color:#b4783c; }
        .lr-stats { display:flex; gap:12px; margin-bottom:28px; flex-wrap:wrap; }
        .lr-pill  { background:#0f0f0f; border:1px solid #b4783c22; border-radius:4px; padding:14px 22px; min-width:140px; cursor:pointer; transition:border-color 0.2s,background 0.2s; }
        .lr-pill:hover,.lr-pill.active { border-color:#b4783c55; background:rgba(180,120,60,0.07); }
        .pill-label { font-size:10px; color:#555; letter-spacing:2px; text-transform:uppercase; margin-bottom:6px; }
        .pill-value { font-family:'Cinzel',serif; font-size:26px; color:#f0e8dc; }
        .lr-toolbar { display:flex; align-items:center; gap:10px; margin-bottom:16px; flex-wrap:wrap; }
        .lr-search { flex:1; min-width:200px; max-width:320px; background:#0f0f0f; border:1px solid #b4783c22; border-radius:3px; padding:8px 14px; font-family:'Noto Serif JP',serif; font-size:12px; color:#c9a46a; outline:none; }
        .lr-search::placeholder { color:#333; }
        .filter-tab { padding:7px 16px; font-family:'Noto Serif JP',serif; font-size:11px; background:transparent; border:1px solid #b4783c22; color:#555; cursor:pointer; letter-spacing:1px; border-radius:3px; transition:all 0.2s; }
        .filter-tab.active { background:rgba(180,120,60,0.12); border-color:#b4783c; color:#b4783c; }
        .cal-toggle-btn { padding:7px 14px; font-family:'Noto Serif JP',serif; font-size:11px; background:transparent; border:1px solid #b4783c22; color:#555; cursor:pointer; letter-spacing:1px; border-radius:3px; transition:all 0.2s; margin-left:auto; }
        .cal-toggle-btn.active { background:rgba(180,120,60,0.12); border-color:#b4783c; color:#b4783c; }
        .lr-outer { display:grid; grid-template-columns:1fr; gap:16px; }
        .lr-outer.cal-visible { grid-template-columns:240px 1fr; }
        .cal-wrap { background:#0f0f0f; border:1px solid #b4783c33; border-radius:4px; padding:20px 16px 16px; align-self:start; position:sticky; top:20px; }
        .cal-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:16px; }
        .cal-month-label { font-family:'Cinzel',serif; font-size:13px; color:#c9a46a; }
        .cal-nav { background:transparent; border:1px solid #b4783c22; color:#555; width:26px; height:26px; border-radius:2px; cursor:pointer; font-size:15px; display:flex; align-items:center; justify-content:center; }
        .cal-grid { display:grid; grid-template-columns:repeat(7,1fr); gap:2px; }
        .cal-dow  { font-size:9px; color:#333; text-align:center; letter-spacing:1px; padding:4px 0 8px; }
        .cal-day  { aspect-ratio:1; border-radius:2px; display:flex; flex-direction:column; align-items:center; justify-content:center; cursor:pointer; border:1px solid transparent; }
        .cal-day:hover   { background:rgba(180,120,60,0.07); }
        .cal-day.cal-day-sel { background:rgba(180,120,60,0.15); border-color:#b4783c55; }
        .cal-day-num { font-size:11px; color:#666; }
        .cal-day.cal-day-has .cal-day-num { color:#c9a46a; }
        .cal-dots { display:flex; gap:2px; margin-top:2px; }
        .cdot { width:4px; height:4px; border-radius:50%; display:inline-block; }
        .cdot-c { background:#7bc47b; } .cdot-p { background:#b4783c; } .cdot-x { background:#c97b7b; }
        .cal-legend { display:flex; gap:10px; justify-content:center; margin-top:14px; padding-top:12px; border-top:1px solid #b4783c11; font-size:9px; color:#444; flex-wrap:wrap; }
        .cal-legend span { display:flex; align-items:center; gap:4px; }
        .lr-layout { display:grid; grid-template-columns:1fr; gap:16px; }
        .lr-layout.with-detail { grid-template-columns:1fr 320px; }
        .lr-table-wrap { background:#0f0f0f; border:1px solid #b4783c22; border-radius:4px; overflow:hidden; }
        .lr-table { width:100%; border-collapse:collapse; }
        .lr-table th { font-size:10px; color:#444; letter-spacing:1.5px; text-transform:uppercase; text-align:left; padding:14px 16px; }
        .lr-table td { font-size:12px; color:#c9a46a; padding:12px 16px; border-top:1px solid #b4783c0d; vertical-align:middle; }
        .lr-table tbody tr { cursor:pointer; transition:background 0.15s; }
        .lr-table tbody tr:hover { background:rgba(180,120,60,0.04); }
        .lr-table tbody tr.sel-row { background:rgba(180,120,60,0.09); }
        .guest-name  { color:#f0e8dc; font-size:13px; }
        .guest-phone { font-size:10px; color:#444; margin-top:2px; }
        .hora-val    { font-family:'Cinzel',serif; color:#f0e8dc; font-size:13px; }
        .personas-badge { display:inline-flex; align-items:center; gap:4px; background:rgba(180,120,60,0.08); border:1px solid #b4783c22; border-radius:2px; padding:2px 8px; font-size:11px; color:#b4783c; }
        .nota-tag { font-size:10px; color:#b4783c; background:rgba(180,120,60,0.1); padding:2px 7px; border-radius:2px; }
        .st-badge { display:inline-block; padding:3px 10px; border-radius:2px; font-size:10px; letter-spacing:1px; text-transform:uppercase; }
        .fecha-cell { display:flex; flex-direction:column; gap:2px; }
        .edit-fecha-btn { background:transparent; border:none; color:#333; font-size:10px; cursor:pointer; padding:0; text-align:left; }
        .edit-fecha-btn:hover { color:#b4783c; }
        .row-actions { display:flex; gap:6px; align-items:center; }
        .act-btn { padding:4px 10px; font-family:'Noto Serif JP',serif; font-size:10px; cursor:pointer; border-radius:2px; letter-spacing:0.5px; transition:all 0.2s; }
        .btn-ok { background:transparent; border:1px solid rgba(100,180,100,0.35); color:#7bc47b; }
        .btn-no { background:transparent; border:1px solid rgba(200,80,80,0.3); color:#c97b7b; }
        .btn-del { background:transparent; border:1px solid #222; color:#444; font-size:13px; padding:3px 8px; }
        .btn-del:hover { border-color:#c97b7b44; color:#c97b7b; }
        .btn-edit { background:transparent; border:1px solid #b4783c33; color:#b4783c; font-size:11px; padding:4px 8px; }
        .detail-panel { background:#0f0f0f; border:1px solid #b4783c33; border-radius:4px; padding:24px; align-self:start; position:sticky; top:20px; }
        .detail-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:18px; padding-bottom:12px; border-bottom:1px solid #b4783c22; }
        .detail-title { font-family:'Cinzel',serif; font-size:11px; color:#b4783c; letter-spacing:2px; }
        .close-btn { background:transparent; border:none; color:#444; font-size:16px; cursor:pointer; }
        .detail-avatar { width:48px; height:48px; background:rgba(180,120,60,0.12); border:1px solid #b4783c33; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:20px; margin:0 auto 16px; color:#b4783c; font-family:'Cinzel',serif; }
        .detail-name { font-family:'Cinzel',serif; font-size:15px; color:#f0e8dc; text-align:center; margin-bottom:4px; }
        .detail-phone { font-size:11px; color:#555; text-align:center; letter-spacing:1px; margin-bottom:20px; }
        .detail-rows { display:flex; flex-direction:column; gap:12px; }
        .d-row { display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid #b4783c0d; }
        .d-key { font-size:10px; color:#444; letter-spacing:1.5px; text-transform:uppercase; }
        .d-val { font-size:12px; color:#c9a46a; text-align:right; }
        .d-val.big { font-family:'Cinzel',serif; font-size:15px; color:#f0e8dc; }
        .detail-actions { display:flex; flex-direction:column; gap:8px; margin-top:20px; padding-top:16px; border-top:1px solid #b4783c22; }
        .full-btn { width:100%; padding:9px; font-family:'Noto Serif JP',serif; font-size:12px; cursor:pointer; border-radius:3px; letter-spacing:1px; }
        .full-ok  { background:transparent; border:1px solid rgba(100,180,100,0.4); color:#7bc47b; }
        .full-no  { background:transparent; border:1px solid rgba(200,80,80,0.3); color:#c97b7b; }
        .full-del { background:transparent; border:1px solid #1e1e1e; color:#444; }
        .full-edit{ background:transparent; border:1px solid #b4783c44; color:#b4783c; }
        .empty-row td { text-align:center; padding:52px 0; color:#2a2a2a; }
        .modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.75); display:flex; align-items:center; justify-content:center; z-index:999; }
        .modal-box { background:#111; border:1px solid #b4783c33; border-radius:4px; padding:32px; max-width:340px; width:90%; text-align:center; }
        .modal-icon { font-size:32px; margin-bottom:14px; }
        .modal-title { font-family:'Cinzel',serif; font-size:14px; color:#f0e8dc; margin-bottom:8px; }
        .modal-sub { font-size:11px; color:#555; margin-bottom:24px; }
        .modal-btns { display:flex; gap:10px; justify-content:center; }
        .modal-btn { padding:8px 22px; font-family:'Noto Serif JP',serif; font-size:11px; cursor:pointer; border-radius:3px; }
        .mbtn-cancel { background:transparent; border:1px solid #222; color:#555; }
        .mbtn-del    { background:rgba(200,80,80,0.1); border:1px solid rgba(200,80,80,0.4); color:#c97b7b; }
        .mbtn-save   { background:rgba(180,120,60,0.12); border:1px solid #b4783c55; color:#c9a46a; }
        .edit-modal  { text-align:left; max-width:300px; }
        .edit-fields { display:flex; flex-direction:column; gap:14px; }
        .ef-group { display:flex; flex-direction:column; gap:5px; }
        .ef-label { font-size:10px; color:#444; letter-spacing:1.5px; text-transform:uppercase; }
        .ef-input { background:#0a0a0a; border:1px solid #b4783c33; border-radius:2px; padding:8px 12px; font-family:'Noto Serif JP',serif; font-size:12px; color:#c9a46a; outline:none; color-scheme:dark; }
        .date-filter-bar { display:flex; align-items:center; gap:8px; margin-bottom:10px; padding:7px 12px; background:rgba(180,120,60,0.06); border:1px solid #b4783c33; border-radius:3px; font-size:11px; color:#b4783c; }
        .date-filter-bar button { background:transparent; border:none; color:#555; cursor:pointer; font-size:14px; margin-left:auto; }
        .new-res-banner { display:flex; align-items:center; gap:12px; margin-bottom:16px; padding:10px 16px; background:rgba(123,196,123,0.07); border:1px solid rgba(123,196,123,0.3); border-radius:3px; font-size:12px; color:#7bc47b; }
        .new-res-banner button { background:transparent; border:none; color:#3a7a3a; cursor:pointer; margin-left:auto; font-size:14px; }
        .cargando-msg { text-align:center; padding:40px; color:#555; font-size:13px; letter-spacing:1px; }
      `}</style>

      <div className="lr-root">
        <aside className="sidebar">
          <div className="sidebar-logo">
            <span className="kanji">管</span>
            <span className="brand">IDAT Asian Food</span>
            <span className="sub">Panel de Administración</span>
          </div>
          <nav className="sidebar-nav">
            {[
              { icon:"▦", label:"Dashboard", path:"/panel"          },
              { icon:"◈", label:"Pedidos",   path:"/admin/pedidos"  },
              { icon:"⊞", label:"Carta",     path:"/admin/carta"    },
              { icon:"◎", label:"Reservas",  path:"/admin/reservas", active:true },
              { icon:"⊙", label:"Clientes",  path:"/admin/clientes" },
              { icon:"◇", label:"Reportes",  path:"/admin/reportes" },
            ].map(({ icon, label, path, active }) => (
              <div key={label} className={`nav-item${active ? " active" : ""}`} onClick={() => navigate(path)}>
                <span className="nav-icon">{icon}</span>{label}
              </div>
            ))}
          </nav>
          <div className="sidebar-footer">
            <button className="logout-btn" onClick={() => navigate("/")}>Cerrar Sesión</button>
          </div>
        </aside>

        <main className="lr-main">
          <button className="btn-back" onClick={() => navigate("/panel")}>← Volver al Dashboard</button>

          <div className="lr-topbar">
            <div>
              <div className="lr-title">Reservas de Clientes</div>
              <div className="lr-sub">Gestión y seguimiento de reservas recibidas</div>
            </div>
            <div style={{ fontSize:12, color:"#555" }}>
              Hoy <span style={{ display:"block", color:"#b4783c", fontFamily:"'Cinzel',serif" }}>
                {new Date().toLocaleDateString("es-PE", { weekday:"long", day:"numeric", month:"long" })}
              </span>
            </div>
          </div>

          <div className="lr-stats">
            {[
              { key:"todas",      label:"Total recibidas" },
              { key:"confirmada", label:"Confirmadas"     },
              { key:"pendiente",  label:"Pendientes"      },
              { key:"cancelada",  label:"Canceladas"      },
            ].map(({ key, label }) => (
              <div key={key} className={`lr-pill${filtro === key ? " active" : ""}`} onClick={() => setFiltro(key)}>
                <div className="pill-label">{label}</div>
                <div className="pill-value">{totales[key]}</div>
              </div>
            ))}
          </div>

          <div className="lr-toolbar">
            <input className="lr-search" type="text" placeholder="Buscar por nombre, mesa o teléfono…"
              value={busqueda} onChange={e => setBusqueda(e.target.value)} />
            {["todas","confirmada","pendiente","cancelada"].map(f => (
              <button key={f} className={`filter-tab${filtro === f ? " active" : ""}`} onClick={() => setFiltro(f)}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
            <button className={`cal-toggle-btn${showCal ? " active" : ""}`} onClick={() => setShowCal(v => !v)}>
              📅 {showCal ? "Ocultar" : "Ver calendario"}
            </button>
          </div>

          {newCount > 0 && (
            <div className="new-res-banner">
              ✦ {newCount} nueva{newCount > 1 ? "s reservas" : " reserva"} recibida{newCount > 1 ? "s" : ""}
              <button onClick={clearNewCount}>✕</button>
            </div>
          )}

          {selectedDate && (
            <div className="date-filter-bar">
              ◈ Mostrando reservas del <strong style={{ marginLeft:4 }}>{selectedDate}</strong>
              <button onClick={() => setSelectedDate(null)}>✕</button>
            </div>
          )}

          <div className={`lr-outer${showCal ? " cal-visible" : ""}`}>
            {showCal && (
              <Calendar reservas={reservas} calYear={calYear} calMonth={calMonth}
                setCalYear={setCalYear} setCalMonth={setCalMonth}
                selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
            )}

            <div>
              {cargando ? (
                <div className="cargando-msg">Cargando reservas...</div>
              ) : (
                <div className={`lr-layout${selected ? " with-detail" : ""}`}>
                  <div className="lr-table-wrap">
                    <table className="lr-table">
                      <thead>
                        <tr>
                          <th>Cliente</th><th>Fecha</th><th>Hora</th>
                          <th>Mesa</th><th>Personas</th><th>Nota</th>
                          <th>Estado</th><th>Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filtradas.length === 0 ? (
                          <tr className="empty-row"><td colSpan={8}>Sin reservas</td></tr>
                        ) : filtradas.map(r => {
                          const cfg = ESTADO_CFG[r.estado] || ESTADO_CFG.pendiente;
                          return (
                            <tr key={r.id}
                              className={selected?.id === r.id ? "sel-row" : ""}
                              onClick={() => setSelected(selected?.id === r.id ? null : r)}>
                              <td>
                                <div className="guest-name">{r.nombre}</div>
                                <div className="guest-phone">{r.telefono}</div>
                              </td>
                              <td>
                                <div className="fecha-cell">
                                  <span>{r.fecha}</span>
                                  <button className="edit-fecha-btn" onClick={e => { e.stopPropagation(); setEditModal(r); }}>✎ editar</button>
                                </div>
                              </td>
                              <td><span className="hora-val">{r.hora}</span></td>
                              <td>{r.mesa}</td>
                              <td><span className="personas-badge">👥 {r.personas}</span></td>
                              <td>{r.nota ? <span className="nota-tag">{r.nota}</span> : <span style={{ color:"#2a2a2a" }}>—</span>}</td>
                              <td><span className="st-badge" style={{ background:cfg.bg, color:cfg.color }}>{cfg.label}</span></td>
                              <td onClick={e => e.stopPropagation()}>
                                <div className="row-actions">
                                  <button className="act-btn btn-edit" onClick={() => setEditModal(r)}>✎</button>
                                  {r.estado === "pendiente"  && <button className="act-btn btn-ok" onClick={() => doCambiarEstado(r.id,"confirmada")}>✓</button>}
                                  {r.estado !== "cancelada"  && <button className="act-btn btn-no" onClick={() => doCambiarEstado(r.id,"cancelada")}>✕</button>}
                                  {r.estado === "cancelada"  && <button className="act-btn btn-ok" onClick={() => doCambiarEstado(r.id,"pendiente")}>↺</button>}
                                  <button className="act-btn btn-del" onClick={() => setModalDel(r.id)}>🗑</button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {selected && (() => {
                    const cfg = ESTADO_CFG[selected.estado] || ESTADO_CFG.pendiente;
                    const initials = selected.nombre.split(" ").map(w => w[0]).slice(0,2).join("");
                    return (
                      <div className="detail-panel">
                        <div className="detail-header">
                          <div className="detail-title">◈ Detalle</div>
                          <button className="close-btn" onClick={() => setSelected(null)}>✕</button>
                        </div>
                        <div className="detail-avatar">{initials}</div>
                        <div className="detail-name">{selected.nombre}</div>
                        <div className="detail-phone">{selected.telefono}</div>
                        <div className="detail-rows">
                          {[
                            { k:"Fecha",    v: selected.fecha },
                            { k:"Hora",     v: selected.hora, big:true },
                            { k:"Mesa",     v: selected.mesa },
                            { k:"Personas", v: `${selected.personas} comensales` },
                            ...(selected.nota ? [{ k:"Nota", v:selected.nota }] : []),
                          ].map(({ k, v, big }) => (
                            <div className="d-row" key={k}>
                              <span className="d-key">{k}</span>
                              <span className={`d-val${big ? " big" : ""}`}>{v}</span>
                            </div>
                          ))}
                          <div className="d-row">
                            <span className="d-key">Estado</span>
                            <span className="st-badge" style={{ background:cfg.bg, color:cfg.color }}>{cfg.label}</span>
                          </div>
                        </div>
                        <div className="detail-actions">
                          <button className="full-btn full-edit" onClick={() => setEditModal(selected)}>✎ Editar Fecha & Hora</button>
                          {selected.estado === "pendiente"  && <button className="full-btn full-ok"  onClick={() => doCambiarEstado(selected.id,"confirmada")}>✓ Confirmar</button>}
                          {selected.estado !== "cancelada"  && <button className="full-btn full-no"  onClick={() => doCambiarEstado(selected.id,"cancelada")}>✕ Cancelar</button>}
                          {selected.estado === "cancelada"  && <button className="full-btn full-ok"  onClick={() => doCambiarEstado(selected.id,"pendiente")}>↺ Restaurar</button>}
                          <button className="full-btn full-del" onClick={() => setModalDel(selected.id)}>🗑 Eliminar</button>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {modalDel && (
        <div className="modal-overlay" onClick={() => setModalDel(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-icon">⚠</div>
            <div className="modal-title">Eliminar Reserva</div>
            <div className="modal-sub">Esta acción no se puede deshacer.</div>
            <div className="modal-btns">
              <button className="modal-btn mbtn-cancel" onClick={() => setModalDel(null)}>Cancelar</button>
              <button className="modal-btn mbtn-del"    onClick={() => doEliminar(modalDel)}>Eliminar</button>
            </div>
          </div>
        </div>
      )}
      {editModal && <EditDateModal reserva={editModal} onSave={doEditarFecha} onClose={() => setEditModal(null)} />}
    </>
  );
};

export default LoginReservar;
