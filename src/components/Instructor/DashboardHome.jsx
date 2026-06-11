import { AlertCircle, FileText, Clock, CheckCircle, FolderOpen, TrendingUp, Lock, Unlock } from 'lucide-react';
import './DashboardHome.css';

export function DashboardHome() {
  const periodo = {
    habilitado: true,
    fechaLimite: '2025-11-30',
    fechaApertura: '2025-12-01',
    mesActual: 'Noviembre 2025',
  };

  const alertas = [
    { mensaje: 'Informes GC y GF de noviembre deben enviarse antes del 30/11/2025', urgencia: 'alta' },
    { mensaje: 'Recuerda configurar tu firma digital en Configuración', urgencia: 'media' },
  ];

  const metricas = {
    enviados: 18,
    pendientes: 2,
    cumplimiento: 92,
  };

  const diasRestantes = Math.ceil((new Date(periodo.fechaLimite) - new Date()) / (1000 * 60 * 60 * 24));

  return (
    <div className="dashboard-home">

      <div className="dashboard-titulo">
        <h1>Panel de Control del Instructor</h1>
        <p>Sistema STIMI - Regional Huila, Centro de Gestión y Desarrollo Sostenible Surcolombiano</p>
      </div>

      {/* Banner estado */}
      <div className={`banner ${periodo.habilitado ? 'habilitado' : 'bloqueado'}`}>
        <div className={`banner-icono ${periodo.habilitado ? 'verde' : 'rojo'}`}>
          {periodo.habilitado
            ? <Unlock size={24} color="#fff" />
            : <Lock size={24} color="#fff" />
          }
        </div>
        <div className="banner-contenido">
          <h2>{periodo.habilitado ? 'Sistema Habilitado para Carga de Informes' : 'Sistema Deshabilitado para Carga de Informes'}</h2>
          {periodo.habilitado ? (
            <>
              <p>Período de carga: <strong>{periodo.mesActual}</strong></p>
              <p>Fecha límite: <strong>{new Date(periodo.fechaLimite).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</strong></p>
              <div className="banner-badges">
                <span className="badge badge-azul">🟦 GTH-F-062 V10 (GC - Gestión Contractual)</span>
                <span className="badge badge-verde">🟩 Formato GF (Gestión Financiera)</span>
                <span className="badge badge-verde">Activo</span>
              </div>
              <div className="banner-timer">
                <span>
                  <Clock size={18} color="#d97706" />
                  {diasRestantes > 0
                    ? `Quedan ${diasRestantes} día${diasRestantes !== 1 ? 's' : ''} para el cierre`
                    : diasRestantes === 0
                    ? '¡Último día para enviar informes!'
                    : 'Período cerrado'}
                </span>
                {diasRestantes <= 5 && diasRestantes > 0 && (
                  <span className="badge badge-rojo">Urgente</span>
                )}
              </div>
              <p className="banner-nota">📌 <strong>Importante:</strong> Recuerda firmar digitalmente ambos informes antes de enviar.</p>
            </>
          ) : (
            <>
              <p>El período de carga de informes se encuentra cerrado actualmente.</p>
              <p>📅 El sistema se habilitará el: <strong>{new Date(periodo.fechaApertura).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</strong></p>
            </>
          )}
        </div>
      </div>

      {/* Alertas */}
      {periodo.habilitado && (
        <div className="alertas">
          <h2>Recordatorios y Alertas</h2>
          {alertas.map((alerta, i) => (
            <div key={i} className={`alerta-item ${alerta.urgencia}`}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <AlertCircle size={16} />
                <span>{alerta.mensaje}</span>
              </div>
              {alerta.urgencia === 'alta' && <span className="badge badge-rojo">Urgente</span>}
            </div>
          ))}
        </div>
      )}

      {/* Métricas */}
      <div className="metricas-grid">
        <div className="metrica-card">
          <div className="metrica-icono verde"><CheckCircle size={24} color="#16a34a" /></div>
          <div>
            <div className="metrica-label">Informes Enviados</div>
            <div className="metrica-valor verde">{metricas.enviados}</div>
            <div className="metrica-sub">En el año</div>
          </div>
        </div>
        <div className="metrica-card">
          <div className="metrica-icono amarillo"><Clock size={24} color="#d97706" /></div>
          <div>
            <div className="metrica-label">Informes Pendientes</div>
            <div className="metrica-valor amarillo">{metricas.pendientes}</div>
            <div className="metrica-sub">Por enviar</div>
          </div>
        </div>
        <div className="metrica-card">
          <div className="metrica-icono azul"><TrendingUp size={24} color="#1d4ed8" /></div>
          <div>
            <div className="metrica-label">Cumplimiento Anual</div>
            <div className="metrica-valor azul">{metricas.cumplimiento}%</div>
            <div className="metrica-sub">2025</div>
          </div>
        </div>
      </div>

      {/* Estado informes */}
      <div className="card">
        <div className="card-header">
          <h2><FolderOpen size={18} color="#2563eb" /> Estado de Informes del Mes Actual</h2>
          <p>Carpeta: /InformesMensuales/TuNombre/{periodo.mesActual.replace(' ', '_')}/</p>
        </div>
        <div className="card-body">
          <div className="informe-fila azul">
            <div className="informe-izq">
              <div className="informe-icono azul"><FileText size={24} color="#2563eb" /></div>
              <div>
                <div className="informe-nombre azul">
                  <span className="punto azul"></span>
                  GC - Gestión Contractual (GTH-F-062 V10)
                </div>
                <div className="informe-meta">Mes: Noviembre 2025 • Fecha límite: 30/11/2025</div>
              </div>
            </div>
            <div className="informe-der">
              <span className="badge badge-gris"><Clock size={12} /> Pendiente</span>
              {periodo.habilitado && <button className="btn-generar azul">Generar informe</button>}
            </div>
          </div>

          <div className="informe-fila verde">
            <div className="informe-izq">
              <div className="informe-icono verde"><FileText size={24} color="#16a34a" /></div>
              <div>
                <div className="informe-nombre verde">
                  <span className="punto verde"></span>
                  GF - Gestión Financiera
                </div>
                <div className="informe-meta">Mes: Noviembre 2025 • Fecha límite: 30/11/2025</div>
              </div>
            </div>
            <div className="informe-der">
              <span className="badge badge-gris"><Clock size={12} /> Pendiente</span>
              {periodo.habilitado && <button className="btn-generar verde">Generar informe</button>}
            </div>
          </div>

          <div className="informe-aprobado">
            <CheckCircle size={16} color="#16a34a" />
            Último informe aprobado: GC - Octubre 2025 (01/11/2025)
          </div>
        </div>
      </div>

      {/* Accesos rápidos */}
      <div className="card">
        <div className="card-header">
          <h2>Accesos Rápidos</h2>
          <p>Funciones principales del sistema</p>
        </div>
        <div className="card-body">
          <div className="accesos-grid">
            <button className="btn-acceso azul" disabled={!periodo.habilitado}>
              <FileText size={20} />
              <div className="btn-acceso-texto">
                <div>Generar Informe GC</div>
                <div>GTH-F-062 V10</div>
              </div>
            </button>
            <button className="btn-acceso verde" disabled={!periodo.habilitado}>
              <FileText size={20} />
              <div className="btn-acceso-texto">
                <div>Generar Informe GF</div>
                <div>Gestión Financiera</div>
              </div>
            </button>
            <button className="btn-acceso outline">
              <FolderOpen size={20} />
              <div className="btn-acceso-texto">
                <div>Mis Informes</div>
                <div>Ver historial</div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Info institucional */}
      <div className="info-inst">
        <div className="info-inst-icono">SENA</div>
        <div>
          <h3>Servicio Nacional de Aprendizaje - SENA</h3>
          <p>Regional Huila • Centro de Gestión y Desarrollo Sostenible Surcolombiano • Sede Yamboro</p>
          <div className="info-badges">
            <span className="badge badge-outline">Sistema STIMI v1.0.0</span>
            <span className="badge badge-outline">Instructor</span>
          </div>
        </div>
      </div>

    </div>
  );
}