import { useState } from 'react';
import { LogIn, UserPlus } from 'lucide-react';
import { loginUser, registerUser } from '../services/authService';
import { formatDateToApi } from '../utils/dateUtils';
import { showSuccess, showError } from '../utils/alertUtils';

export default function AuthPage({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await loginUser(username, password);
      await showSuccess('Sesión iniciada');
      onLoginSuccess();
    } catch (err) {
      showError('Error de acceso', err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await registerUser({
        username,
        password,
        name,
        lastname,
        email,
        phone,
        date: formatDateToApi(date),
      });
      await showSuccess('Cuenta creada', 'Ya puedes entrar con tu usuario');
      setIsRegister(false);
    } catch (err) {
      showError('Error al registrar', err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="card auth-box">
        <h3>{isRegister ? 'Registro de usuario' : 'Iniciar sesión'}</h3>

        {!isRegister ? (
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Usuario</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Contraseña</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              <LogIn size={16} />
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label>Usuario *</label>
              <input type="text" required value={username} onChange={(e) => setUsername(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Contraseña *</label>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Nombre</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Apellidos</label>
              <input type="text" value={lastname} onChange={(e) => setLastname(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Teléfono</label>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Fecha de nacimiento</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              <UserPlus size={16} />
              {loading ? 'Guardando...' : 'Crear cuenta'}
            </button>
          </form>
        )}

        <div style={{ marginTop: '14px', textAlign: 'center' }}>
          <button
            type="button"
            className="btn btn-outline btn-full"
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? 'Volver al login' : 'Crear una cuenta nueva'}
          </button>
        </div>
      </div>
    </div>
  );
}