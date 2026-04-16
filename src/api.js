// src/api.js
// Configuración base para conectar React con el backend Laravel

const BASE_URL = 'http://localhost:8000/api';

/**
 * Función principal para hacer peticiones a la API
 * Equivalente a fetch() pero con configuración predefinida
 */
export async function apiFetch(endpoint, options = {}) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    credentials: 'include',   // envía la cookie de sesión del admin
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({
      message: `Error ${res.status}`,
    }));
    throw new Error(error.message || `Error ${res.status}`);
  }

  return res.json();
}

// ── Métodos de conveniencia ──────────────────────────────────────────────────

export const api = {
  // GET
  get: (endpoint) =>
    apiFetch(endpoint),

  // POST
  post: (endpoint, body) =>
    apiFetch(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  // PATCH
  patch: (endpoint, body) =>
    apiFetch(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(body),
    }),

  // DELETE
  delete: (endpoint) =>
    apiFetch(endpoint, { method: 'DELETE' }),
};
