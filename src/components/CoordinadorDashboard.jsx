import { useState } from 'react';
import { HeaderCoord } from './coordinador/HeaderCoord.jsx';
import { DashboardCoordHome } from './coordinador/DashboardCoordHome.jsx';
import { RevisionInformesModule } from './coordinador/RevisionInformesModule.jsx';
import { ReportesModule } from './coordinador/ReportesModule.jsx';
import { UsuariosModule } from './coordinador/UsuariosModule.jsx';
import { ConfiguracionCoordModule } from './coordinador/ConfiguracionCoordModule.jsx';
import { AsistenteIACoordModule } from './coordinador/AsistenteIACoordModule.jsx';

export function CoordinadorDashboard({ userName, onLogout }) {
  const [activeModule, setActiveModule] = useState('inicio');

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb' }}>
      <HeaderCoord userName={userName} activeModule={activeModule} onModuleChange={setActiveModule} onLogout={onLogout} />
      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '1.5rem 1rem' }}>
        {activeModule === 'inicio' && <DashboardCoordHome />}
        {activeModule === 'revision-informes' && <RevisionInformesModule />}
        {activeModule === 'reportes' && <ReportesModule />}
        {activeModule === 'usuarios' && <UsuariosModule />}
        {activeModule === 'configuracion' && <ConfiguracionCoordModule />}
        {activeModule === 'asistente-ia' && <AsistenteIACoordModule />}
      </main>
    </div>
  );
}