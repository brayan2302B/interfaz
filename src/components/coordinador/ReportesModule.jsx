import { useState } from 'react';
import { Download, FileText, BarChart3, TrendingUp } from 'lucide-react';
import './ReportesModule.css';

const DATA_CUMPLIMIENTO = [
  { instructor: 'María G.', aprobados: 11, rechazados: 1, total: 12 },
  { instructor: 'Carlos R.', aprobados: 10, rechazados: 0, total: 10 },
  { instructor: 'Ana M.', aprobados: 12, rechazados: 2, total: 14 },
  { instructor: 'Juan P.', aprobados: 9, rechazados: 2, total: 11 },
  { instructor: 'Laura S.', aprobados: 11, rechazados: 2, total: 13 },
];

const DATA_ESTADOS = [
  { name: 'Aprobados', value: 53, color: '#10b981' },
  { name: 'Rechazados', value: 7, color: '#ef4444' },
  { name: 'Pendientes', value: 8, color: '#eab308' },
];

const ACTIVIDADES = [
  { id: 1, instructor: 'María González', accion: 'Informe octubre aprobado', fecha: '2025-10-30' },
  { id: 2, instructor: 'Carlos Rodríguez', accion: 'Evidencias validadas - Ficha 2847563', fecha: '2025-10-29' },
  { id: 3, instructor: 'Ana Martínez', accion: 'Informe septiembre aprobado', fecha: '2025-10-28' },
];

const METRICAS = { total: 68, aprobados: 53, rechazados: 7, pendientes: 8, cumplimiento: 85 };
const TOTAL_PIE = DATA_ESTADOS.reduce((s, d) => s + d.value, 0);

