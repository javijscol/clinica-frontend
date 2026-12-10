import { useState } from 'react';
import { Activity, LogIn, UserPlus } from 'lucide-react';
import { loginUser, registerUser } from '../services/authService';
import { formatDateToApi } from '../utils/dateUtils';
import { showSuccess, showError } from '../utils/alertUtils';

export default function AuthPage({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);

  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    username: '',
    password: '',
    name: '',
    lastname: '',
    email: '',
    phone: '',
    date: '',
  });

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await loginUser(loginForm.username, loginForm.password);
      await showSuccess('¡Bienvenido!', 'Sesión iniciada correctamente');
      onLoginSuccess();
    } catch (err) {
      showError('Error al iniciar sesión', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...registerForm,
        date: formatDateToApi(registerForm.date),
      };
      await registerUser(payload);
      await showSuccess('Usuario registrado', 'Ahora puedes iniciar sesión con tu cuenta');
      setLoginForm({ username: registerForm.username, password: registerForm.password });
      setIsRegister(false);
    } catch (err) {
      showError('Error en el registro', err.message);
    } finally {
      setLoading(false);
    }
  };

  const fillAdminDemo = () => {
    setLoginForm({ username: 'admin', password: 'admin123' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: '460px' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ display: 'inline-flex', padding: '0.75rem', borderRadius: '50%', background: '#e0f2fe', marginBottom: '0.5rem' }}>
            <Activity size={32} color="#0284c7" />
          </div>
          <h2>Clínica Salud DAW</h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
            {isRegister ? 'Crea una cuenta de paciente (POST /register)' : 'Accede al portal de citas (POST /login)'}
          </p>
        </div>

        {!isRegister ? (
          <form onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label>Usuario</label>
              <input
                type="text"
                required
                placeholder="Ej. admin"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Contraseña</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              <LogIn size={18} />
              {loading ? 'Conectando...' : 'Iniciar sesión'}
            </button>

            <button
              type="button"
              onClick={fillAdminDemo}
              className="btn btn-outline"
              style={{ width: '100%', marginTop: '0.6rem', fontSize: '0.85rem' }}
            >
              Rellenar credenciales Admin por defecto
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit}>
            <div className="grid-2" style={{ gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div className="form-group">
                <label>Usuario *</label>
                <input
                  type="text"
                  required
                  value={registerForm.username}
                  onChange={(e) => setRegisterForm({ ...registerForm, username: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Contraseña *</label>
                <input
                  type="password"
                  required
                  value={registerForm.password}
                  onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                />
              </div>
            </div>

            <div className="grid-2" style={{ gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div className="form-group">
                <label>Nombre</label>
                <input
                  type="text"
                  value={registerForm.name}
                  onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Apellidos</label>
                <input
                  type="text"
                  value={registerForm.lastname}
                  onChange={(e) => setRegisterForm({ ...registerForm, lastname: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Correo electrónico</label>
              <input
                type="email"
                value={registerForm.email}
                onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
              />
            </div>

            <div className="grid-2" style={{ gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div className="form-group">
                <label>Teléfono</label>
                <input
                  type="tel"
                  value={registerForm.phone}
                  onChange={(e) => setRegisterForm({ ...registerForm, phone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Fecha nacimiento</label>
                <input
                  type="date"
                  value={registerForm.date}
                  onChange={(e) => setRegisterForm({ ...registerForm, date: e.target.value })}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              <UserPlus size={18} />
              {loading ? 'Registrando...' : 'Completar registro'}
            </button>
          </form>
        )}

        <div style={{ marginTop: '1.25rem', textAlign: 'center', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}
          >
            {isRegister ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate aquí'}
          </button>
        </div>
      </div>
    </div>
  );
}