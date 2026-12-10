import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

/**
 * Convierte una fecha de input HTML (YYYY-MM-DD) al formato que exige la API (DD/MM/YYYY).
 */
export function formatDateToApi(htmlDate) {
  if (!htmlDate) return '';
  const parsed = dayjs(htmlDate, 'YYYY-MM-DD', true);
  return parsed.isValid() ? parsed.format('DD/MM/YYYY') : '';
}

/**
 * Combina una fecha HTML (YYYY-MM-DD) y una hora ("09", "14", etc.)
 * en el formato exacto de cita de la API: "DD/MM/YYYY HH:00:00".
 */
export function buildAppointmentDateTime(htmlDate, hour) {
  if (!htmlDate || !hour) return '';
  const formattedDay = formatDateToApi(htmlDate);
  if (!formattedDay) return '';
  const paddedHour = String(hour).padStart(2, '0');
  return `${formattedDay} ${paddedHour}:00:00`;
}

/**
 * Devuelve la fecha de hoy en formato HTML (YYYY-MM-DD) para valores por defecto en inputs.
 */
export function getTodayHtml() {
  return dayjs().format('YYYY-MM-DD');
}

/**
 * Genera el listado de franjas horarias válidas de la clínica (08:00 a 20:00).
 */
export const CLINIC_HOURS = [
  '08', '09', '10', '11', '12', '13',
  '14', '15', '16', '17', '18', '19', '20'
];