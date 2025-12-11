import React from 'react';
import { FileText, FileSpreadsheet, Menu, User } from 'lucide-react';
import { DashboardCard } from '../../components/ui/DashboardCard';

export default function DashboardView({ onSelectModule }) {
    return (
        <div className="max-w-6xl mx-auto animate-fade-in-up">
            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-200 mb-6 sm:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-lg sm:text-2xl font-bold text-[#003366] mb-1">Bienvenido al Portal del Contribuyente</h2>
                    <p className="text-gray-500 text-xs">Seleccione un módulo para comenzar sus operaciones.</p>
                </div>
                <div className="text-right hidden md:block">
                    <p className="text-xs font-bold text-gray-400">FECHA ACTUAL</p>
                    <p className="text-lg font-bold text-[#003366]">{new Date().toLocaleDateString()}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                <DashboardCard title="Sistema de Facturación" icon={<FileText size={40} />} color="bg-blue-600" />
                <DashboardCard
                    title="Registro Auxiliar de Bancarización"
                    icon={<FileSpreadsheet size={40} />}
                    color="bg-[#fbbf24] text-[#003366]"
                    iconColor="text-[#003366]"
                    onClick={onSelectModule}
                    highlight
                    description="Gestión de compras, ventas y contratos bancarizados."
                />
                <DashboardCard title="Declaraciones Juradas" icon={<FileText size={40} />} color="bg-indigo-600" />
                <DashboardCard title="Buzón Tributario" icon={<Menu size={40} />} color="bg-gray-600" />
                <DashboardCard title="Padrón Biométrico" icon={<User size={40} />} color="bg-purple-500" />
            </div>
        </div>
    );
}
