import React from 'react';
import { Home, FileSpreadsheet, Check, Search, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { MenuItem } from './MenuItem';

export function Sidebar({ view, activeModule, mobileMenuOpen, setMobileMenuOpen, onNavigateTo, onGoHome, collapsed, setCollapsed }) {
    return (
        <>
            {mobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
                    onClick={() => setMobileMenuOpen(false)}
                />
            )}

            <aside className={`
        fixed md:static inset-y-0 left-0 z-50 bg-white shadow-xl flex flex-col border-r border-gray-200
        transform transition-all duration-300 ease-in-out
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        ${collapsed ? 'w-16' : 'w-64'}
      `}>
                <div className={`p-4 bg-gray-50 border-b border-gray-200 flex ${collapsed ? 'justify-center' : 'justify-between'} items-center h-14`}>
                    {!collapsed && <h3 className="text-[#003366] font-bold text-sm uppercase tracking-wide whitespace-nowrap overflow-hidden">Menú Principal</h3>}
                    <button
                        onClick={() => setMobileMenuOpen(false)}
                        className="md:hidden p-1 hover:bg-gray-200 rounded"
                    >
                        <X size={20} className="text-gray-600" />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto py-2 overflow-x-hidden">
                    <MenuItem
                        icon={<Home size={18} />}
                        label="INICIO"
                        active={view === 'dashboard'}
                        onClick={onGoHome}
                        collapsed={collapsed}
                    />

                    {view === 'bancarizacion' && (
                        <div className="mt-2">
                            {!collapsed && (
                                <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-widest border-t border-gray-100 mt-2 pt-4 whitespace-nowrap overflow-hidden">
                                    Módulo Bancarización
                                </div>
                            )}
                            {collapsed && <div className="border-t border-gray-100 mt-2 pt-2 mx-2"></div>}

                            <MenuItem
                                icon={<Check size={16} />}
                                label="Registro Bancarización"
                                active={activeModule === 'registro_bancarizacion'}
                                subItem
                                onClick={() => onNavigateTo('registro_bancarizacion')}
                                collapsed={collapsed}
                            />
                            <MenuItem
                                icon={<FileSpreadsheet size={16} />}
                                label="Control Transacciones"
                                active={activeModule === 'control_transacciones'}
                                subItem
                                onClick={() => onNavigateTo('control_transacciones')}
                                collapsed={collapsed}
                            />
                            <MenuItem
                                icon={<Search size={16} />}
                                label="Consultas"
                                active={activeModule === 'consultas'}
                                subItem
                                onClick={() => onNavigateTo('consultas')}
                                collapsed={collapsed}
                            />
                        </div>
                    )}
                </nav>

                {/* Botón de colapso (Solo Desktop) */}
                <div className="hidden md:flex p-2 border-t border-gray-200 justify-end">
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors w-full flex justify-center"
                        title={collapsed ? "Expandir menú" : "Colapsar menú"}
                    >
                        {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                    </button>
                </div>

                {!collapsed && (
                    <div className="p-4 bg-gray-50 border-t border-gray-200 text-xs text-center text-gray-500 whitespace-nowrap overflow-hidden">
                        © 2025 EMPRESA MINERA PRATA S.R.L.
                    </div>
                )}
            </aside>
        </>
    );
}
