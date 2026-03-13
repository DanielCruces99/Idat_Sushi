import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; //Se agrego esta linea
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123";

export default function Login()
 {
  const navigate = useNavigate(); //Se agrego esta linea
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    setTimeout(() => { //si las credenciales son correctas, se navega a la página de panel
      if (email === ADMIN_USER && password === ADMIN_PASS) {
        navigate("/panel"); // redirige a la ruta /panel definida en App.js
      } else {
        setError("Credenciales incorrectas. Inténtalo de nuevo.");
      }
      setLoading(false);
    }, 900);
  };

  
  return (
    <>
      <div style={styles.wrapper}>
        <div style={styles.card}>
          <div style={styles.brushStroke} />

          <h1 style={styles.title}>Mi Restaurante</h1>
          <p style={styles.subtitle}>Panel de Administración</p>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Usuario</label>
              <input
                style={styles.input}
                type="text"
                placeholder="admin"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>Contraseña</label>
              <div style={{ position: "relative" }}>
                <input
                  style={styles.input}
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  style={styles.eyeBtn}
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass ? "🙈" : "👁"}
                </button>
              </div>
            </div>

            {error && <div style={styles.errorBox}>{error}</div>}

            <button style={styles.submitBtn} type="submit" disabled={loading}>
              {loading ? "Verificando..." : "Iniciar Sesión"}
            </button>
          </form>

          <p style={styles.footer}>
            © {new Date().getFullYear()} Mi Restaurante
          </p>
        </div>
      </div>
    </>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    backgroundColor: "#080808",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Arial",
  },
  card: {
    width: "100%",
    maxWidth: 400,
    background: "#0f0f0f",
    border: "1px solid #b4783c33",
    borderRadius: 6,
    padding: 40,
    boxShadow: "0 20px 60px rgba(0,0,0,0.7)",
  },
  brushStroke: {
    height: 2,
    background: "#b4783c",
    marginBottom: 20,
  },
  title: {
    textAlign: "center",
    color: "#f0e8dc",
    marginBottom: 5,
  },
  subtitle: {
    textAlign: "center",
    color: "#b4783c",
    marginBottom: 25,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    color: "#c9a46a",
    fontSize: 12,
    marginBottom: 5,
  },
  input: {
    padding: 12,
    background: "#1a1a1a",
    border: "1px solid #333",
    color: "#fff",
    borderRadius: 4,
  },
  submitBtn: {
    marginTop: 10,
    padding: 12,
    background: "#b4783c",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    borderRadius: 4,
  },
  eyeBtn: {
    position: "absolute",
    right: 10,
    top: 8,
    background: "none",
    border: "none",
    cursor: "pointer",
  },
  errorBox: {
    color: "#ff6b6b",
    fontSize: 14,
  },
  footer: {
    textAlign: "center",
    color: "#777",
    marginTop: 20,
    fontSize: 12,
  },
  welcomeTitle: {
    textAlign: "center",
    color: "#f0e8dc",
  },
  welcomeSub: {
    textAlign: "center",
    color: "#b4783c",
    marginBottom: 20,
  },
  kanji: {
    textAlign: "center",
    fontSize: 50,
    color: "#b4783c",
  },
  logoutBtn: {
    width: "100%",
    padding: 12,
    background: "transparent",
    border: "1px solid #b4783c",
    color: "#b4783c",
    cursor: "pointer",
  },
};