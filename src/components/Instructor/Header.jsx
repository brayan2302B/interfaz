import { Bell, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import './Header.css';

const NOTIFICATIONS_DATA = [
  { id: 1, tipo: 'alerta', titulo: 'Plazo para cargar informe', mensaje: 'Quedan 3 días para cargar tu informe de noviembre.', fecha: 'Hace 1 hora', leida: false },
  { id: 2, tipo: 'info', titulo: 'Habilitación de carga de informes', mensaje: 'Ya puedes cargar tu informe mensual de noviembre.', fecha: 'Hace 3 horas', leida: false },
  { id: 3, tipo: 'pendiente', titulo: 'Checklist de documentos', mensaje: 'Pendiente: Cargar GF o GC según tu área', fecha: 'Hace 5 horas', leida: false },
  { id: 4, tipo: 'alerta', titulo: 'Evidencia faltante', mensaje: 'Ficha 2847563: Falta cargar acta de reunión de octubre', fecha: 'Hace 1 día', leida: false },
  { id: 5, tipo: 'exito', titulo: 'Informe aprobado', mensaje: 'Tu informe de octubre ha sido aprobado', fecha: 'Hace 2 días', leida: true },
];

const MENU_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'informes', label: 'Informes' },
  { id: 'configuracion', label: 'Configuración' },
  { id: 'asistente-ia', label: 'Asistente IA' },
  { id: 'perfil', label: 'Perfil' },
];

export function Header({ userName, activeModule, onModuleChange, onLogout }) {
  const [notificaciones, setNotificaciones] = useState(NOTIFICATIONS_DATA);
  const sinLeer = notificaciones.filter(n => !n.leida).length;

  return (
    <header className="header">
      <div className="header-inner">

        <div className="header-left">
          <div className="header-brand">
            <div className="header-brand-logo">
              <img src="/logo-sena.png" alt="Logo SENA" />
            </div>
            <div>
              <div className="header-brand-nombre">STIMI</div>
              <div className="header-brand-rol">Instructor</div>
            </div>
          </div>

          <nav className="header-nav">
            {MENU_ITEMS.map(item => (
              <button
                key={item.id}
                className={`header-nav-btn ${activeModule === item.id ? 'activo' : ''}`}
                onClick={() => onModuleChange(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="header-right">
          <div className="header-notif-wrapper">
            <button className="header-notif-btn">
              <Bell size={18} />
              {sinLeer > 0 && (
                <span className="header-notif-badge">{sinLeer}</span>
              )}
            </button>
          </div>

          <button className="header-usuario">
            <User size={16} />
            <span>{userName}</span>
          </button>

          <button className="btn-logout" onClick={onLogout}>
            <LogOut size={16} />
            <span>Cerrar sesión</span>
          </button>
        </div>

      </div>
    </header>
  );
}