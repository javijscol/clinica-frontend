import { apiRequest } from './apiClient';

/**
 * GET /profile - Obtiene los datos del perfil del usuario autenticado.
 */
export async function getUserProfile() {
  return apiRequest('/profile', {
    method: 'GET',
    auth: true,
  });
}