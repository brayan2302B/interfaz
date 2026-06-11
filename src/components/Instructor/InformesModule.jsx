import { useState } from 'react';
import { FileText, Eye, Send, CheckCircle, XCircle, Clock, Folder, FolderOpen, Download, FilePlus } from 'lucide-react';
import './InformesModule.css';

const CARPETAS = [
  {
    mes: 'Noviembre', año: '2025', nombreCarpeta: 'Noviembre_2025',
    informes: [
      { id: 'gc-nov-2025', tipo: 'GC', estado: 'borrador', fechaCreacion: '2025-11-05', tieneFirma: false },
      { id: 'gf-nov-2025', tipo: 'GF', estado: 'borrador', fechaCreacion: '2025-11-05', tieneFirma: false },
    ],
  },
  {
    mes: 'Octubre', año: '2025', nombreCarpeta: 'Octubre_2025',
    informes: [
      { id: 'gc-oct-2025', tipo: 'GC', estado: 'validado', fechaCreacion: '2025-10-28', fechaEnvio: '2025-10-30', fechaValidacion: '2025-11-01', tieneFirma: true },
      { id: 'gf-oct-2025', tipo: 'GF', estado: 'validado', fechaCreacion: '2025-10-28', fechaEnvio: '2025-10-30', fechaValidacion: '2025-11-02', tieneFirma: true },
    ],
  },
  {
    mes: 'Septiembre', año: '2025', nombreCarpeta: 'Septiembre_2025',
    informes: [
      { id: 'gc-sep-2025', tipo: 'GC', estado: 'validado', fechaCreacion: '2025-09-27', fechaEnvio: '2025-09-29', tieneFirma: true },
      { id: 'gf-sep-2025', tipo: 'GF', estado: 'rechazado', fechaCreacion: '2025-09-27', fechaEnvio: '2025-09-29', observaciones: 'Planilla PILA no adjuntada. Por favor completar documentación.', tieneFirma: true },
    ],
  },
];

function EstadoBadge({ estado }) {
  if (estado === 'validado') return <span className="badge badge-verde"><CheckCircle size={12} /> Validado</span>;
  if (estado === 'borrador') return <span className="badge badge-gris"><Clock size={12} /> Borrador</span>;
  if (estado === 'enviado') return <span className="badge badge-azul"><Send size={12} /> Enviado</span>;
  if (estado === 'rechazado') return <span className="badge badge-rojo"><XCircle size={12} /> Rechazado</span>;
  return null;
}

