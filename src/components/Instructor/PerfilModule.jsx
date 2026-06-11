import { User, Briefcase, FileText } from 'lucide-react';
import './PerfilModule.css';

export function PerfilModule({ userName }) {
  return (
    <div className="perfil-container">

      <div className="perfil-titulo">
        <h1>Mi Perfil</h1>
        <p>Información personal y profesional</p>
      </div>

      <div className="perfil-card">
        <div className="perfil-card-header">
          <h2>Información Personal</h2>
          <p>Datos básicos del instructor</p>
        </div>
        <div className="perfil-card-body">
          <div className="perfil-avatar-row">
            <div className="perfil-avatar">
              <User size={36} color="#2563eb" />
            </div>
            <div>
              <div className="perfil-avatar-nombre">{userName}</div>
              <div className="perfil-avatar-rol">Instructor</div>
            </div>
          </div>
          <div className="perfil-grid">
            {[
              { label: 'Nombre completo', value: userName },
              { label: 'Email institucional', value: 'instructor@sena.edu.co' },
              { label: 'Tipo de documento', value: 'Cédula de Ciudadanía' },
              { label: 'Número de documento', value: '1234567890' },
            ].map(f => (
              <div key={f.label} className="perfil-field">
                <label>{f.label}</label>
                <input type="text" value={f.value} disabled readOnly />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="perfil-card">
        <div className="perfil-card-header">
          <h2>Información Profesional</h2>
          <p>Datos de formación y área de desempeño</p>
        </div>
        <div className="perfil-card-body">
          <div className="perfil-grid">
            {[
              { label: 'Área de formación', value: 'Sistemas e Informática' },
              { label: 'Rol', value: 'Instructor' },
              { label: 'Centro de formación', value: 'Centro de Gestión y Desarrollo Sostenible Surcolombiano' },
              { label: 'Regional', value: 'Regional Huila' },
            ].map(f => (
              <div key={f.label} className="perfil-field">
                <label>{f.label}</label>
                <input type="text" value={f.value} disabled readOnly />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="perfil-card">
        <div className="perfil-card-header">
          <h2>Estadísticas</h2>
          <p>Resumen de actividad en el sistema</p>
        </div>
        <div className="perfil-card-body">
          <div className="stats-grid">
            <div className="stat-card azul">
              <Briefcase size={32} color="#2563eb" />
              <div>
                <div className="stat-label">Fichas activas</div>
                <div className="stat-valor">3</div>
              </div>
            </div>
            <div className="stat-card verde">
              <FileText size={32} color="#16a34a" />
              <div>
                <div className="stat-label">Informes aprobados</div>
                <div className="stat-valor">8</div>
              </div>
            </div>
            <div className="stat-card morado">
              <User size={32} color="#7c3aed" />
              <div>
                <div className="stat-label">Aprendices</div>
                <div className="stat-valor">77</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="perfil-card">
        <div className="perfil-card-header">
          <h2>Seguridad</h2>
          <p>Gestión de contraseña</p>
        </div>
        <div className="perfil-card-body">
          <button className="btn-cambiar-pass">Cambiar contraseña</button>
        </div>
      </div>

    </div>
  );
}