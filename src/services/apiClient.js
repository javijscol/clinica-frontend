const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
const TOKEN_STORAGE_KEY = 'clinica_jwt_token';

export function getToken() {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setToken(token) {
  localStorage.setItem(TOKEN_STORAGE_KEY, token);
}

export function removeToken() {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
}

/**
 * Función genérica para realizar peticiones HTTP contra la API de Flask.
 * @param {string} endpoint - Ruta relativa (ej. '/login', '/centers')
 * @param {object} options - Configuración de fetch (method, body, auth)
 */
export async function apiRequest(endpoint, { method = 'GET', body = null, auth = true } = {}) {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (auth) {
    const token = getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const config = {
    method,
    headers,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  } catch {
    throw new Error('No se puede conectar con el servidor. Comprueba que Docker está ejecutándose.');
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const serverMessage = data.error || data.msg || `Error HTTP ${response.status}`;
    throw new Error(serverMessage);
  }

  return data;
}