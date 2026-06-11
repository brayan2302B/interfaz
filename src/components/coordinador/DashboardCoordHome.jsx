import { Users, FileText, CheckCircle, AlertCircle, TrendingUp, Clock, Calendar, XCircle, FolderOpen, Award } from 'lucide-react';
import './DashboardCoordHome.css';

const INSTRUCTORES = [
  { id: 1, nombre: 'María González', fichas: 3, informesPendientes: 2, area: 'Sistemas', aprendices: 77 },
  { id: 2, nombre: 'Carlos Rodríguez', fichas: 2, informesPendientes: 0, area: 'Administración', aprendices: 52 },
  { id: 3, nombre: 'Ana Martínez', fichas: 4, informesPendientes: 2, area: 'Salud', aprendices: 88 },
  { id: 4, nombre: 'Juan Pérez', fichas: 3, informesPendientes: 1, area: 'Industrial', aprendices: 65 },
  { id: 5, nombre: 'Pedro Gómez', fichas: 2, informesPendientes: 1, area: 'Turismo', aprendices: 48 },
  { id: 6, nombre: 'Laura Sánchez', fichas: 3, informesPendientes: 0, area: 'Agroindustrial', aprendices: 70 },
];

const ALERTAS = [
  { instructor: 'Ana Martínez', mensaje: '2 informes pendientes (GC y GF) — Fecha límite: 30/11/2025', urgencia: 'alta', tipo: 'sin_enviar' },
  { instructor: 'María González', mensaje: 'Informe GC y GF sin enviar — Fecha límite próxima', urgencia: 'alta', tipo: 'sin_enviar' },
  { instructor: 'Pedro Gómez', mensaje: 'Falta informe GF de noviembre', urgencia: 'alta', tipo: 'sin_enviar' },
  { instructor: 'Juan Pérez', mensaje: 'Informe GC pendiente de revisión', urgencia: 'media', tipo: 'revisar' },
];

const ACTIVIDAD = [
  { instructor: 'Carlos Rodríguez', tipo: 'GC', estado: 'validado', fecha: '2025-11-10' },
  { instructor: 'Laura Sánchez', tipo: 'GF', estado: 'validado', fecha: '2025-11-09' },
  { instructor: 'Pedro Torres', tipo: 'GC', estado: 'pendiente', fecha: '2025-11-08' },
];

const METRICAS = {
  totalInstructores: 12,
  pendientesRevision: 5,
  validados: 18,
  rechazados: 2,
  cumplimiento: 75,
  totalAprendices: 856,
};

