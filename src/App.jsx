import { useState } from 'react';
import { Login } from './components/Login.jsx';
import { Register } from './components/Register.jsx';
import { OlvideContrasena } from './components/OlvideContrasena.jsx';
import { InstructorDashboard } from './components/InstructorDashboard.jsx';
import { CoordinadorDashboard } from './components/CoordinadorDashboard.jsx';

export default function App() {
  const [pantalla, setPantalla] = useState('login');
  const [usuario, setUsuario] = useState(null);

  const handleLogin = (rol, nombre) => {
    setUsuario({ rol, nombre });
    setPantalla(rol === 'instructor' ? 'instructor' : 'coordinador');
  };

  const handleLogout = () => {
    setUsuario(null);
    setPantalla('login');
  };

  return (
    <div>
      {pantalla === 'login' && <Login onLogin={handleLogin} onNavigateToRegister={() => setPantalla('register')} onOlvideContrasena={() => setPantalla('olvide')} />}
      {pantalla === 'register' && <Register onRegisterSuccess={() => setPantalla('login')} onNavigateToLogin={() => setPantalla('login')} />}
      {pantalla === 'olvide' && <OlvideContrasena onVolverLogin={() => setPantalla('login')} />}
      {pantalla === 'instructor' && <InstructorDashboard userName={usuario?.nombre} onLogout={handleLogout} />}
      {pantalla === 'coordinador' && <CoordinadorDashboard userName={usuario?.nombre} onLogout={handleLogout} />}
    </div>
  );
}