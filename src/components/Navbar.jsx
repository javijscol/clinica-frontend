import { Calendar, Building2, User, LogOut, HeartPulse } from 'lucide-react';

export default function Navbar({ activeTab, onSelectTab, username, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar-content">
        <div className="navbar-brand">
          <HeartPulse size={22} />
          <span>Gestión Clínica</span>
        </div>

        <nav className="navbar-links">
          <button
            className={`nav-btn ${activeTab === 'citas' ? 'active' : ''}`}
            onClick={() => onSelectTab('citas')}
          >
            <Calendar size={16} />
            Citas
          </button>

          <button
            className={`nav-btn ${activeTab === 'centros' ? 'active' : ''}`}
            onClick={() => onSelectTab('centros')}
          >
            <Building2 size={16} />
            Centros
          </button>

          <button
            className={`nav-btn ${activeTab === 'perfil' ? 'active' : ''}`}
            onClick={() => onSelectTab('perfil')}
          >
            <User size={16} />
            Perfil
          </button>
        </nav>

        <div className="navbar-links" style={{ alignItems: 'center' }}>
          <span style={{ fontSize: '14px' }}>{username}</span>
          <button onClick={onLogout} className="btn btn-danger">
            <LogOut size={15} />
            Salir
          </button>
        </div>
      </div>
    </header>
  );
}