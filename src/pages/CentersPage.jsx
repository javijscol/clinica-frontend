import { useState } from 'react';
import { Building2, MapPin, Phone, PlusCircle } from 'lucide-react';
import { createCenter } from '../services/centerService';
import { showSuccess, showError } from '../utils/alertUtils';

export default function CentersPage({ centers, onCenterCreated }) {
  const [form, setForm] = useState({ name: '', address: '', phone: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createCenter(form);
      await showSuccess('Centro creado', `Se ha añadido "${form.name}" correctamente`);
      setForm({ name: '', address: '', phone: '' });
      onCenterCreated();
    } catch (err) {
      showError('No se pudo crear el centro', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid-2">
      {/* Formulario de creación (POST /centers) */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <PlusCircle size={22} color="#0284c7" />
          <h3>Registrar Nuevo Centro</h3>
        </div>
        <p style={{ color: 'var(--muted)', fontSize: '0.88rem', marginBottom: '1rem' }}>
          Añade una clínica a la red sanitaria mediante <code>POST /centers</code>.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre del centro *</label>
            <input
              type="text"
              required
              placeholder="Ej. Centro Médico Madrid Centro"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Dirección *</label>
            <input
              type="text"
              required
              placeholder="Ej. Calle Gran Vía, 1, Madrid"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Teléfono (opcional)</label>
            <input
              type="tel"
              placeholder="Ej. 910000000"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            <Building2 size={18} />
            {loading ? 'Guardando...' : 'Guardar centro médico'}
          </button>
        </form>
      </div>

      {/* Listado de centros (GET /centers) */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3>Centros Disponibles</h3>
          <span className="badge badge-blue">GET /centers ({centers.length})</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {centers.length === 0 ? (
            <p style={{ color: 'var(--muted)' }}>No hay centros registrados todavía.</p>
          ) : (
            centers.map((center) => (
              <div
                key={center.name}
                style={{
                  padding: '1rem',
                  border: '1px solid var(--border)',
                  borderRadius: '10px',
                  background: '#f8fafc',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                  <Building2 size={18} color="#0284c7" />
                  <span>{center.name}</span>
                </div>
                <p style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', color: 'var(--muted)' }}>
                  <MapPin size={15} />
                  {center.address}
                </p>
                {center.phone && (
                  <p style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', color: 'var(--muted)', marginTop: '0.25rem' }}>
                    <Phone size={15} />
                    {center.phone}
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}