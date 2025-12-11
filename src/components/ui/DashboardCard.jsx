import React from 'react';

export function DashboardCard({ title, icon, color, iconColor = "text-white", onClick, highlight, description }) {
    return (
        <div
            onClick={onClick}
            className={`bg-white p-8 rounded-xl shadow-md hover:shadow-2xl transition-all cursor-pointer border border-gray-100 group relative overflow-hidden ${highlight ? 'ring-2 ring-yellow-400 transform scale-105' : 'hover:-translate-y-1'
                }`}
        >
            <div className={`absolute top-0 right-0 p-4 opacity-10 ${iconColor}`}>{icon}</div>
            <div className={`w-20 h-20 rounded-2xl ${color} ${iconColor} flex items-center justify-center mb-6 shadow-inner group-hover:rotate-3 transition-transform`}>
                {icon}
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#003366] transition-colors">{title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
                {description || "Acceda al módulo para realizar sus gestiones tributarias correspondientes."}
            </p>
            {highlight && (
                <span className="absolute top-4 right-4 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500"></span>
                </span>
            )}
        </div>
    );
}
