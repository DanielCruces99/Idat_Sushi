// src/Components/ReservarMesa.jsx
import React, { useState } from "react";
import { useReservas, CAPACIDAD_MESA, MESAS_DISPONIBLES } from "./ReservasContext";

// ── Mapa visual de mesas ──────────────────────────────────────────────────────
function MapaMesas({ estadoMesas, mesaSeleccionada, onSeleccionar }) {
  const layout = [
    ["Mesa 1",  "Mesa 2",  "Mesa 3",  "Mesa 4",  "Mesa 5" ],
    ["Mesa 6",  "Mesa 7",  "Mesa 8",  "Mesa 9",  "Mesa 10"],
    ["Mesa 11", "Mesa 12", "Mesa 13", "Mesa 14", "Mesa 15"],
  ];

  const colores = {
    libre:    { bg: "#0f2a1a", border: "#2ecc71", texto: "#2ecc71",  icono: "✦" },
    pendiente:{ bg: "#2a1f0a", border: "#e67e22", texto: "#e67e22",  icono: "⧗" },
    ocupada:  { bg: "#2a0a0a", border: "#c0392b", texto: "#c0392b",  icono: "✖" },
  };

  return (
    <div style={{ marginBottom: 28 }}>
      {/* Leyenda */}
      <div style={{ display:"flex", gap:20, marginBottom:16, justifyContent:"center", flexWrap:"wrap" }}>
        {[["libre","Disponible"],["pendiente","Reserva pendiente"],["ocupada","Ocupada"]].map(([est, label]) => (
          <div key={est} style={{ display:"flex", alignItems:"center", gap:6, fontSize:11, color:"#888", letterSpacing:1 }}>
            <div style={{ width:12, height:12, borderRadius:2, background: colores[est].bg, border:`1px solid ${colores[est].border}` }} />
            {label.toUpperCase()}
          </div>
        ))}
      </div>

      {/* Grid de mesas */}
      {layout.map((fila, fi) => (
        <div key={fi} style={{ display:"flex", gap:10, marginBottom:10, justifyContent:"center", flexWrap:"wrap" }}>
          {fila.map(mesa => {
            const info   = estadoMesas[mesa] || { estado: "libre" };
            const est    = info.estado;
            const col    = colores[est];
            const sel    = mesaSeleccionada === mesa;
            const libre  = est === "libre";

            return (
              <button
                key={mesa}
                type="button"
                disabled={!libre}
                onClick={() => libre && onSeleccionar(mesa)}
                style={{
                  width: 88, height: 76,
                  background: sel ? "rgba(180,120,60,0.25)" : col.bg,
                  border: `1.5px solid ${sel ? "#b4783c" : col.border}`,
                  borderRadius: 6,
                  cursor: libre ? "pointer" : "not-allowed",
                  display:"flex", flexDirection:"column",
                  alignItems:"center", justifyContent:"center", gap:4,
                  transition:"all 0.18s",
                  transform: sel ? "scale(1.07)" : "scale(1)",
                  boxShadow: sel ? "0 0 16px rgba(180,120,60,0.4)" : "none",
                  opacity: libre ? 1 : 0.7,
                  position:"relative",
                }}
              >
                {sel && (
                  <div style={{
                    position:"absolute", top:-7, left:"50%", transform:"translateX(-50%)",
                    background:"#b4783c", borderRadius:10, padding:"1px 8px",
                    fontSize:9, color:"#fff", letterSpacing:1, whiteSpace:"nowrap",
                  }}>ELEGIDA</div>
                )}
                <span style={{ fontSize:15, color: sel ? "#b4783c" : col.texto }}>{col.icono}</span>
                <span style={{ fontSize:10, color: sel ? "#f0e8dc" : col.texto, fontFamily:"'Cinzel',serif", letterSpacing:0.5 }}>
                  {mesa}
                </span>
                <span style={{ fontSize:9, color:"#555" }}>
                  {CAPACIDAD_MESA[mesa]}p
                  {info.reserva ? ` · ${info.reserva.nombre.split(" ")[0]}` : ""}
                </span>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

// ── Componente principal ──────────────────────────────────────────────────────
export const ReservarMesa = () => {
  const { agregarReserva, calcularEstadoMesas, mesaDisponible } = useReservas();

  const [paso, setPaso] = useState(1); // 1=datos, 2=elegir mesa, 3=confirmado
  const [form, setForm] = useState({
    nombre:"", telefono:"", fecha:"", hora:"",
    personas:"2", ocasion:"", notas:"",
  });
  const [mesaSeleccionada, setMesaSeleccionada] = useState(null);
  const [loading,  setLoading]  = useState(false);
  const [nuevaRes, setNuevaRes] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleContinuar = (e) => {
    e.preventDefault();
    setMesaSeleccionada(null);
    setPaso(2);
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      const res = agregarReserva({ ...form, mesaElegida: mesaSeleccionada });
      setNuevaRes(res);
      setLoading(false);
      setPaso(3);
    }, 900);
  };

  const handleNueva = () => {
    setPaso(1);
    setNuevaRes(null);
    setMesaSeleccionada(null);
    setForm({ nombre:"", telefono:"", fecha:"", hora:"", personas:"2", ocasion:"", notas:"" });
  };

  const hoy = new Date().toISOString().split("T")[0];
  const estadoMesas = (paso === 2 && form.fecha && form.hora)
    ? calcularEstadoMesas(form.fecha, form.hora)
    : {};

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;700&family=Cinzel:wght@400;600&display=swap');

        .rm-wrapper {
          min-height: 100vh;
          background-color: #080808;
          background-image: radial-gradient(ellipse at 30% 40%, rgba(180,120,60,0.05) 0%, transparent 60%);
          font-family: 'Noto Serif JP', serif;
          display: flex; align-items: center; justify-content: center;
          padding: 60px 20px;
        }
        .rm-container { width: 100%; max-width: 620px; }
        .rm-header    { text-align: center; margin-bottom: 36px; }
        .rm-kanji     { font-size: 36px; color: #b4783c; display: block; margin-bottom: 8px; }
        .rm-title     { font-family: 'Cinzel', serif; font-size: 24px; color: #f0e8dc; letter-spacing: 2px; margin-bottom: 8px; }
        .rm-sub       { font-size: 12px; color: #555; letter-spacing: 1px; }
        .rm-divider   { height: 1px; background: linear-gradient(to right, transparent, #b4783c, transparent); margin: 20px 0 32px; }

        .rm-steps { display:flex; justify-content:center; gap:0; margin-bottom:28px; }
        .rm-step  { display:flex; align-items:center; gap:8px; font-size:11px; letter-spacing:1.5px; color:#333; text-transform:uppercase; }
        .rm-step.active { color:#b4783c; }
        .rm-step.done   { color:#2ecc71; }
        .rm-step-num {
          width:24px; height:24px; border-radius:50%; border:1px solid currentColor;
          display:flex; align-items:center; justify-content:center; font-size:10px;
          font-family:'Cinzel',serif;
        }
        .rm-step-line { width:40px; height:1px; background:#222; margin: 0 6px; }

        .rm-card { background: #0f0f0f; border: 1px solid #b4783c22; border-radius: 4px; padding: 36px; }
        .rm-card::before {
          content: ''; display: block; height: 2px; background: #b4783c;
          margin: -36px -36px 32px; border-radius: 4px 4px 0 0; opacity: 0.7;
        }

        .rm-grid  { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
        .rm-field { display: flex; flex-direction: column; gap: 6px; }
        .rm-field.full { grid-column: 1 / -1; }
        .rm-label { font-size: 10px; color: #c9a46a; letter-spacing: 2px; text-transform: uppercase; }

        .rm-input, .rm-select, .rm-textarea {
          background: #1a1a1a; border: 1px solid #2a2a2a; border-radius: 3px;
          color: #f0e8dc; font-family: 'Noto Serif JP', serif; font-size: 13px;
          padding: 11px 14px; transition: border-color 0.2s; outline: none; width: 100%;
          color-scheme: dark; box-sizing: border-box;
        }
        .rm-input:focus, .rm-select:focus, .rm-textarea:focus { border-color: #b4783c; }
        .rm-input::placeholder, .rm-textarea::placeholder { color: #333; }
        .rm-select option { background: #1a1a1a; }
        .rm-textarea { resize: vertical; min-height: 80px; }

        .personas-grid { display: flex; gap: 8px; flex-wrap: wrap; }
        .personas-btn {
          width: 42px; height: 42px; background: #1a1a1a; border: 1px solid #2a2a2a;
          border-radius: 3px; color: #666; font-family: 'Noto Serif JP', serif;
          font-size: 13px; cursor: pointer; transition: all 0.2s;
        }
        .personas-btn.active  { background: rgba(180,120,60,0.15); border-color: #b4783c; color: #b4783c; }
        .personas-btn:hover:not(.active) { border-color: #444; color: #999; }

        .rm-submit {
          width: 100%; margin-top: 24px; padding: 14px; background: #b4783c;
          border: none; border-radius: 3px; color: #fff; font-family: 'Cinzel', serif;
          font-size: 13px; letter-spacing: 2px; cursor: pointer; transition: background 0.2s, opacity 0.2s;
        }
        .rm-submit:hover:not(:disabled) { background: #c9894d; }
        .rm-submit:disabled { opacity: 0.6; cursor: not-allowed; }

        .rm-back-btn {
          width:100%; margin-top:10px; padding:11px; background:transparent;
          border:1px solid #2a2a2a; border-radius:3px; color:#555;
          font-family:'Noto Serif JP',serif; font-size:12px; cursor:pointer;
          transition:all 0.2s; letter-spacing:1px;
        }
        .rm-back-btn:hover { border-color:#b4783c44; color:#888; }

        .rm-aviso {
          background: rgba(180,120,60,0.06); border:1px solid #b4783c22;
          border-radius:3px; padding:12px 16px; margin-bottom:20px;
          font-size:11px; color:#888; text-align:center; letter-spacing:0.5px; line-height:1.7;
        }
        .rm-aviso strong { color:#b4783c; }

        /* SUCCESS */
        .rm-success       { text-align: center; padding: 20px 0; }
        .rm-success-icon  { font-size: 48px; display: block; margin-bottom: 16px; }
        .rm-success-title { font-family: 'Cinzel', serif; font-size: 20px; color: #f0e8dc; margin-bottom: 10px; letter-spacing: 1px; }
        .rm-success-sub   { font-size: 13px; color: #777; margin-bottom: 8px; line-height: 1.7; }

        .rm-mesa-asignada {
          background: rgba(180,120,60,0.08); border: 1px solid #b4783c33;
          border-radius: 3px; padding: 12px 16px; margin: 14px 0;
          font-size: 12px; color: #b4783c; text-align: center; letter-spacing: 0.5px;
        }
        .rm-mesa-asignada strong {
          font-family: 'Cinzel', serif; font-size: 18px; display: block;
          margin-top: 4px; color: #c9a46a;
        }

        .rm-success-detail { background: #1a1a1a; border: 1px solid #b4783c22; border-radius: 3px; padding: 16px; margin: 16px 0; text-align: left; }
        .rm-detail-row     { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid #b4783c11; font-size: 12px; }
        .rm-detail-row:last-child { border-bottom: none; }
        .rm-detail-label   { color: #555; letter-spacing: 1px; }
        .rm-detail-value   { color: #c9a46a; }

        .rm-nueva-btn {
          width: 100%; padding: 12px; background: transparent; border: 1px solid #b4783c44;
          border-radius: 3px; color: #b4783c; font-family: 'Noto Serif JP', serif;
          font-size: 13px; cursor: pointer; transition: all 0.2s; margin-top: 8px;
        }
        .rm-nueva-btn:hover { background: rgba(180,120,60,0.08); border-color: #b4783c; }
        .rm-footer { text-align: center; margin-top: 20px; font-size: 11px; color: #333; letter-spacing: 1px; }
      `}</style>

      <div className="rm-wrapper">
        <div className="rm-container">

          <div className="rm-header">
            <span className="rm-kanji">席</span>
            <h1 className="rm-title">Reservar Mesa</h1>
            <p className="rm-sub">Reserva en línea · Confirmación inmediata</p>
          </div>

          {/* Pasos */}
          <div className="rm-steps">
            <div className={`rm-step ${paso >= 1 ? (paso > 1 ? "done" : "active") : ""}`}>
              <div className="rm-step-num">{paso > 1 ? "✓" : "1"}</div>
              <span>Tus datos</span>
            </div>
            <div className="rm-step-line" />
            <div className={`rm-step ${paso >= 2 ? (paso > 2 ? "done" : "active") : ""}`}>
              <div className="rm-step-num">{paso > 2 ? "✓" : "2"}</div>
              <span>Elegir mesa</span>
            </div>
            <div className="rm-step-line" />
            <div className={`rm-step ${paso === 3 ? "done" : ""}`}>
              <div className="rm-step-num">{paso === 3 ? "✓" : "3"}</div>
              <span>Confirmado</span>
            </div>
          </div>

          <div className="rm-divider" />

          <div className="rm-card">

            {/* ── PASO 1: Datos ── */}
            {paso === 1 && (
              <form onSubmit={handleContinuar}>
                <div className="rm-grid">
                  <div className="rm-field">
                    <label className="rm-label">Nombre</label>
                    <input className="rm-input" name="nombre" placeholder="Tu nombre"
                      value={form.nombre} onChange={handleChange} required />
                  </div>
                  <div className="rm-field">
                    <label className="rm-label">Teléfono</label>
                    <input className="rm-input" name="telefono" type="tel" placeholder="999 999 999"
                      value={form.telefono} onChange={handleChange} required />
                  </div>
                  <div className="rm-field">
                    <label className="rm-label">Fecha</label>
                    <input className="rm-input" name="fecha" type="date" min={hoy}
                      value={form.fecha} onChange={handleChange} required />
                  </div>
                  <div className="rm-field">
                    <label className="rm-label">Hora</label>
                    <select className="rm-select" name="hora" value={form.hora} onChange={handleChange} required>
                      <option value="">Seleccionar</option>
                      {["12:00","12:30","13:00","13:30","14:00","14:30",
                        "19:00","19:30","20:00","20:30","21:00","21:30"].map(h => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>
                  </div>
                  <div className="rm-field full">
                    <label className="rm-label">Número de Personas</label>
                    <div className="personas-grid">
                      {["1","2","3","4","5","6","7","8+"].map(n => (
                        <button key={n} type="button"
                          className={`personas-btn${form.personas === n ? " active" : ""}`}
                          onClick={() => setForm({ ...form, personas: n })}>
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="rm-field full">
                    <label className="rm-label">Ocasión (opcional)</label>
                    <select className="rm-select" name="ocasion" value={form.ocasion} onChange={handleChange}>
                      <option value="">Sin ocasión especial</option>
                      <option>Cumpleaños</option>
                      <option>Aniversario</option>
                      <option>Reunión de negocios</option>
                      <option>Cena romántica</option>
                      <option>Celebración familiar</option>
                      <option>Otro</option>
                    </select>
                  </div>
                  <div className="rm-field full">
                    <label className="rm-label">Notas adicionales (opcional)</label>
                    <textarea className="rm-textarea" name="notas"
                      placeholder="Alergias, preferencias de mesa, solicitudes especiales..."
                      value={form.notas} onChange={handleChange} />
                  </div>
                </div>
                <button className="rm-submit" type="submit">
                  VER MESAS DISPONIBLES →
                </button>
              </form>
            )}

            {/* ── PASO 2: Elegir mesa ── */}
            {paso === 2 && (
              <div>
                <div className="rm-aviso">
                  Mesas para el <strong>{form.fecha}</strong> a las <strong>{form.hora}</strong>.
                  <br />Selecciona una mesa disponible <strong style={{color:"#2ecc71"}}>verde</strong> para continuar.
                </div>

                <MapaMesas
                  estadoMesas={estadoMesas}
                  mesaSeleccionada={mesaSeleccionada}
                  onSeleccionar={setMesaSeleccionada}
                />

                {mesaSeleccionada && (
                  <div style={{
                    background:"rgba(180,120,60,0.08)", border:"1px solid #b4783c33",
                    borderRadius:3, padding:"10px 16px", marginBottom:16,
                    fontSize:12, color:"#c9a46a", textAlign:"center", letterSpacing:0.5,
                  }}>
                    Has elegido <strong style={{fontFamily:"'Cinzel',serif", fontSize:15}}>{mesaSeleccionada}</strong>
                    {" · "}Capacidad: {CAPACIDAD_MESA[mesaSeleccionada]} personas
                  </div>
                )}

                <button
                  className="rm-submit"
                  disabled={!mesaSeleccionada || loading}
                  onClick={handleSubmit}
                >
                  {loading ? "Confirmando..." : "CONFIRMAR RESERVA"}
                </button>
                <button className="rm-back-btn" onClick={() => setPaso(1)}>
                  ← Volver a mis datos
                </button>
              </div>
            )}

            {/* ── PASO 3: Éxito ── */}
            {paso === 3 && (
              <div className="rm-success">
                <span className="rm-success-icon">✅</span>
                <h2 className="rm-success-title">¡Reserva Confirmada!</h2>
                <p className="rm-success-sub">
                  Te esperamos. Si necesitas cancelar o modificar,<br />
                  contáctanos con anticipación.
                </p>

                {nuevaRes && (
                  <div className="rm-mesa-asignada">
                    Mesa asignada
                    <strong>{nuevaRes.mesa}</strong>
                  </div>
                )}

                <div className="rm-success-detail">
                  {[
                    ["Nombre",   form.nombre],
                    ["Teléfono", form.telefono],
                    ["Fecha",    form.fecha],
                    ["Hora",     form.hora],
                    ["Personas", form.personas],
                    ...(form.ocasion ? [["Ocasión", form.ocasion]] : []),
                    ...(form.notas   ? [["Notas",   form.notas  ]] : []),
                  ].map(([label, value]) => (
                    <div className="rm-detail-row" key={label}>
                      <span className="rm-detail-label">{label}</span>
                      <span className="rm-detail-value">{value}</span>
                    </div>
                  ))}
                </div>

                <button className="rm-nueva-btn" onClick={handleNueva}>
                  Hacer otra reserva
                </button>
              </div>
            )}

          </div>

          <p className="rm-footer">© {new Date().getFullYear()} Mi Restaurante</p>
        </div>
      </div>
    </>
  );
};


export default ReservarMesa;
