import { useState } from 'react';
import { FileText, Eye, CheckCircle, XCircle, Clock, Download, Folder, FolderOpen, PenTool, Filter } from 'lucide-react';
import './RevisionInformesModule.css';

const INSTRUCTORES = [
  {
    id: '1', nombre: 'María González', area: 'Sistemas', fichas: ['2847563', '2847564'],
    informes: [
      { id: 'gc-001', tipo: 'GC', mes: 'Noviembre 2025', fechaEnvio: '2025-11-05', estado: 'pendiente', tieneFirmaInstructor: true, tieneFirmaCoordinador: false },
      { id: 'gf-001', tipo: 'GF', mes: 'Noviembre 2025', fechaEnvio: '2025-11-05', estado: 'validado', fechaValidacion: '2025-11-07', tieneFirmaInstructor: true, tieneFirmaCoordinador: true },
    ],
  },
  {
    id: '2', nombre: 'Carlos Rodríguez', area: 'Administración', fichas: ['2847565'],
    informes: [
      { id: 'gc-002', tipo: 'GC', mes: 'Noviembre 2025', fechaEnvio: '2025-11-03', estado: 'validado', fechaValidacion: '2025-11-06', tieneFirmaInstructor: true, tieneFirmaCoordinador: true },
      { id: 'gf-002', tipo: 'GF', mes: 'Noviembre 2025', fechaEnvio: '2025-11-03', estado: 'pendiente', tieneFirmaInstructor: true, tieneFirmaCoordinador: false },
    ],
  },
  {
    id: '3', nombre: 'Ana Martínez', area: 'Salud', fichas: ['2847566', '2847567'],
    informes: [
      { id: 'gc-003', tipo: 'GC', mes: 'Noviembre 2025', fechaEnvio: '2025-11-02', estado: 'rechazado', observaciones: 'Faltan anexos fotográficos de la obligación 3. Por favor completar la documentación.', fechaValidacion: '2025-11-04', tieneFirmaInstructor: true, tieneFirmaCoordinador: false },
      { id: 'gf-003', tipo: 'GF', mes: 'Noviembre 2025', fechaEnvio: '2025-11-02', estado: 'pendiente', tieneFirmaInstructor: true, tieneFirmaCoordinador: false },
    ],
  },
  {
    id: '4', nombre: 'Juan Pérez', area: 'Industrial', fichas: ['2847568'],
    informes: [
      { id: 'gc-004', tipo: 'GC', mes: 'Octubre 2025', fechaEnvio: '2025-10-30', estado: 'validado', fechaValidacion: '2025-11-01', tieneFirmaInstructor: true, tieneFirmaCoordinador: true },
    ],
  },
];

function EstadoBadge({ estado }) {
  if (estado === 'validado') return <span className="badge badge-verde"><CheckCircle size={12} /> Validado</span>;
  if (estado === 'rechazado') return <span className="badge badge-rojo"><XCircle size={12} /> Rechazado</span>;
  return <span className="badge badge-gris"><Clock size={12} /> Pendiente</span>;
}

