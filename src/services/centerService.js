import { apiRequest } from './apiClient';

/** * GET /centers - Obtiene el listado completo de centros médicos disponibles. */
export async function getCenters() {
  return apiRequest('/centers', {
    method: 'GET',
    auth: true,
  });
}

/** * POST /centers - Crea un nuevo centro médico. */

export async function createCenter({ name, address, phone }) {
  return apiRequest('/centers', {
    method: 'POST',
    body: { name, address, phone },
    auth: true,
  });
}