export function InformesModule() {
  const [carpetaExpandida, setCarpetaExpandida] = useState(null);

  const toggleCarpeta = (nombre) => {
    setCarpetaExpandida(carpetaExpandida === nombre ? null : nombre);
  };

  const handleEnviar = (id) => {
    if (window.confirm('¿Está seguro de enviar este informe para revisión?\n\nAsegúrate de haber incluido tu firma digital.')) {
      alert('Informe enviado exitosamente');
    }
  };

  return (
    <div className="informes-container">

      <div className="informes-header">
        <div>
          <h1>Mis Informes</h1>
          <p>Gestión de informes GC y GF por período</p>
        </div>
        <div className="informes-acciones">
          <button className="btn-generar-gc">
            <FilePlus size={16} /> Generar Informe GC
          </button>
          <button className="btn-generar-gf">
            <FilePlus size={16} /> Generar Informe GF
          </button>
        </div>
      </div>

      <div className="ruta-explorador">
        <Folder size={16} />
        /InformesMensuales/TuNombre/
      </div>

      <div className="carpetas-lista">
        {CARPETAS.map((carpeta) => {
          const expandida = carpetaExpandida === carpeta.nombreCarpeta;
          const pendientes = carpeta.informes.filter(i => i.estado === 'borrador' || i.estado === 'rechazado').length;
          const validados = carpeta.informes.filter(i => i.estado === 'validado').length;

          return (
            <div key={carpeta.nombreCarpeta} className="carpeta-card">
              <div className="carpeta-header" onClick={() => toggleCarpeta(carpeta.nombreCarpeta)}>
                <div className="carpeta-header-izq">
                  {expandida
                    ? <FolderOpen size={24} color="#d97706" />
                    : <Folder size={24} color="#d97706" />
                  }
                  <div className="carpeta-info">
                    <h3>
                      {carpeta.mes} {carpeta.año}
                      {pendientes > 0 && <span className="badge badge-rojo">{pendientes} pendiente(s)</span>}
                    </h3>
                    <p>{carpeta.nombreCarpeta}/ ({carpeta.informes.length} archivo(s))</p>
                  </div>
                </div>
                <div className="carpeta-header-der">
                  <span className="badge badge-outline">{validados} validado(s)</span>
                  <span className="chevron">{expandida ? '▼' : '▶'}</span>
                </div>
              </div>

              {expandida && (
                <div className="carpeta-body">
                  {carpeta.informes.length === 0 ? (
                    <div className="carpeta-vacia">
                      <Folder size={40} color="#d1d5db" />
                      <p>No hay informes en esta carpeta</p>
                    </div>
                  ) : (
                    carpeta.informes.map((informe) => (
                      <div key={informe.id} className="informe-item">
                        <div className="informe-item-top">
                          <div>
                            <div className={informe.tipo === 'GC' ? 'informe-tipo-gc' : 'informe-tipo-gf'}>
                              <div style={{ width: 8, height: 8, borderRadius: 2, background: informe.tipo === 'GC' ? '#3b82f6' : '#16a34a' }}></div>
                              {informe.tipo}
                            </div>
                            <div className="informe-nombre-archivo">
                              {informe.tipo}_{carpeta.nombreCarpeta}.pdf
                            </div>
                            <div className="informe-fecha">
                              Creado: {informe.fechaCreacion}
                              {informe.fechaEnvio && ` • Enviado: ${informe.fechaEnvio}`}
                            </div>
                          </div>
                          <EstadoBadge estado={informe.estado} />
                        </div>

                        {informe.observaciones && (
                          <div className="informe-observaciones">
                            <strong>Observaciones del coordinador:</strong>
                            <p>{informe.observaciones}</p>
                          </div>
                        )}

                        <div className={`informe-firma ${informe.tieneFirma ? 'firma-ok' : 'firma-no'}`}>
                          {informe.tieneFirma
                            ? <CheckCircle size={14} />
                            : <XCircle size={14} />
                          }
                          Firma digital {informe.tieneFirma ? 'incluida' : 'no incluida'}
                        </div>

                        <div className="informe-botones">
                          <button className="btn-ver"><Eye size={14} /> Ver informe</button>

                          {informe.estado === 'borrador' && (
                            <>
                              <button className="btn-editar"><FileText size={14} /> Editar</button>
                              <button
                                className="btn-enviar"
                                onClick={() => handleEnviar(informe.id)}
                                disabled={!informe.tieneFirma}
                              >
                                <Send size={14} /> Enviar para revisión
                              </button>
                            </>
                          )}

                          {informe.estado === 'rechazado' && (
                            <button className="btn-corregir"><FileText size={14} /> Corregir y reenviar</button>
                          )}

                          {informe.estado === 'validado' && (
                            <button className="btn-descargar"><Download size={14} /> Descargar versión final</button>
                          )}

                          {informe.estado === 'enviado' && (
                            <span className="badge-espera"><Clock size={12} /> Esperando validación del coordinador</span>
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
      </div>

      <div className="ayuda-card">
        <FileText size={22} color="#2563eb" style={{ flexShrink: 0 }} />
        <div>
          <h4>Sistema de Carpetas</h4>
          <p>Tus informes se organizan automáticamente por mes y año. Cada carpeta contiene dos archivos: GC (Gestión Contractual - GTH-F-062 V10) y GF (Gestión Financiera). Recuerda incluir tu firma digital antes de enviar los informes para revisión.</p>
        </div>
      </div>

    </div>
  );
}