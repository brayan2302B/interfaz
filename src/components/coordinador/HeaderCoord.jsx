import { Bell, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import './HeaderCoord.css';

const MENU_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'revision-informes', label: 'Revisión Informes' },
  { id: 'reportes', label: 'Reportes' },
  { id: 'usuarios', label: 'Usuarios' },
  { id: 'configuracion', label: 'Configuración' },
  { id: 'asistente-ia', label: 'Asistente IA' },
];

export function HeaderCoord({ userName, activeModule, onModuleChange, onLogout }) {
  const notifCount = 5;

  return (
    <header className="header-coord">
      <div className="header-coord-inner">

        <div className="header-coord-left">
          <div className="header-coord-brand">
            <div className="header-coord-logo">
              <img src="/logo-sena.png" alt="Logo SENA" />
            </div>
            <div>
              <div className="header-coord-nombre">STIMI</div>
              <div className="header-coord-rol">Coordinación</div>
            </div>
          </div>

          <nav className="header-coord-nav">
            {MENU_ITEMS.map(item => (
              <button
                key={item.id}
                className={`header-coord-nav-btn ${activeModule === item.id ? 'activo' : ''}`}
                onClick={() => onModuleChange(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="header-coord-right">
          <div className="header-coord-notif">
            <button className="header-coord-notif-btn">
              <Bell size={18} />
              {notifCount > 0 && (
                <span className="header-coord-notif-badge">{notifCount}</span>
              )}
            </button>
          </div>

          <button className="header-coord-usuario">
            <User size={16} />
            <span>{userName}</span>
          </button>

          <button className="btn-coord-logout" onClick={onLogout}>
            <LogOut size={16} />
            <span>Cerrar sesión</span>
          </button>
        </div>

      </div>
    </header>
  );
}