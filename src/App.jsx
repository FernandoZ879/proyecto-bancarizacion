import React, { useState } from 'react';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import LoginScreen from './modules/auth/LoginScreen';
import DashboardView from './modules/dashboard/DashboardView';
import ControlTransaccionesView from './modules/bancarizacion/views/ControlTransaccionesView';
import RegistroBancarizacionView from './modules/bancarizacion/views/RegistroBancarizacionView';
import ConsultasView from './modules/bancarizacion/views/ConsultasView';
import { INITIAL_TRANSACTIONS } from './data/mockData';

export default function App() {
  const [view, setView] = useState('login');
  const [activeModule, setActiveModule] = useState('control_transacciones');
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [contratos, setContratos] = useState(INITIAL_TRANSACTIONS);

  const [periodosBancarizacion, setPeriodosBancarizacion] = useState([
    {
      id: 1,
      periodo: 'OCTUBRE',
      gestion: '2024',
      fechaIni: '01/10/2024',
      fechaPresentacion: '31/10/2024',
      estado: 'CREADO',
      cantCompras: 0,
      cantVentas: 0,
      importeCompras: 0,
      importeVentas: 0
    }
  ]);
  const [activePeriodoId, setActivePeriodoId] = useState(null);
  const [comprasBancarizacion, setComprasBancarizacion] = useState([]);
  const [ventasBancarizacion, setVentasBancarizacion] = useState([]);

  const handleLogin = (nit, usuario) => {
    setUser({ nit, usuario, name: 'Adiel Clever Ramos Merlos' });
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setView('login');
    setActiveModule('');
    setMobileMenuOpen(false);
  };

  const navigateTo = (moduleName) => {
    setView('bancarizacion');
    setActiveModule(moduleName);
    setActivePeriodoId(null);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800 text-sm flex flex-col">
      {view === 'login' && <LoginScreen onLogin={handleLogin} />}

      {view !== 'login' && (
        <div className="flex h-screen flex-col overflow-hidden">
          <Header
            user={user}
            onLogout={handleLogout}
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
          />

          <div className="flex flex-1 overflow-hidden relative">
            <Sidebar
              view={view}
              activeModule={activeModule}
              mobileMenuOpen={mobileMenuOpen}
              setMobileMenuOpen={setMobileMenuOpen}
              onNavigateTo={navigateTo}
              onGoHome={() => { setView('dashboard'); setMobileMenuOpen(false); }}
              collapsed={sidebarCollapsed}
              setCollapsed={setSidebarCollapsed}
            />

            <main className="flex-1 overflow-y-auto bg-[#f3f4f6] p-2 sm:p-4 relative">
              {view === 'dashboard' ? (
                <DashboardView onSelectModule={() => navigateTo('control_transacciones')} />
              ) : (
                <>
                  {activeModule === 'control_transacciones' && (
                    <ControlTransaccionesView
                      contratos={contratos}
                      setContratos={setContratos}
                      sidebarCollapsed={sidebarCollapsed}
                      setSidebarCollapsed={setSidebarCollapsed}
                    />
                  )}
                  {activeModule === 'registro_bancarizacion' && (
                    <RegistroBancarizacionView
                      periodos={periodosBancarizacion}
                      setPeriodos={setPeriodosBancarizacion}
                      activePeriodoId={activePeriodoId}
                      setActivePeriodoId={setActivePeriodoId}
                      compras={comprasBancarizacion}
                      setCompras={setComprasBancarizacion}
                      ventas={ventasBancarizacion}
                      setVentas={setVentasBancarizacion}
                    />
                  )}
                  {activeModule === 'consultas' && (
                    <ConsultasView
                      contratos={contratos}
                      periodos={periodosBancarizacion}
                      compras={comprasBancarizacion}
                      ventas={ventasBancarizacion}
                    />
                  )}
                </>
              )}
            </main>
          </div>
        </div>
      )}
    </div>
  );
}