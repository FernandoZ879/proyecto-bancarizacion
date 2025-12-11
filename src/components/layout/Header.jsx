import React from 'react';
import { Menu, LogOut } from 'lucide-react';
import { STYLES } from '../../utils/constants';
import logoHeader from '../../assets/logoPrata.png';

export function Header({ user, onLogout, mobileMenuOpen, setMobileMenuOpen }) {
    return (
        <header className={`${STYLES.headerGradient} text-white shadow-md z-50 shrink-0`}>
            <div className="container mx-auto px-4 py-2 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 hover:bg-white/10 rounded transition-colors"
                        aria-label="Menú"
                    >
                        <Menu size={24} />
                    </button>

                    {/* LOGO DE LA EMPRESA */}
                    <div className="bg-white p-1 rounded-full shadow-sm">
                        <img
                            src={logoHeader}
                            alt="Logo Empresa"
                            className="w-8 h-8 object-contain"
                        />
                    </div>

                    {/* TÍTULO DE LA EMPRESA */}
                    <div className="hidden sm:block">
                        <h1 className="text-lg font-bold leading-tight tracking-tight">EMPRESA MINERA PRATA S.R.L.</h1>
                        <p className="text-xs opacity-90 uppercase tracking-wider">Gestión de Bancarización</p>
                    </div>

                    {/* Versión Móvil */}
                    <div className="sm:hidden">
                        <h1 className="text-base font-bold">PRATA S.R.L.</h1>
                    </div>
                </div>
                <div className="flex items-center gap-3 sm:gap-6 text-sm">
                    <div className="text-right hidden lg:block leading-tight">
                        <p className="font-bold text-yellow-400">{user?.name}</p>
                        <p className="text-xs opacity-90">NIT: {user?.nit} | USUARIO: {user?.usuario}</p>
                    </div>
                    <button
                        onClick={onLogout}
                        className="bg-red-700 hover:bg-red-800 p-2 rounded shadow transition-colors border border-red-800"
                        title="Cerrar Sesión"
                    >
                        <LogOut size={16} />
                    </button>
                </div>
            </div>
        </header>
    );
}
