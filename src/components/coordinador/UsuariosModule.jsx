import { useState } from 'react';
import { Search, UserPlus, Edit, Trash2, Eye, UserCheck, UserX, CheckCircle } from 'lucide-react';
import './UsuariosModule.css';

const USUARIOS_INICIAL = [
  { id: 1, nombre: 'María González', email: 'maria.gonzalez@sena.edu.co', documento: '1234567890', rol: 'Instructor', area: 'Sistemas e Informática', fichas: 3, activo: true, estado: 'aprobado' },
  { id: 2, nombre: 'Carlos Rodríguez', email: 'carlos.rodriguez@sena.edu.co', documento: '0987654321', rol: 'Instructor', area: 'Administración', fichas: 2, activo: true, estado: 'aprobado' },
  { id: 3, nombre: 'Ana Martínez', email: 'ana.martinez@sena.edu.co', documento: '1122334455', rol: 'Instructor', area: 'Sistemas e Informática', fichas: 4, activo: true, estado: 'aprobado' },
  { id: 4, nombre: 'Juan Pérez', email: 'juan.perez@sena.edu.co', documento: '5544332211', rol: 'Instructor', area: 'Salud', fichas: 3, activo: false, estado: 'aprobado' },
  { id: 5, nombre: 'Laura Sánchez', email: 'laura.sanchez@sena.edu.co', documento: '6677889900', rol: 'Coordinador', area: 'Coordinación Académica', fichas: 0, activo: true, estado: 'aprobado' },
  { id: 6, nombre: 'Pedro Ramírez', email: 'pedro.ramirez@gmail.com', documento: '1098765432', rol: '', area: '', fichas: 0, activo: false, estado: 'pendiente', fechaRegistro: '2025-11-05' },
  { id: 7, nombre: 'Sofía López', email: 'sofia.lopez@hotmail.com', documento: '7788990011', rol: '', area: '', fichas: 0, activo: false, estado: 'pendiente', fechaRegistro: '2025-11-04' },
];

function SwitchUsuario({ checked, onChange }) {
  return (
    <label className="switch-usuario">
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
      <span className="switch-usuario-slider"></span>
    </label>
  );
}

