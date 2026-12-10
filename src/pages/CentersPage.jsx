import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { createCenter } from '../services/centerService';
import { showSuccess, showError } from '../utils/alertUtils';

export default function CentersPage({ centers, onCenterCreated }) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await createCenter({ name, address, phone });
      await showSuccess('Centro añadido');
      setName('');
      setAddress('');
      setPhone('');
      onCenterCreated();
    } catch (err) {
      showError('Error al crear centro', err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid-2">
      <div className="card">
        <h3>Nuevo centro</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre *</label>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Dirección *</label>
            <input type="text" required value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Teléfono</label>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            <Building2 size={16} />
            {loading ? 'Guardando...' : 'Añadir centro'}
          </button>
        </form>
      </div>

      <div className="card">
        <h3>Listado de centros ({centers.length})</h3>
        {centers.map((c) => (
          <div key={c.name} className="center-item">
            <strong>{c.name}</strong>
            <p style={{ fontSize: '13px', color: '#555', marginTop: '4px' }}>{c.address}</p>
            {c.phone && <p style={{ fontSize: '13px', color: '#555' }}>Tel: {c.phone}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}