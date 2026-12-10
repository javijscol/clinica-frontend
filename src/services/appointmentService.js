import { apiRequest } from './apiClient';

/**
 * POST /date/create - Reserva una nueva cita médica.
 */
export async function createAppointment({ center, date }) {
  return apiRequest('/date/create', {
    method: 'POST',
    body: { center, date },
    auth: true,
  });
}

/**
 * POST /date/getByDay - Consulta todas las citas activas de un día (DD/MM/YYYY).
 */
export async function getAppointmentsByDay(day) {
  return apiRequest('/date/getByDay', {
    method: 'POST',
    body: { day },
    auth: true,
  });
}

/**
 * GET /date/getByUser - Obtiene las citas activas del usuario logueado.
 */
export async function getMyAppointments() {
  return apiRequest('/date/getByUser', {
    method: 'GET',
    auth: true,
  });
}

/**
 * POST /date/delete - Cancela (soft delete) una cita del usuario actual.
 */
export async function cancelAppointment({ center, date }) {
  return apiRequest('/date/delete', {
    method: 'POST',
    body: { center, date },
    auth: true,
  });
}

/**
 * GET /dates - Obtiene todas las citas activas de la clínica.
 */
export async function getAllAppointments() {
  return apiRequest('/dates', {
    method: 'GET',
    auth: true,
  });
}