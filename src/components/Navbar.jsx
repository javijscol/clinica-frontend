import { Calendar, Building2, User, LogOut, Activity } from 'lucide-react';

export default function Navbar({ activeTab, onSelectTab, username, onLogout }) {
  const navItems = [
    { id: 'citas', label: 'Citas y Agenda', icon: Calendar },
    { id: 'centros', label: 'Centros Médicos', icon: Building2 },
    { id: 'perfil', label: 'Mi Perfil', icon: User },
  ];

  return (
    <header style={{ background: '#0f172a', color: '#fff', padding: '0.85rem 1rem' }}>
      <div
        className="container"
        style={{
          padding: 0,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 700, fontSize: '1.15rem' }}>
          <Activity size={24} color="#38bdf8" />
          <span>Clínica Salud DAW</span>
        </div>

        <nav style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {navItems.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => onSelectTab(id)}
                className="btn"
                style={{
                  background: isActive ? '#0284c7' : 'transparent',
                  color: '#fff',
                  border: isActive ? 'none' : '1px solid #334155',
                }}
              >
                <Icon size={17} />
                {label}
              </button>
            );
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '0.88rem', color: '#cbd5e1' }}>
            Hola, <strong>{username || 'Usuario'}</strong>
          </span>
          <button onClick={onLogout} className="btn btn-danger" style={{ padding: '0.45rem 0.8rem' }}>
            <LogOut size={16} />
            Salir
          </button>
        </div>
      </div>
    </header>
  );
}