export function ReportesModule() {
  const [filtroInstructor, setFiltroInstructor] = useState('all');
  const [filtroMes, setFiltroMes] = useState('all');
  const [filtroArea, setFiltroArea] = useState('all');

  return (
    <div className="reportes-container">

      <div className="reportes-header">
        <div>
          <h1>Reportes y Estadísticas</h1>
          <p>Análisis de cumplimiento y métricas del sistema</p>
        </div>
        <button className="btn-exportar-reporte">
          <Download size={16} /> Exportar reporte
        </button>
      </div>

      {/* Filtros */}
      <div className="filtros-reportes">
        <h2>Filtros de Consulta</h2>
        <div className="filtros-reportes-grid">
          <div className="filtro-field">
            <label>Instructor</label>
            <select className="filtro-select" value={filtroInstructor} onChange={e => setFiltroInstructor(e.target.value)}>
              <option value="all">Todos</option>
              <option value="1">María González</option>
              <option value="2">Carlos Rodríguez</option>
              <option value="3">Ana Martínez</option>
            </select>
          </div>
          <div className="filtro-field">
            <label>Mes</label>
            <select className="filtro-select" value={filtroMes} onChange={e => setFiltroMes(e.target.value)}>
              <option value="all">Todos</option>
              <option value="10">Octubre</option>
              <option value="11">Noviembre</option>
              <option value="12">Diciembre</option>
            </select>
          </div>
          <div className="filtro-field">
            <label>Área de formación</label>
            <select className="filtro-select" value={filtroArea} onChange={e => setFiltroArea(e.target.value)}>
              <option value="all">Todas</option>
              <option value="sistemas">Sistemas e Informática</option>
              <option value="admin">Administración</option>
              <option value="salud">Salud</option>
            </select>
          </div>
          <div className="filtro-field">
            <label>&nbsp;</label>
            <button className="btn-rev-validar" style={{ width: '100%', justifyContent: 'center' }}>
              Aplicar filtros
            </button>
          </div>
        </div>
      </div>

      {/* Métricas */}
      <div className="reportes-metricas">
        {[
          { label: 'Total Informes', valor: METRICAS.total, color: '#1d4ed8', icon: <FileText size={28} color="#2563eb" /> },
          { label: 'Aprobados', valor: METRICAS.aprobados, color: '#15803d', icon: <span style={{ fontSize: '1.5rem' }}>✓</span> },
          { label: 'Rechazados', valor: METRICAS.rechazados, color: '#dc2626', icon: <span style={{ fontSize: '1.5rem' }}>✗</span> },
          { label: 'Pendientes', valor: METRICAS.pendientes, color: '#d97706', icon: <span style={{ fontSize: '1.5rem' }}>⏱</span> },
          { label: 'Cumplimiento', valor: `${METRICAS.cumplimiento}%`, color: '#7c3aed', icon: <TrendingUp size={28} color="#7c3aed" /> },
        ].map((m, i) => (
          <div key={i} className="reporte-metrica-card">
            <div style={{ marginBottom: '0.5rem' }}>{m.icon}</div>
            <div className="reporte-metrica-valor" style={{ color: m.color }}>{m.valor}</div>
            <div className="reporte-metrica-label">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Gráficos */}
      <div className="graficos-grid">

        <div className="grafico-card">
          <div className="grafico-card-header">
            <h2>Cumplimiento por Instructor</h2>
            <p>Comparativo de informes presentados</p>
          </div>
          <div className="grafico-card-body">
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem' }}>
                <div style={{ width: 12, height: 12, background: '#10b981', borderRadius: 2 }}></div> Aprobados
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem' }}>
                <div style={{ width: 12, height: 12, background: '#ef4444', borderRadius: 2 }}></div> Rechazados
              </div>
            </div>
            <div className="bar-chart-manual">
              {DATA_CUMPLIMIENTO.map((d, i) => {
                const maxTotal = Math.max(...DATA_CUMPLIMIENTO.map(x => x.total));
                const aprobadosPct = (d.aprobados / maxTotal) * 100;
                const rechazadosPct = (d.rechazados / maxTotal) * 100;
                return (
                  <div key={i} className="bar-row">
                    <div className="bar-label">{d.instructor}</div>
                    <div className="bar-track">
                      <div className="bar-fill-verde" style={{ width: `${aprobadosPct}%` }}>{d.aprobados}</div>
                      {d.rechazados > 0 && <div className="bar-fill-rojo" style={{ width: `${rechazadosPct}%` }}>{d.rechazados}</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grafico-card">
          <div className="grafico-card-header">
            <h2>Distribución de Estados</h2>
            <p>Estado actual de los informes</p>
          </div>
          <div className="grafico-card-body">
            <div className="pie-leyenda">
              {DATA_ESTADOS.map((d, i) => {
                const pct = Math.round((d.value / TOTAL_PIE) * 100);
                return (
                  <div key={i}>
                    <div className="pie-leyenda-item">
                      <div className="pie-dot" style={{ background: d.color }}></div>
                      <span className="pie-nombre">{d.name}</span>
                      <span className="pie-valor">{d.value}</span>
                      <span className="pie-pct">{pct}%</span>
                    </div>
                    <div style={{ paddingLeft: '1.75rem', marginTop: '0.3rem' }}>
                      <div className="pie-barra" style={{ background: d.color, width: `${pct}%`, opacity: 0.8 }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f9fafb', borderRadius: '0.75rem', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: '#15803d' }}>{METRICAS.cumplimiento}%</div>
              <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>Tasa de cumplimiento general</div>
            </div>
          </div>
        </div>

      </div>

      {/* Actividades recientes */}
      <div className="actividades-card">
        <div className="coord-card-header" style={{ padding: '1rem 1.5rem 0.75rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BarChart3 size={18} color="#2563eb" /> Actividades Recientes
          </h2>
          <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Historial de acciones en el sistema</p>
        </div>
        {ACTIVIDADES.map(a => (
          <div key={a.id} className="actividad-row">
            <div className="actividad-izq">
              <div className="actividad-icon-wrap">
                <BarChart3 size={18} color="#2563eb" />
              </div>
              <div>
                <div className="actividad-nombre">{a.instructor}</div>
                <div className="actividad-accion">{a.accion}</div>
              </div>
            </div>
            <div className="actividad-fecha">{a.fecha}</div>
          </div>
        ))}
      </div>

      {/* Exportar */}
      <div className="exportar-card">
        <div className="coord-card-header" style={{ padding: '1rem 1.5rem 0.75rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700 }}>Exportar Reportes</h2>
          <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Generar archivos para descarga</p>
        </div>
        <div className="exportar-btns">
          <button className="btn-exportar-tipo"><Download size={14} /> Exportar a PDF</button>
          <button className="btn-exportar-tipo"><Download size={14} /> Exportar a Excel</button>
          <button className="btn-exportar-tipo"><Download size={14} /> Reporte completo</button>
        </div>
      </div>

    </div>
  );
}