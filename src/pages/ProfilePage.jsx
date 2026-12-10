export default function ProfilePage({ profile }) {
  if (!profile) return <div className="card">Cargando perfil...</div>;

  return (
    <div className="card" style={{ maxWidth: '520px', margin: '0 auto' }}>
      <h3>Datos del usuario</h3>
      <div className="profile-row">
        <span>Usuario:</span>
        <strong>{profile.username}</strong>
      </div>
      <div className="profile-row">
        <span>Nombre:</span>
        <strong>{profile.name} {profile.lastname}</strong>
      </div>
      <div className="profile-row">
        <span>Email:</span>
        <strong>{profile.email || '-'}</strong>
      </div>
      <div className="profile-row">
        <span>Teléfono:</span>
        <strong>{profile.phone || '-'}</strong>
      </div>
      <div className="profile-row">
        <span>Fecha de nacimiento:</span>
        <strong>{profile.date || '-'}</strong>
      </div>
    </div>
  );
}