import { useState, useEffect } from 'react';
import { CalendarPlus, Trash2 } from 'lucide-react';
import {
  createAppointment,
  getAppointmentsByDay,
  cancelAppointment,
} from '../services/appointmentService';
import {
  CLINIC_HOURS,
  buildAppointmentDateTime,
  formatDateToApi,
  getTodayHtml,
} from '../utils/dateUtils';
import { showSuccess, showError, confirmAction } from '../utils/alertUtils';
import AppointmentsChart from '../components/AppointmentsChart';

export default function AppointmentsPage({
  centers,
  myAppointments,
  allAppointments,
  onAppointmentsChanged,
}) {
  const [center, setCenter] = useState('');
  const [date, setDate] = useState(getTodayHtml());
  const [hour, setHour] = useState('09');
  const [dayList, setDayList] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!center && centers.length > 0) {
      setCenter(centers[0].name);
    }
  }, [centers, center]);

  useEffect(() => {
    async function loadDay() {
      const apiDay = formatDateToApi(date);
      if (!apiDay) return;
      try {
        const res = await getAppointmentsByDay(apiDay);
        setDayList(res);
      } catch {
        setDayList([]);
      }
    }
    loadDay();
  }, [date, allAppointments]);

  const busyHours = dayList
    .filter((item) => item.center === center)
    .map((item) => item.date.split(' ')[1]?.slice(0, 2));

  async function handleCreate(e) {
    e.preventDefault();
    const fullDate = buildAppointmentDateTime(date, hour);
    if (!center || !fullDate) return;

    setLoading(true);
    try {
      await createAppointment({ center, date: fullDate });
      await showSuccess('Cita guardada', `${center} - ${fullDate}`);
      onAppointmentsChanged();
    } catch (err) {
      showError('No se pudo reservar', err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(appt) {
    const ok = await confirmAction('Cancelar cita', `¿Seguro que quieres anular la cita del ${appt.date}?`);
    if (!ok) return;

    try {
      await cancelAppointment({ center: appt.center, date: appt.date });
      await showSuccess('Cita cancelada');
      onAppointmentsChanged();
    } catch (err) {
      showError('Error al cancelar', err.message);
    }
  }

  return (
    <div>
      <div className="grid-2">
        <div className="card">
          <h3>Pedir cita</h3>
          <form onSubmit={handleCreate}>
            <div className="form-group">
              <label>Centro médico</label>
              <select value={center} onChange={(e) => setCenter(e.target.value)} required>
                {centers.map((c) => (
                  <option key={c.name} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Día</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Hora</label>
              <select value={hour} onChange={(e) => setHour(e.target.value)} required>
                {CLINIC_HOURS.map((h) => {
                  const ocupada = busyHours.includes(h);
                  return (
                    <option key={h} value={h} disabled={ocupada}>
                      {h}:00 {ocupada ? '(Ocupada)' : ''}
                    </option>
                  );
                })}
              </select>
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              <CalendarPlus size={16} />
              {loading ? 'Guardando...' : 'Reservar cita'}
            </button>
          </form>
        </div>

        <div className="card">
          <h3>Citas del día {formatDateToApi(date)}</h3>
          {dayList.length === 0 ? (
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>
              No hay citas ocupadas para esta fecha.
            </p>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
              {dayList.map((d, i) => (
                <span key={i} className="tag tag-red">
                  {d.date.split(' ')[1]?.slice(0, 5)} - {d.center}
                </span>
              ))}
            </div>
          )}

          <AppointmentsChart centers={centers} allAppointments={allAppointments} />
        </div>
      </div>

      <div className="card">
        <h3>Mis citas ({myAppointments.length})</h3>
        {myAppointments.length === 0 ? (
          <p style={{ fontSize: '14px', color: '#666' }}>Aún no tienes citas reservadas.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Centro</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {myAppointments.map((appt) => (
                <tr key={`${appt.center}-${appt.date}`}>
                  <td>{appt.date}</td>
                  <td>{appt.center}</td>
                  <td>
                    <button onClick={() => handleDelete(appt)} className="btn btn-danger">
                      <Trash2 size={14} />
                      Cancelar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card">
        <h3>Todas las citas activas ({allAppointments.length})</h3>
        <table>
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Fecha</th>
              <th>Centro</th>
            </tr>
          </thead>
          <tbody>
            {allAppointments.map((appt, idx) => (
              <tr key={idx}>
                <td><span className="tag tag-blue">{appt.username}</span></td>
                <td>{appt.date}</td>
                <td>{appt.center}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}