export function UsuariosModule() {
  const [usuarios, setUsuarios] = useState(USUARIOS_INICIAL);
  const [busqueda, setBusqueda] = useState('');
  const [modalNuevo, setModalNuevo] = useState(false);
  const [modalDetalle, setModalDetalle] = useState(null);
  const [modalAprobar, setModalAprobar] = useState(null);
  const [approveData, setApproveData] = useState({ rol: '', area: '' });
  const [nuevoUsuario, setNuevoUsuario] = useState({ nombre: '', email: '', documento: '', rol: '', area: '' });

  const aprobados = usuarios.filter(u => u.estado === 'aprobado');
  const pendientes = usuarios.filter(u => u.estado === 'pendiente');

  const filtrados = aprobados.filter(u =>
    u.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    u.email.toLowerCase().includes(busqueda.toLowerCase()) ||
    u.documento.includes(busqueda)
  );

  const handleToggle = (id) => {
    setUsuarios(prev => prev.map(u => u.id === id ? { ...u, activo: !u.activo } : u));
  };

  const handleEliminar = (u) => {
    if (window.confirm(`¿Eliminar usuario ${u.nombre}?`)) {
      setUsuarios(prev => prev.filter(x => x.id !== u.id));
    }
  };

  const handleCrear = () => {
    if (!nuevoUsuario.nombre || !nuevoUsuario.email || !nuevoUsuario.rol) {
      alert('Complete los campos obligatorios'); return;
    }
    setUsuarios(prev => [...prev, { ...nuevoUsuario, id: Date.now(), fichas: 0, activo: true, estado: 'aprobado' }]);
    alert('Usuario creado exitosamente');
    setModalNuevo(false);
    setNuevoUsuario({ nombre: '', email: '', documento: '', rol: '', area: '' });
  };

  const handleAprobar = (u) => {
    if (!approveData.rol || !approveData.area) { alert('Seleccione rol y área'); return; }
    setUsuarios(prev => prev.map(x => x.id === u.id ? { ...x, rol: approveData.rol, area: approveData.area, estado: 'aprobado', activo: true } : x));
    alert('Usuario aprobado exitosamente');
    setModalAprobar(null);
    setApproveData({ rol: '', area: '' });
  };

  const handleRechazar = (u) => {
    if (window.confirm('¿Rechazar esta solicitud?')) {
      setUsuarios(prev => prev.filter(x => x.id !== u.id));
    }
  };

  return (
    <div className="usuarios-container">

      <div className="usuarios-header">
        <div>
          <h1>Gestión de Usuarios</h1>
          <p>Administración de instructores y coordinadores</p>
        </div>
        <button className="btn-nuevo-usuario" onClick={() => setModalNuevo(true)}>
          <UserPlus size={16} /> Nuevo Usuario
        </button>
      </div>

      <div className="busqueda-card">
        <div className="busqueda-wrapper">
          <Search size={18} className="busqueda-icon" />
          <input
            className="busqueda-input"
            type="text"
            placeholder="Buscar por nombre, email o documento..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
          />
        </div>
      </div>

      <div className="usuarios-metricas">
        {[
          { label: 'Total Usuarios', valor: usuarios.length, color: '#15803d' },
          { label: 'Instructores', valor: usuarios.filter(u => u.rol === 'Instructor').length, color: '#15803d' },
          { label: 'Coordinadores', valor: usuarios.filter(u => u.rol === 'Coordinador').length, color: '#7c3aed' },
          { label: 'Activos', valor: usuarios.filter(u => u.activo).length, color: '#15803d' },
        ].map((m, i) => (
          <div key={i} className="usuario-metrica-card">
            <div className="usuario-metrica-valor" style={{ color: m.color }}>{m.valor}</div>
            <div className="usuario-metrica-label">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Lista usuarios aprobados */}
      <div className="usuarios-lista-card">
        <div className="coord-card-header" style={{ padding: '1rem 1.5rem 0.75rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#111827', marginBottom: '0.2rem' }}>Usuarios Registrados</h2>
          <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Listado completo de usuarios del sistema</p>
        </div>
        {filtrados.map(u => (
          <div key={u.id} className={`usuario-item ${!u.activo ? 'inactivo' : ''}`}>
            <div style={{ flex: 1 }}>
              <div className="usuario-info-top">
                <span className="usuario-nombre">{u.nombre}</span>
                <span className={`badge ${u.rol === 'Coordinador' ? 'badge-azul' : 'badge-verde'}`}>{u.rol}</span>
                <span className={`badge ${u.activo ? 'badge-verde' : 'badge-gris'}`}>{u.activo ? 'Activo' : 'Inactivo'}</span>
              </div>
              <div className="usuario-detalles">
                <div><div className="usuario-detalle-label">Email</div><div className="usuario-detalle-valor">{u.email}</div></div>
                <div><div className="usuario-detalle-label">Documento</div><div className="usuario-detalle-valor">{u.documento}</div></div>
                <div><div className="usuario-detalle-label">Área</div><div className="usuario-detalle-valor">{u.area}</div></div>
                {u.rol === 'Instructor' && <div><div className="usuario-detalle-label">Fichas</div><div className="usuario-detalle-valor">{u.fichas}</div></div>}
              </div>
            </div>
            <div className="usuario-acciones">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                {u.activo ? <UserCheck size={14} color="#16a34a" /> : <UserX size={14} color="#9ca3af" />}
                <SwitchUsuario checked={u.activo} onChange={() => handleToggle(u.id)} />
              </div>
              <button className="btn-usuario-accion" onClick={() => setModalDetalle(u)}><Eye size={14} /></button>
              <button className="btn-usuario-accion"><Edit size={14} /></button>
              <button className="btn-usuario-accion rojo" onClick={() => handleEliminar(u)}><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>

      {/* Pendientes */}
      {pendientes.length > 0 && (
        <div className="pendientes-card">
          <div className="coord-card-header" style={{ padding: '1rem 1.5rem 0.75rem', borderBottom: '1px solid #fecaca' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#dc2626', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
              Usuarios Pendientes de Aprobación
              <span className="badge badge-rojo">{pendientes.length}</span>
            </h2>
            <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Solicitudes de registro que requieren aprobación</p>
          </div>
          {pendientes.map(u => (
            <div key={u.id} className="pendiente-item">
              <div style={{ flex: 1 }}>
                <div className="pendiente-nombre">{u.nombre}</div>
                <div className="pendiente-detalle">📧 {u.email}</div>
                <div className="pendiente-detalle">🪪 {u.documento}</div>
                {u.fechaRegistro && <div className="pendiente-detalle">📅 Registrado: {u.fechaRegistro}</div>}
              </div>
              <div className="pendiente-acciones">
                <button className="btn-usuario-accion" onClick={() => setModalDetalle(u)}><Eye size={14} /></button>
                <button className="btn-aprobar" onClick={() => { setModalAprobar(u); setApproveData({ rol: '', area: '' }); }}>
                  <CheckCircle size={14} /> Aprobar
                </button>
                <button className="btn-rechazar-usuario" onClick={() => handleRechazar(u)}>
                  <Trash2 size={14} /> Rechazar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal nuevo usuario */}
      {modalNuevo && (
        <div className="modal-overlay" onClick={() => setModalNuevo(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-titulo">Crear Nuevo Usuario</div>
            <div className="modal-sub">Complete la información del nuevo usuario</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              {[
                { label: 'Nombre completo *', field: 'nombre', type: 'text', placeholder: 'Nombre completo' },
                { label: 'Email institucional *', field: 'email', type: 'email', placeholder: 'usuario@sena.edu.co' },
                { label: 'Número de documento', field: 'documento', type: 'text', placeholder: '1234567890' },
              ].map(f => (
                <div key={f.field} className="config-field">
                  <label>{f.label}</label>
                  <input className="config-input" type={f.type} placeholder={f.placeholder} value={nuevoUsuario[f.field]} onChange={e => setNuevoUsuario(p => ({ ...p, [f.field]: e.target.value }))} />
                </div>
              ))}
              <div className="config-field">
                <label>Rol *</label>
                <select className="filtro-select" value={nuevoUsuario.rol} onChange={e => setNuevoUsuario(p => ({ ...p, rol: e.target.value }))}>
                  <option value="">Seleccione rol</option>
                  <option value="Instructor">Instructor</option>
                  <option value="Coordinador">Coordinador</option>
                </select>
              </div>
              <div className="config-field">
                <label>Área de formación *</label>
                <select className="filtro-select" value={nuevoUsuario.area} onChange={e => setNuevoUsuario(p => ({ ...p, area: e.target.value }))}>
                  <option value="">Seleccione área</option>
                  <option value="Sistemas e Informática">Sistemas e Informática</option>
                  <option value="Administración">Administración</option>
                  <option value="Salud">Salud</option>
                  <option value="Turismo">Turismo</option>
                  <option value="Industrial">Industrial</option>
                </select>
              </div>
              <div className="modal-botones">
                <button className="btn-modal-cancelar" onClick={() => setModalNuevo(false)}>Cancelar</button>
                <button className="btn-modal-validar" onClick={handleCrear}><UserPlus size={16} /> Crear usuario</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal detalle */}
      {modalDetalle && (
        <div className="modal-overlay" onClick={() => setModalDetalle(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-titulo">Detalles del Usuario</div>
            <div className="modal-detalle-grid">
              {[
                ['Nombre', modalDetalle.nombre],
                ['Email', modalDetalle.email],
                ['Documento', modalDetalle.documento],
                ['Rol', modalDetalle.rol || 'Pendiente'],
                ['Área', modalDetalle.area || 'Pendiente'],
                ['Estado', modalDetalle.activo ? 'Activo' : 'Inactivo'],
                ...(modalDetalle.fechaRegistro ? [['Fecha de registro', modalDetalle.fechaRegistro]] : []),
                ...(modalDetalle.fichas !== undefined ? [['Fichas', modalDetalle.fichas]] : []),
              ].map(([k, v]) => (
                <div key={k}>
                  <div className="modal-detalle-label">{k}</div>
                  <div className="modal-detalle-valor">{v}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '1.25rem' }}>
              <button className="btn-modal-cancelar" onClick={() => setModalDetalle(null)}>Cerrar</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal aprobar */}
      {modalAprobar && (
        <div className="modal-overlay" onClick={() => setModalAprobar(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-titulo">Aprobar Usuario</div>
            <div className="modal-sub">Asigne el rol y área de formación para {modalAprobar.nombre}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              <div className="config-field">
                <label>Rol *</label>
                <select className="filtro-select" value={approveData.rol} onChange={e => setApproveData(p => ({ ...p, rol: e.target.value }))}>
                  <option value="">Seleccione rol</option>
                  <option value="Instructor">Instructor</option>
                  <option value="Coordinador">Coordinador</option>
                </select>
              </div>
              <div className="config-field">
                <label>Área de formación *</label>
                <select className="filtro-select" value={approveData.area} onChange={e => setApproveData(p => ({ ...p, area: e.target.value }))}>
                  <option value="">Seleccione área</option>
                  <option value="Sistemas e Informática">Sistemas e Informática</option>
                  <option value="Administración">Administración</option>
                  <option value="Salud">Salud</option>
                  <option value="Turismo">Turismo</option>
                  <option value="Industrial">Industrial</option>
                  <option value="Coordinación Académica">Coordinación Académica</option>
                </select>
              </div>
              <div className="modal-botones">
                <button className="btn-modal-cancelar" onClick={() => setModalAprobar(null)}>Cancelar</button>
                <button className="btn-modal-validar" onClick={() => handleAprobar(modalAprobar)}>
                  <CheckCircle size={16} /> Confirmar y activar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}