export function RevisionInformesModule() {
  const [carpetaAbierta, setCarpetaAbierta] = useState(null);
  const [modalRevision, setModalRevision] = useState(null);
  const [modalFirma, setModalFirma] = useState(null);
  const [observaciones, setObservaciones] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('todos');
  const [filtroTipo, setFiltroTipo] = useState('todos');

  const totalPendientes = INSTRUCTORES.reduce((t, i) => t + i.informes.filter(inf => inf.estado === 'pendiente').length, 0);
  const totalValidados = INSTRUCTORES.reduce((t, i) => t + i.informes.filter(inf => inf.estado === 'validado').length, 0);
  const totalRechazados = INSTRUCTORES.reduce((t, i) => t + i.informes.filter(inf => inf.estado === 'rechazado').length, 0);

  const filtrar = (informes) => informes.filter(inf =>
    (filtroEstado === 'todos' || inf.estado === filtroEstado) &&
    (filtroTipo === 'todos' || inf.tipo === filtroTipo)
  );

  const handleValidar = () => {
    alert(`Informe ${modalRevision.tipo} validado exitosamente`);
    setModalRevision(null);
    setObservaciones('');
  };

  const handleRechazar = () => {
    if (!observaciones.trim()) { alert('Ingrese observaciones para el rechazo'); return; }
    alert('Informe rechazado. El instructor recibirá las observaciones.');
    setModalRevision(null);
    setObservaciones('');
  };

  return (
    <div className="revision-container">

      <div className="revision-header">
        <h1>Revisión de Informes</h1>
        <p>Gestión de carpetas de informes por instructor</p>
      </div>

      <div className="revision-metricas">
        {[
          { label: 'Total Instructores', valor: INSTRUCTORES.length, icon: <Folder size={36} color="#2563eb" />, color: '#1d4ed8' },
          { label: 'Pendientes', valor: totalPendientes, icon: <Clock size={36} color="#6b7280" />, color: '#4b5563' },
          { label: 'Validados', valor: totalValidados, icon: <CheckCircle size={36} color="#16a34a" />, color: '#15803d' },
          { label: 'Rechazados', valor: totalRechazados, icon: <XCircle size={36} color="#dc2626" />, color: '#dc2626' },
        ].map((m, i) => (
          <div key={i} className="revision-metrica-card">
            {m.icon}
            <div>
              <div className="revision-metrica-label">{m.label}</div>
              <div className="revision-metrica-valor" style={{ color: m.color }}>{m.valor}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="filtros-card">
        <h2><Filter size={18} color="#16a34a" /> Filtros</h2>
        <div className="filtros-grid">
          <div className="filtro-field">
            <label>Filtrar por estado</label>
            <select className="filtro-select" value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)}>
              <option value="todos">Todos los estados</option>
              <option value="pendiente">Pendiente</option>
              <option value="validado">Validado</option>
              <option value="rechazado">Rechazado</option>
            </select>
          </div>
          <div className="filtro-field">
            <label>Filtrar por tipo</label>
            <select className="filtro-select" value={filtroTipo} onChange={e => setFiltroTipo(e.target.value)}>
              <option value="todos">Todos los tipos</option>
              <option value="GC">GC - Gestión Contractual</option>
              <option value="GF">GF - Gestión Financiera</option>
            </select>
          </div>
        </div>
      </div>

      {INSTRUCTORES.map(inst => {
        const informesFiltrados = filtrar(inst.informes);
        const pendientes = inst.informes.filter(i => i.estado === 'pendiente').length;
        const abierta = carpetaAbierta === inst.id;

        if (informesFiltrados.length === 0 && (filtroEstado !== 'todos' || filtroTipo !== 'todos')) return null;

        return (
          <div key={inst.id} className="instructor-carpeta">
            <div className="carpeta-encabezado">
              <div className="carpeta-encabezado-izq">
                <div className="carpeta-avatar">
                  {abierta ? <FolderOpen size={24} color="#16a34a" /> : <Folder size={24} color="#16a34a" />}
                </div>
                <div>
                  <div className="carpeta-nombre">
                    {inst.nombre}
                    {pendientes > 0 && <span className="badge badge-rojo">{pendientes} pendiente(s)</span>}
                  </div>
                  <div className="carpeta-meta">{inst.area} • Fichas: {inst.fichas.join(', ')}</div>
                </div>
              </div>
              <button className="btn-abrir-carpeta" onClick={() => setCarpetaAbierta(abierta ? null : inst.id)}>
                {abierta ? 'Cerrar carpeta' : 'Abrir carpeta'}
              </button>
            </div>

            {abierta && (
              <div className="carpeta-contenido">
                <div className="carpeta-ruta">
                  <Folder size={16} />
                  /InformesMensuales/{inst.nombre.replace(' ', '')}/ ({inst.informes.length} informe(s))
                </div>

                {informesFiltrados.length === 0 ? (
                  <div className="sin-informes-msg">No hay informes con los filtros seleccionados.</div>
                ) : (
                  informesFiltrados.map(inf => (
                    <div key={inf.id} className="revision-informe-item">
                      <div className="revision-informe-top">
                        <div>
                          <div className={inf.tipo === 'GC' ? 'revision-tipo-gc' : 'revision-tipo-gf'}>
                            <div style={{ width: 8, height: 8, borderRadius: 2, background: inf.tipo === 'GC' ? '#3b82f6' : '#16a34a' }}></div>
                            {inf.tipo === 'GC' ? 'GC - Gestión Contractual' : 'GF - Gestión Financiera'}
                          </div>
                          <div className="revision-archivo">{inf.tipo}_{inst.id}_{inf.mes.replace(' ', '_')}.pdf</div>
                          <div className="revision-meta">Mes: {inf.mes}</div>
                        </div>
                        <EstadoBadge estado={inf.estado} />
                      </div>

                      <div className="revision-informe-detalles">
                        <div>
                          <div className="revision-detalle-label">Fecha de envío</div>
                          <div className="revision-detalle-valor">{inf.fechaEnvio}</div>
                        </div>
                        {inf.fechaValidacion && (
                          <div>
                            <div className="revision-detalle-label">Fecha de validación</div>
                            <div className="revision-detalle-valor">{inf.fechaValidacion}</div>
                          </div>
                        )}
                        <div>
                          <div className="revision-detalle-label">Firmas</div>
                          <div className="revision-firmas">
                            {inf.tieneFirmaInstructor && <span className="badge badge-outline">✓ Instructor</span>}
                            {inf.tieneFirmaCoordinador && <span className="badge badge-outline">✓ Coordinador</span>}
                          </div>
                        </div>
                      </div>

                      {inf.observaciones && (
                        <div className="revision-observaciones">
                          <strong>Observaciones:</strong>
                          <p>{inf.observaciones}</p>
                        </div>
                      )}

                      <div className="revision-botones">
                        <button className="btn-rev-ver"><Eye size={14} /> Ver informe</button>

                        {inf.estado === 'pendiente' && (
                          <button className="btn-rev-validar" onClick={() => { setModalRevision({ ...inf, instructorNombre: inst.nombre }); setObservaciones(''); }}>
                            <CheckCircle size={14} /> Validar / Rechazar
                          </button>
                        )}

                        {inf.estado === 'validado' && !inf.tieneFirmaCoordinador && (
                          <button className="btn-rev-validar" style={{ background: '#2563eb' }} onClick={() => setModalFirma({ ...inf, instructorNombre: inst.nombre })}>
                            <PenTool size={14} /> Agregar firma digital
                          </button>
                        )}

                        {inf.estado === 'validado' && inf.tieneFirmaCoordinador && (
                          <button className="btn-rev-descargar"><Download size={14} /> Descargar versión final</button>
                        )}

                        {inf.estado === 'rechazado' && (
                          <span className="badge badge-outline" style={{ color: '#dc2626' }}>Esperando corrección del instructor</span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* Modal validar/rechazar */}
      {modalRevision && (
        <div className="modal-overlay" onClick={() => setModalRevision(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-titulo">Revisar Informe {modalRevision.tipo}</div>
            <div className="modal-sub">{modalRevision.instructorNombre} — {modalRevision.mes}</div>
            <label style={{ fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.4rem', display: 'block' }}>Observaciones</label>
            <textarea
              className="modal-textarea"
              value={observaciones}
              onChange={e => setObservaciones(e.target.value)}
              placeholder="Ingrese observaciones (obligatorio para rechazar, opcional para validar)"
            />
            <div className="modal-botones">
              <button className="btn-modal-cancelar" onClick={() => setModalRevision(null)}>Cancelar</button>
              <button className="btn-modal-validar" onClick={handleValidar}><CheckCircle size={16} /> Validar</button>
              <button className="btn-modal-rechazar" onClick={handleRechazar}><XCircle size={16} /> Rechazar</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal firma */}
      {modalFirma && (
        <div className="modal-overlay" onClick={() => setModalFirma(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-titulo">Agregar Firma Digital del Coordinador</div>
            <div className="modal-sub">Se insertará en el documento {modalFirma.tipo}</div>
            <div className="modal-alerta-azul">
              Tu firma digital configurada en el sistema se agregará al campo designado del documento. Este archivo se guardará como versión final en la carpeta del instructor.
            </div>
            <div className="firma-preview-coord">
              <p>Vista previa de tu firma:</p>
              <div className="firma-preview-coord-box">
                <span style={{ fontStyle: 'italic', color: '#9ca3af', fontSize: '0.875rem' }}>
                  [Firma digital del coordinador cargada en configuración]
                </span>
              </div>
            </div>
            <button className="btn-modal-firma" onClick={() => { alert('Firma agregada exitosamente'); setModalFirma(null); }}>
              <PenTool size={16} /> Confirmar y agregar firma
            </button>
          </div>
        </div>
      )}

    </div>
  );
}