export function DashboardCoordHome() {
  const sinInforme = INSTRUCTORES.filter(i => i.informesPendientes > 0);

  return (
    <div className="coord-home">

      <div className="coord-titulo">
        <h1>Panel de Coordinación Académica</h1>
        <p>Centro de Gestión y Desarrollo Sostenible Surcolombiano — Sede Yamboro</p>
      </div>

      {/* Banner */}
      <div className="coord-banner">
        <div className="coord-banner-icono">
          <Calendar size={24} color="#fff" />
        </div>
        <div className="coord-banner-contenido">
          <h2>Período de carga activo — Noviembre 2025 <span className="badge badge-verde">Habilitado</span></h2>
          <p>Los instructores pueden cargar informes hasta el <strong>30 de noviembre de 2025</strong></p>
          <div className="coord-banner-badges">
            <span className="badge badge-azul">🟦 GTH-F-062 V10 (GC)</span>
            <span className="badge badge-verde">🟩 Formato GF</span>
          </div>
          <div className="coord-banner-items">
            <div className="coord-banner-item"><CheckCircle size={14} color="#16a34a" /> Sistema de carpetas por instructor</div>
            <div className="coord-banner-item"><FolderOpen size={14} color="#2563eb" /> Cada carpeta contiene archivos GC y GF</div>
          </div>
        </div>
      </div>

      {/* Métricas */}
      <div className="coord-metricas">
        {[
          { label: 'Total Instructores', valor: METRICAS.totalInstructores, sub: `${METRICAS.totalAprendices} aprendices`, icon: <Users size={36} color="#16a34a" />, color: '#15803d' },
          { label: 'Pendientes Revisión', valor: METRICAS.pendientesRevision, sub: 'Requieren atención', icon: <Clock size={36} color="#d97706" />, color: '#d97706' },
          { label: 'Informes Validados', valor: METRICAS.validados, sub: 'Este período', icon: <CheckCircle size={36} color="#16a34a" />, color: '#15803d' },
          { label: 'Cumplimiento', valor: `${METRICAS.cumplimiento}%`, sub: 'Mensual', icon: <TrendingUp size={36} color="#2563eb" />, color: '#1d4ed8' },
        ].map((m, i) => (
          <div key={i} className="coord-metrica-card">
            {m.icon}
            <div>
              <div className="coord-metrica-label">{m.label}</div>
              <div className="coord-metrica-valor" style={{ color: m.color }}>{m.valor}</div>
              <div className="coord-metrica-sub">{m.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Sin informe */}
      <div className="sin-informe-card">
        <div className="sin-informe-header">
          <div className="sin-informe-header-izq">
            <h2><XCircle size={18} /> Instructores sin Informe</h2>
            <p>Instructores que no han enviado sus informes GC y/o GF de noviembre</p>
          </div>
          <span className="sin-informe-badge">{sinInforme.length}</span>
        </div>
        <div className="sin-informe-body">
          {sinInforme.length > 0 ? sinInforme.map(inst => (
            <div key={inst.id} className="sin-informe-item">
              <div className="sin-informe-izq">
                <div className="sin-informe-avatar">
                  <Users size={22} color="#dc2626" />
                </div>
                <div>
                  <div className="sin-informe-nombre">{inst.nombre}</div>
                  <div className="sin-informe-meta">Área: {inst.area} • {inst.fichas} fichas • {inst.aprendices} aprendices</div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span className="badge badge-rojo">{inst.informesPendientes} informe(s) sin enviar</span>
                    <span className="badge badge-outline" style={{ fontFamily: 'monospace', fontSize: '0.72rem' }}>
                      /InformesMensuales/{inst.nombre.replace(' ', '')}/
                    </span>
                  </div>
                </div>
              </div>
              <div className="sin-informe-der">
                <button className="btn-recordar">📧 Enviar recordatorio</button>
                <button className="btn-recordar">Ver detalles</button>
              </div>
            </div>
          )) : (
            <div className="sin-informe-vacio">
              <CheckCircle size={48} color="#16a34a" />
              <p>Todos los instructores han enviado sus informes</p>
            </div>
          )}
        </div>
      </div>

      {/* Alertas */}
      <div className="coord-card">
        <div className="coord-card-header">
          <h2><AlertCircle size={18} color="#d97706" /> Alertas y Notificaciones</h2>
          <p>Acciones que requieren tu atención</p>
        </div>
        <div className="coord-card-body">
          {ALERTAS.map((a, i) => (
            <div key={i} className={`alerta-coord-item ${a.urgencia}`}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', flex: 1 }}>
                <AlertCircle size={18} color={a.urgencia === 'alta' ? '#dc2626' : '#d97706'} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div className="alerta-coord-nombre">{a.instructor}</div>
                  <div className="alerta-coord-msg">{a.mensaje}</div>
                  {a.tipo === 'sin_enviar' && <span className="badge badge-rojo" style={{ marginTop: '0.35rem', display: 'inline-block' }}>Sin enviar</span>}
                </div>
              </div>
              <button className="btn-recordar">{a.tipo === 'sin_enviar' ? 'Recordar' : 'Revisar'}</button>
            </div>
          ))}
        </div>
      </div>

      {/* Grid 2 cols */}
      <div className="coord-grid-2">
        <div className="coord-card">
          <div className="coord-card-header">
            <h2>Resumen de Instructores</h2>
            <p>Estado actual de todos los instructores</p>
          </div>
          <div className="coord-card-body" style={{ maxHeight: '350px', overflowY: 'auto' }}>
            {INSTRUCTORES.map(inst => (
              <div key={inst.id} className="instructor-item">
                <div className="instructor-izq">
                  <div className={`instructor-avatar ${inst.informesPendientes > 0 ? 'no' : 'ok'}`}>
                    <Users size={18} color={inst.informesPendientes > 0 ? '#dc2626' : '#16a34a'} />
                  </div>
                  <div>
                    <div className="instructor-nombre">{inst.nombre}</div>
                    <div className="instructor-meta">{inst.area} • {inst.fichas} fichas</div>
                  </div>
                </div>
                {inst.informesPendientes > 0
                  ? <span className="badge badge-rojo">{inst.informesPendientes} pendiente(s)</span>
                  : <span className="badge badge-verde"><CheckCircle size={11} /> Al día</span>
                }
              </div>
            ))}
          </div>
        </div>

        <div className="coord-card">
          <div className="coord-card-header">
            <h2>Actividad Reciente</h2>
            <p>Últimos informes procesados</p>
          </div>
          <div className="coord-card-body">
            {ACTIVIDAD.map((a, i) => (
              <div key={i} className="actividad-item">
                <div className="actividad-izq">
                  <div className={`actividad-icono ${a.tipo === 'GC' ? 'azul' : 'verde'}`}>
                    <FileText size={18} color={a.tipo === 'GC' ? '#2563eb' : '#16a34a'} />
                  </div>
                  <div>
                    <div className="actividad-instructor">{a.instructor}</div>
                    <div className="actividad-meta">
                      <span className={`badge ${a.tipo === 'GC' ? 'badge-azul' : 'badge-verde'}`}>{a.tipo}</span>
                      <span style={{ fontSize: '0.78rem', color: '#9ca3af' }}>{a.fecha}</span>
                    </div>
                  </div>
                </div>
                {a.estado === 'validado'
                  ? <span className="badge badge-verde"><CheckCircle size={11} /> Validado</span>
                  : <span className="badge badge-gris"><Clock size={11} /> Pendiente</span>
                }
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Estadísticas */}
      <div className="estadisticas-card">
        <div className="coord-card-header" style={{ padding: '1rem 1.5rem 0.75rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Award size={18} color="#2563eb" /> Estadísticas del Período
          </h2>
        </div>
        <div className="estadisticas-grid">
          {[
            { label: 'Informes GC', valor: '12 validados', color: '#1d4ed8' },
            { label: 'Informes GF', valor: '10 validados', color: '#15803d' },
            { label: 'Rechazados', valor: `${METRICAS.rechazados} total`, color: '#dc2626' },
            { label: 'Tiempo promedio', valor: '2.5 días', color: '#7c3aed' },
          ].map((e, i) => (
            <div key={i} className="estadistica-item">
              <div className="estadistica-label">{e.label}</div>
              <div className="estadistica-valor" style={{ color: e.color }}>{e.valor}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Accesos rápidos */}
      <div className="coord-card">
        <div className="coord-card-header">
          <h2>Accesos Rápidos</h2>
          <p>Funciones principales del coordinador</p>
        </div>
        <div className="coord-card-body">
          <div className="accesos-coord-grid">
            {[
              { label: 'Revisar Informes', sub: `${METRICAS.pendientesRevision} pendientes`, icon: <FolderOpen size={20} />, color: 'verde' },
              { label: 'Validar Portafolios', sub: 'Evidencias', icon: <CheckCircle size={20} />, color: 'outline' },
              { label: 'Generar Reportes', sub: 'Estadísticas', icon: <TrendingUp size={20} />, color: 'outline' },
              { label: 'Gestionar Usuarios', sub: 'Instructores', icon: <Users size={20} />, color: 'outline' },
              { label: 'Firma Digital', sub: 'Configuración', icon: <FileText size={20} />, color: 'outline' },
              { label: 'Períodos de Carga', sub: 'Configurar', icon: <Calendar size={20} />, color: 'outline' },
            ].map((a, i) => (
              <button key={i} className={`btn-acceso-coord ${a.color}`}>
                {a.icon}
                <div className="btn-acceso-coord-texto">
                  <div>{a.label}</div>
                  <div>{a.sub}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Info institucional */}
      <div className="coord-info-inst">
        <div className="coord-info-icono">SENA</div>
        <div>
          <div className="coord-info-nombre">Servicio Nacional de Aprendizaje — SENA</div>
          <div className="coord-info-sub">Regional Huila • Centro de Gestión y Desarrollo Sostenible Surcolombiano • Sede Yamboro</div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span className="badge badge-outline">Sistema STIMI v1.0.0</span>
            <span className="badge badge-outline">Coordinador Académico</span>
            <span className="badge badge-outline">{METRICAS.totalInstructores} instructores activos</span>
          </div>
        </div>
      </div>

    </div>
  );
}