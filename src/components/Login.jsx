import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import './Login.css';

const USUARIOS = {
  instructor: {
    usuario: 'instructor',
    contrasena: 'instructor123',
    nombre: 'Carlos Alberto Rodríguez',
    rol: 'instructor'
  },
  coordinador: {
    usuario: 'coordinador',
    contrasena: 'coordinador123',
    nombre: 'Ana María González',
    rol: 'coordinador'
  }
};

export function Login({ onLogin, onNavigateToRegister, onOlvideContrasena }) {
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const encontrado = Object.values(USUARIOS).find(
      u => u.usuario === usuario && u.contrasena === contrasena
    );
    if (encontrado) {
      onLogin(encontrado.rol, encontrado.nombre);
    } else {
      setError('Usuario o contraseña incorrectos');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <div className="login-logo">
          <img src="/logo-sena.png" alt="Logo SENA" />
        </div>

        <div className="login-titulo">
          <h1>STIMI</h1>
          <p>Sistema de Trazabilidad de Informes Mensuales de Instructores</p>
          <div className="login-sede">
            <p>Regional Huila</p>
            <p>Centro de Gestión y Desarrollo Sostenible Surcolombiano</p>
            <p>Sede Yamboro</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="login-form">

          <div className="login-field">
            <label htmlFor="usuario">Usuario</label>
            <input
              id="usuario"
              type="text"
              placeholder="Ingrese su usuario"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="contrasena">Contraseña</label>
            <div className="input-password-wrapper">
              <input
                id="contrasena"
                type={showPassword ? 'text' : 'password'}
                placeholder="Ingrese su contraseña"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                required
              />
              <button
                type="button"
                className="btn-toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <div className="login-olvide">
              <button
                type="button"
                className="btn-link-olvide"
                onClick={onOlvideContrasena}
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>
          </div>

          {error && <div className="login-error">{error}</div>}

          <button type="submit" className="btn-submit">
            Iniciar Sesión
          </button>

          <div className="login-registro">
            <button
              type="button"
              className="btn-link"
              onClick={onNavigateToRegister}
            >
              ¿No tienes cuenta? Regístrate aquí
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}