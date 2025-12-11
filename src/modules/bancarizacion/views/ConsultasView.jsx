import React, { useState } from 'react';
import { Search, FileText, Printer } from 'lucide-react';
import { STYLES } from '../../../utils/constants';

export default function ConsultasView({ contratos, periodos, compras, ventas }) {
    const [selectedGestion, setSelectedGestion] = useState('2024');
    const [selectedPeriodo, setSelectedPeriodo] = useState('');
    const [consulted, setConsulted] = useState(false);

    const gestiones = [...new Set(periodos.map(p => p.gestion))].sort().reverse();

    const allPeriodos = [...new Set(periodos.map(p => p.periodo))];

    const handleConsultar = () => {
        setConsulted(true);
    };

    const resultados = periodos.filter(p => {
        if (selectedGestion && p.gestion !== selectedGestion) return false;
        if (selectedPeriodo && p.periodo !== selectedPeriodo) return false;
        return (p.cantCompras > 0 || p.cantVentas > 0);
    });

    return (
        <div className={`${STYLES.card} h-full flex flex-col`}>
            <div className="p-2 sm:p-4 border-b border-gray-200 bg-gray-50 flex items-center gap-2 shadow-sm">
                <Search className="text-[#003366]" size={20} />
                <h2 className="text-sm sm:text-lg font-bold text-[#003366] uppercase">Consultas de Bancarización</h2>
            </div>

            <div className="p-2 sm:p-6 bg-gray-50/50 flex-1 overflow-y-auto">
                <div className="bg-white p-4 sm:p-6 rounded-lg border border-blue-100 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 shadow-sm">
                    <div>
                        <label className={STYLES.label}>Gestión:</label>
                        <select
                            value={selectedGestion}
                            onChange={(e) => setSelectedGestion(e.target.value)}
                            className={STYLES.input}
                        >
                            <option value="">TODAS</option>
                            {gestiones.map(g => (
                                <option key={g} value={g}>{g}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className={STYLES.label}>Periodo:</label>
                        <select
                            value={selectedPeriodo}
                            onChange={(e) => setSelectedPeriodo(e.target.value)}
                            className={STYLES.input}
                        >
                            <option value="">TODOS</option>
                            {allPeriodos.map(p => (
                                <option key={p} value={p}>{p}</option>
                            ))}
                        </select>
                    </div>
                    <div className="flex items-end">
                        <button
                            onClick={handleConsultar}
                            className={STYLES.btnSecondary + ' w-full justify-center h-[34px]'}
                        >
                            <Search size={16} /> <span className="hidden sm:inline">REALIZAR CONSULTA</span><span className="sm:hidden">CONSULTAR</span>
                        </button>
                    </div>
                </div>

                <div className="border rounded-lg overflow-x-auto bg-white shadow-sm">
                    <div className={STYLES.tableHeader + ' py-2 text-center text-xs sm:text-sm'}>RESULTADOS DE LA BÚSQUEDA</div>
                    <table className="min-w-full text-xs">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="p-2 sm:p-3 border-r">Gestión</th>
                                <th className="p-2 sm:p-3 border-r">Periodo</th>
                                <th className="p-2 sm:p-3 border-r">Tipo</th>
                                <th className="p-2 sm:p-3 border-r text-center">Cantidad</th>
                                <th className="p-2 sm:p-3 border-r text-right">Total Importe (Bs)</th>
                                <th className="p-2 sm:p-3 border-r text-center">Estado</th>
                                <th className="p-2 sm:p-3 text-center">Reporte</th>
                            </tr>
                        </thead>
                        <tbody className="text-center divide-y">
                            {consulted && resultados.length > 0 ? (
                                resultados.flatMap((periodo) => {
                                    const rows = [];

                                    if (periodo.cantCompras > 0) {
                                        rows.push(
                                            <tr key={`${periodo.id}-compras`} className="hover:bg-blue-50">
                                                <td className="p-2 sm:p-3 border-r font-semibold">{periodo.gestion}</td>
                                                <td className="p-2 sm:p-3 border-r font-bold text-[#003366]">{periodo.periodo}</td>
                                                <td className="p-2 sm:p-3 border-r">
                                                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-bold">COMPRAS</span>
                                                </td>
                                                <td className="p-2 sm:p-3 border-r font-semibold">{periodo.cantCompras}</td>
                                                <td className="p-2 sm:p-3 border-r text-right font-mono">
                                                    {(periodo.importeCompras || 0).toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                </td>
                                                <td className="p-2 sm:p-3 border-r">
                                                    <span className={`${periodo.estado === 'PRESENTADO' ? 'text-green-600 bg-green-100' : 'text-yellow-600 bg-yellow-100'} font-bold px-2 py-1 rounded text-xs`}>
                                                        {periodo.estado}
                                                    </span>
                                                </td>
                                                <td className="p-2 sm:p-3 flex justify-center gap-1 sm:gap-2">
                                                    <button className="text-red-600 hover:text-red-800 p-1" title="PDF"><FileText size={16} /></button>
                                                    <button className="text-blue-600 hover:text-blue-800 p-1" title="Imprimir"><Printer size={16} /></button>
                                                </td>
                                            </tr>
                                        );
                                    }

                                    if (periodo.cantVentas > 0) {
                                        rows.push(
                                            <tr key={`${periodo.id}-ventas`} className="hover:bg-blue-50">
                                                <td className="p-2 sm:p-3 border-r font-semibold">{periodo.gestion}</td>
                                                <td className="p-2 sm:p-3 border-r font-bold text-[#003366]">{periodo.periodo}</td>
                                                <td className="p-2 sm:p-3 border-r">
                                                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-bold">VENTAS</span>
                                                </td>
                                                <td className="p-2 sm:p-3 border-r font-semibold">{periodo.cantVentas}</td>
                                                <td className="p-2 sm:p-3 border-r text-right font-mono">
                                                    {(periodo.importeVentas || 0).toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                </td>
                                                <td className="p-2 sm:p-3 border-r">
                                                    <span className={`${periodo.estado === 'PRESENTADO' ? 'text-green-600 bg-green-100' : 'text-yellow-600 bg-yellow-100'} font-bold px-2 py-1 rounded text-xs`}>
                                                        {periodo.estado}
                                                    </span>
                                                </td>
                                                <td className="p-2 sm:p-3 flex justify-center gap-1 sm:gap-2">
                                                    <button className="text-red-600 hover:text-red-800 p-1" title="PDF"><FileText size={16} /></button>
                                                    <button className="text-blue-600 hover:text-blue-800 p-1" title="Imprimir"><Printer size={16} /></button>
                                                </td>
                                            </tr>
                                        );
                                    }

                                    return rows;
                                })
                            ) : consulted ? (
                                <tr><td colSpan="7" className="p-6 sm:p-8 text-gray-400 italic">No se encontraron registros con los criterios seleccionados</td></tr>
                            ) : (
                                <tr><td colSpan="7" className="p-6 sm:p-8 text-gray-400 italic">Seleccione los filtros y presione "REALIZAR CONSULTA"</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
