import React from 'react';

export function MenuItem({ icon, label, active, onClick, subItem, collapsed }) {
    return (
        <div
            onClick={onClick}
            title={collapsed ? label : ''}
            className={`flex items-center gap-3 cursor-pointer transition-all border-r-4 ${active
                    ? 'bg-blue-50 border-[#003366] text-[#003366] font-bold'
                    : 'border-transparent text-gray-600 hover:bg-gray-50 hover:text-[#003366]'
                } ${collapsed
                    ? 'justify-center px-2 py-3'
                    : `px-4 py-3 ${subItem ? 'pl-8 text-sm py-2.5' : 'text-sm'}`
                }`}
        >
            <span className={`${active ? 'text-[#003366]' : 'text-gray-400 group-hover:text-[#003366]'}`}>
                {icon}
            </span>
            {!collapsed && <span>{label}</span>}
        </div>
    );
}
