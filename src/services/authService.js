import { apiRequest, setToken, removeToken } from './apiClient';

/**
 * POST /login - Inicia sesión y guarda el JWT en localStorage.
 */
export async function loginUser(username, password) {
  const data = await apiRequest('/login', {
    method: 'POST',
    body: { username, password },
    auth: false,
  });

  if (data.access_token) {
    setToken(data.access_token);
  }

  return data;
}

/**
 * POST /register - Registra un nuevo usuario en la clínica.
 */
export async function registerUser(userData) {
  return apiRequest('/register', {
    method: 'POST',
    body: userData,
    auth: false,
  });
}

export function logoutUser() {
  removeToken();
}