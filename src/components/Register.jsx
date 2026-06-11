import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import './Register.css';

export function Register({ onRegisterSuccess, onNavigateToLogin }) {
  const [formData, setFormData] = useState({
    nombreCompleto: '',
    email: '',
    tipoDocumento: '',
    numeroDocumento: '',
    contrasena: '',
    confirmarContrasena: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.contrasena !== formData.confirmarContrasena) {
      alert('Las contraseñas no coinciden');
      return;
    }
    alert('Registro exitoso. Su cuenta será activada por el coordinador.');
    onRegisterSuccess();
  };

  return (
    <div className="register-container">
      <div className="register-card">

        <div className="register-logo">
          <img src="/logo-sena.png" alt="Logo SENA" />
        </div>

        <div className="register-titulo">
          <h1>Registro STIMI</h1>
          <p>Complete el formulario para crear su cuenta</p>
          <div className="register-sede">
            <p className="sede-normal">Regional Huila</p>
            <p className="sede-normal">Centro de Gestión y Desarrollo Sostenible Surcolombiano</p>
            <p className="sede-aviso">El área de formación y rol serán asignados por el coordinador</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="register-form">

          <div className="register-grid">
            <div className="register-field">
              <label>Nombre completo</label>
              <input
                type="text"
                placeholder="Nombre completo"
                value={formData.nombreCompleto}
                onChange={(e) => handleChange('nombreCompleto', e.target.value)}
                required
              />
            </div>
            <div className="register-field">
              <label>Email</label>
              <input
                type="email"
                placeholder="correo@ejemplo.com"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="register-grid">
            <div className="register-field">
              <label>Tipo de documento</label>
              <select
                value={formData.tipoDocumento}
                onChange={(e) => handleChange('tipoDocumento', e.target.value)}
                required
              >
                <option value="">Seleccione</option>
                <option value="cc">Cédula de Ciudadanía</option>
                <option value="ce">Cédula de Extranjería</option>
                <option value="ti">Tarjeta de Identidad</option>
              </select>
            </div>
            <div className="register-field">
              <label>Número de documento</label>
              <input
                type="text"
                placeholder="Número de documento"
                value={formData.numeroDocumento}
                onChange={(e) => handleChange('numeroDocumento', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="register-grid">
            <div className="register-field">
              <label>Contraseña</label>
              <div className="input-password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Contraseña"
                  value={formData.contrasena}
                  onChange={(e) => handleChange('contrasena', e.target.value)}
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
            </div>
            <div className="register-field">
              <label>Confirmar contraseña</label>
              <div className="input-password-wrapper">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirmar contraseña"
                  value={formData.confirmarContrasena}
                  onChange={(e) => handleChange('confirmarContrasena', e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="btn-toggle-password"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </div>

          <button type="submit" className="btn-submit-register">
            Registrarse
          </button>

          <div className="register-login">
            <button type="button" className="btn-link-register" onClick={onNavigateToLogin}>
              ¿Ya tienes cuenta? Iniciar sesión
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}