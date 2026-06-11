import { useState } from 'react';
import { Header } from './instructor/Header.jsx';
import { DashboardHome } from './instructor/DashboardHome.jsx';
import { InformesModule } from './instructor/InformesModule.jsx';
import { ConfiguracionModule } from './instructor/ConfiguracionModule.jsx';
import { AsistenteIAModule } from './instructor/AsistenteIAModule.jsx';
import { PerfilModule } from './instructor/PerfilModule.jsx';

export function InstructorDashboard({ userName, onLogout }) {
  const [activeModule, setActiveModule] = useState('inicio');

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb' }}>
      <Header
        userName={userName}
        activeModule={activeModule}
        onModuleChange={setActiveModule}
        onLogout={onLogout}
      />
      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '1.5rem 1rem' }}>
        {activeModule === 'inicio' && <DashboardHome />}
        {activeModule === 'informes' && <InformesModule />}
        {activeModule === 'configuracion' && <ConfiguracionModule />}
        {activeModule === 'asistente-ia' && <AsistenteIAModule />}
        {activeModule === 'perfil' && <PerfilModule userName={userName} />}
      </main>
    </div>
  );
}