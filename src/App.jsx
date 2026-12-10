import { useState, useEffect } from 'react';
import { getToken } from './services/apiClient';
import { logoutUser } from './services/authService';
import { getUserProfile } from './services/userService';
import { getCenters } from './services/centerService';
import { getMyAppointments, getAllAppointments } from './services/appointmentService';

import Navbar from './components/Navbar';
import AuthPage from './pages/AuthPage';
import AppointmentsPage from './pages/AppointmentsPage';
import CentersPage from './pages/CentersPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(Boolean(getToken()));
  const [tab, setTab] = useState('citas');

  const [profile, setProfile] = useState(null);
  const [centers, setCenters] = useState([]);
  const [myAppointments, setMyAppointments] = useState([]);
  const [allAppointments, setAllAppointments] = useState([]);

  function handleLogout() {
    logoutUser();
    setLoggedIn(false);
    setProfile(null);
    setCenters([]);
    setMyAppointments([]);
    setAllAppointments([]);
  }

  async function cargarDatos() {
    try {
      const userData = await getUserProfile();
      const centersData = await getCenters();
      const myAppts = await getMyAppointments();
      const allAppts = await getAllAppointments();

      setProfile(userData);
      setCenters(centersData);
      setMyAppointments(myAppts);
      setAllAppointments(allAppts);
    } catch (error) {
      console.error('Error cargando datos:', error);
      handleLogout();
    }
  }

  useEffect(() => {
    if (loggedIn) {
      cargarDatos();
    }
  }, [loggedIn]);

  if (!loggedIn) {
    return <AuthPage onLoginSuccess={() => setLoggedIn(true)} />;
  }

  return (
    <div>
      <Navbar
        activeTab={tab}
        onSelectTab={setTab}
        username={profile?.username}
        onLogout={handleLogout}
      />

      <main className="container">
        {tab === 'citas' && (
          <AppointmentsPage
            centers={centers}
            myAppointments={myAppointments}
            allAppointments={allAppointments}
            onAppointmentsChanged={cargarDatos}
          />
        )}

        {tab === 'centros' && (
          <CentersPage centers={centers} onCenterCreated={cargarDatos} />
        )}

        {tab === 'perfil' && <ProfilePage profile={profile} />}
      </main>
    </div>
  );
}