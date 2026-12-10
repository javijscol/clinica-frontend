import { User, Mail, Phone, Calendar, ShieldCheck } from 'lucide-react';

export default function ProfilePage({ profile }) {
  if (!profile) {
    return <div className="card">Cargando datos del perfil (GET /profile)...</div>;
  }

  const fields = [
    { icon: ShieldCheck, label: 'Nombre de usuario', value: profile.username },
    { icon: User, label: 'Nombre completo', value: `${profile.name || ''} ${profile.lastname || ''}`.trim() || 'No especificado' },
    { icon: Mail, label: 'Correo electrónico', value: profile.email || 'No especificado' },
    { icon: Phone, label: 'Teléfono', value: profile.phone || 'No especificado' },
    { icon: Calendar, label: 'Fecha de nacimiento', value: profile.date || 'No especificada' },
  ];

  return (
    <div className="card" style={{ maxWidth: '640px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <div style={{ padding: '0.75rem', borderRadius: '12px', background: '#e0f2fe' }}>
          <User size={28} color="#0284c7" />
        </div>
        <div>
          <h3>Mi Perfil de Usuario</h3>
          <span className="badge badge-blue">Endpoint: GET /profile</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {fields.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.85rem 1rem',
              background: '#f8fafc',
              borderRadius: '8px',
              border: '1px solid var(--border)',
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--muted)', fontSize: '0.9rem' }}>
              <Icon size={17} color="#0284c7" />
              {label}
            </span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}