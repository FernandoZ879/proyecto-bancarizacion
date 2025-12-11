import React, { useState } from 'react';
import { Check, Plus, FileSpreadsheet, LogOut, FileText, Download, Upload, RefreshCw, Trash2 } from 'lucide-react';
import { STYLES } from '../../../utils/constants';
import MassiveUpload from '../components/MassiveUpload';

export default function RegistroBancarizacionView({ periodos, setPeriodos, activePeriodoId, setActivePeriodoId, compras, setCompras, ventas, setVentas }) {
    const [activeTab, setActiveTab] = useState('compras');
    const [showUpload, setShowUpload] = useState(false);

    const [newGestion, setNewGestion] = useState('2024');
    const [newPeriodo, setNewPeriodo] = useState('OCTUBRE');

    const handleCreatePeriodo = () => {
        const id = periodos.length + 1;
        const mesNum = ['ENERO', 'FEBRERO', 'MARZO', 'ABRIL', 'MAYO', 'JUNIO', 'JULIO', 'AGOSTO', 'SEPTIEMBRE', 'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE'].indexOf(newPeriodo) + 1;
        const diasMes = new Date(parseInt(newGestion), mesNum, 0).getDate();

        const nuevo = {
            id,
            periodo: newPeriodo,
            gestion: newGestion,
            fechaIni: `01/${mesNum.toString().padStart(2, '0')}/${newGestion}`,
            fechaPresentacion: `${diasMes}/${mesNum.toString().padStart(2, '0')}/${newGestion}`,
            estado: 'CREADO',
            cantCompras: 0,
            cantVentas: 0,
            importeCompras: 0,
            importeVentas: 0
        };
        setPeriodos([...periodos, nuevo]);
    };

    const handleOpenPeriodo = (id) => {
        setActivePeriodoId(id);
        setShowUpload(false);
    };

    const handleImportSuccess = (data) => {
        if (activeTab === 'compras') {
            const totalImporte = data.reduce((sum, item) => sum + (item.montoPagado || 0), 0);
            setCompras([...compras, ...data]);
            const updatedPeriodos = periodos.map(p =>
                p.id === activePeriodoId
                    ? { ...p, cantCompras: p.cantCompras + data.length, importeCompras: p.importeCompras + totalImporte }
                    : p
            );
            setPeriodos(updatedPeriodos);
        } else {
            const totalImporte = data.reduce((sum, item) => sum + (item.montoPercibido || 0), 0);
            setVentas([...ventas, ...data]);
            const updatedPeriodos = periodos.map(p =>
                p.id === activePeriodoId
                    ? { ...p, cantVentas: p.cantVentas + data.length, importeVentas: p.importeVentas + totalImporte }
                    : p
            );
            setPeriodos(updatedPeriodos);
        }
        setShowUpload(false);
    };

    const handleDeleteCompra = (id) => {
        if (window.confirm('¿Está seguro de eliminar este registro?')) {
            const item = compras.find(c => c.id === id);
            setCompras(compras.filter(c => c.id !== id));
            setPeriodos(periodos.map(p =>
                p.id === activePeriodoId
                    ? { ...p, cantCompras: p.cantCompras - 1, importeCompras: p.importeCompras - (item?.montoPagado || 0) }
                    : p
            ));
        }
    };

    const handleDeleteVenta = (id) => {
        if (window.confirm('¿Está seguro de eliminar este registro?')) {
            const item = ventas.find(v => v.id === id);
            setVentas(ventas.filter(v => v.id !== id));
            setPeriodos(periodos.map(p =>
                p.id === activePeriodoId
                    ? { ...p, cantVentas: p.cantVentas - 1, importeVentas: p.importeVentas - (item?.montoPercibido || 0) }
                    : p
            ));
        }
    };

    const handleBancarizarDatos = () => {
        if (window.confirm('¿Está seguro de bancarizar estos datos? Esta acción registrará definitivamente los datos en el periodo.')) {
            const updatedPeriodos = periodos.map(p =>
                p.id === activePeriodoId
                    ? { ...p, estado: 'PRESENTADO', fechaPresentacion: new Date().toLocaleDateString('es-BO') }
                    : p
            );
            setPeriodos(updatedPeriodos);
            alert('Datos bancarizados exitosamente');
            setActivePeriodoId(null);
        }
    };

    if (!activePeriodoId) {
        return (
            <div className={`${STYLES.card} h-full flex flex-col`}>
                <div className="p-2 sm:p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center shadow-sm">
                    <h2 className="text-sm sm:text-lg font-bold text-[#003366] uppercase flex items-center gap-2">
                        <Check className="text-green-600" size={20} />
                        <span className="hidden sm:inline">Bancarización - Presentaciones</span>
                        <span className="sm:hidden">Presentaciones</span>
                    </h2>
                </div>

                <div className="p-2 sm:p-6 bg-gray-50/50 flex-1">
                    <div className="bg-white p-4 rounded-lg border border-blue-200 mb-6 flex flex-col sm:flex-row items-start sm:items-end gap-4 shadow-sm">
                        <div>
                            <label className={STYLES.label}>Periodo:</label>
                            <select value={newPeriodo} onChange={e => setNewPeriodo(e.target.value)} className={STYLES.input}>
                                <option value="ENERO">ENERO</option>
                                <option value="FEBRERO">FEBRERO</option>
                                <option value="MARZO">MARZO</option>
                                <option value="ABRIL">ABRIL</option>
                                <option value="MAYO">MAYO</option>
                                <option value="JUNIO">JUNIO</option>
                                <option value="JULIO">JULIO</option>
                                <option value="AGOSTO">AGOSTO</option>
                                <option value="SEPTIEMBRE">SEPTIEMBRE</option>
                                <option value="OCTUBRE">OCTUBRE</option>
                                <option value="NOVIEMBRE">NOVIEMBRE</option>
                                <option value="DICIEMBRE">DICIEMBRE</option>
                            </select>
                        </div>
                        <div>
                            <label className={STYLES.label}>Gestión:</label>
                            <select value={newGestion} onChange={e => setNewGestion(e.target.value)} className={STYLES.input}>
                                <option value="2024">2024</option>
                                <option value="2025">2025</option>
                                <option value="2025">2026</option>
                            </select>
                        </div>
                        <button onClick={handleCreatePeriodo} className={STYLES.btnPrimary + ' w-full sm:w-auto justify-center'}>
                            <Plus size={16} /> ADICIONAR
                        </button>
                    </div>

                    <div className="overflow-hidden rounded-lg border shadow-sm">
                        <table className="min-w-full divide-y divide-gray-200 text-xs">
                            <thead className={STYLES.tableHeader}>
                                <tr>
                                    <th className="p-3">N°</th>
                                    <th className="p-3">Periodo</th>
                                    <th className="p-3">Gestión</th>
                                    <th className="p-3">Fecha Inicio</th>
                                    <th className="p-3">Fecha Presentación</th>
                                    <th className="p-3">Estado Recepción</th>
                                    <th className="p-3">Cant./ Imp.(Bs) Compras</th>
                                    <th className="p-3">Cant./ Imp.(Bs) Ventas</th>
                                    <th className="p-3">Eventos</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200 text-center">
                                {periodos.map((p, idx) => (
                                    <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="p-3">{idx + 1}</td>
                                        <td className="p-3 font-bold text-[#003366]">{p.periodo}</td>
                                        <td className="p-3">{p.gestion}</td>
                                        <td className="p-3">{p.fechaIni}</td>
                                        <td className="p-3">{p.fechaPresentacion || '-'}</td>
                                        <td className="p-3"><span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-bold border border-green-200">{p.estado}</span></td>
                                        <td className="p-3 font-mono text-xs">
                                            <div>{p.cantCompras} / {(p.importeCompras || 0).toLocaleString('es-BO', { minimumFractionDigits: 2 })}</div>
                                        </td>
                                        <td className="p-3 font-mono text-xs">
                                            <div>{p.cantVentas} / {(p.importeVentas || 0).toLocaleString('es-BO', { minimumFractionDigits: 2 })}</div>
                                        </td>
                                        <td className="p-3">
                                            <button
                                                onClick={() => handleOpenPeriodo(p.id)}
                                                className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded shadow-sm text-xs font-bold flex items-center justify-center gap-1 mx-auto transition-colors uppercase"
                                            >
                                                REGISTRAR
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    }

    const activePeriodoData = periodos.find(p => p.id === activePeriodoId);

    return (
        <div className={`${STYLES.card} h-full flex flex-col`}>
            <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center shadow-sm">
                <div>
                    <h2 className="text-lg font-bold text-[#003366] uppercase flex items-center gap-2">
                        <FileSpreadsheet className="text-[#003366]" /> Registro de Bancarización
                    </h2>
                    <p className="text-xs text-gray-500 uppercase tracking-wide ml-7">Periodo: {activePeriodoData.periodo} {activePeriodoData.gestion}</p>
                </div>
                <button onClick={() => setActivePeriodoId(null)} className={STYLES.btnDanger}>
                    <LogOut size={16} className="rotate-180" /> VOLVER
                </button>
            </div>

            <div className="p-4 bg-gray-50/50 flex-1 overflow-y-auto pb-20">
                <div className="flex border-b border-gray-300 mb-4">
                    <button
                        className={`px-8 py-3 rounded-t-lg transition-all flex gap-2 items-center text-xs uppercase tracking-wider ${activeTab === 'compras' ? STYLES.tabActive : STYLES.tabInactive}`}
                        onClick={() => { setActiveTab('compras'); setShowUpload(false); }}
                    >
                        Compras
                    </button>
                    <button
                        className={`px-8 py-3 rounded-t-lg transition-all flex gap-2 items-center text-xs uppercase tracking-wider ${activeTab === 'ventas' ? STYLES.tabActive : STYLES.tabInactive}`}
                        onClick={() => { setActiveTab('ventas'); setShowUpload(false); }}
                    >
                        Ventas
                    </button>
                </div>

                {!showUpload ? (
                    <div className="space-y-4 animate-fade-in-up">
                        <div className="flex justify-between items-center bg-white p-3 rounded-lg border shadow-sm">
                            <h3 className="font-bold text-[#003366] uppercase text-xs flex items-center gap-2">
                                <FileText size={16} /> Registro de {activeTab}
                            </h3>
                            <div className="flex gap-2">
                                <a
                                    href={activeTab === 'compras' ? '/plantillas/Registro_Aux_Compras.xlsx' : '/plantillas/Registro_Aux_Ventas.xlsx'}
                                    download
                                    className="bg-white border text-gray-600 px-3 py-1 rounded text-xs shadow-sm flex items-center gap-1 hover:bg-gray-100 uppercase font-bold no-underline"
                                >
                                    <Download size={14} /> Plantilla
                                </a>
                                <button
                                    onClick={() => setShowUpload(true)}
                                    className={STYLES.btnPrimary}
                                >
                                    <Upload size={16} /> Importar Archivo
                                </button>
                            </div>
                        </div>

                        <div className="border rounded-lg shadow-sm bg-white max-h-96 overflow-y-auto">
                            <div className="bg-[#fbbf24] px-4 py-2 font-bold text-xs uppercase flex justify-between items-center border-b sticky top-0 z-10">
                                <span>Archivos Cargados</span>
                                <button className="bg-green-600 text-white px-2 py-1 rounded text-xs uppercase hover:bg-green-700 flex items-center gap-1">
                                    <RefreshCw size={10} /> Actualizar
                                </button>
                            </div>
                            <table className="min-w-full text-xs">
                                <thead className="bg-gray-100 border-b sticky top-10 z-10">
                                    <tr>
                                        <th className="p-2 border-r text-center">N°</th>
                                        <th className="p-2 border-r">Tipo Archivo</th>
                                        <th className="p-2 border-r">Nombre Archivo</th>
                                        <th className="p-2 border-r text-center">Fecha/Hora Registro</th>
                                        <th className="p-2 border-r text-center">Estado Registro</th>
                                        <th className="p-2 text-center">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white text-center">
                                    {(activeTab === 'compras' ? compras : ventas).map((item, idx) => (
                                        <tr key={idx} className="hover:bg-gray-50">
                                            <td className="p-2 border-r">{idx + 1}</td>
                                            <td className="p-2 border-r font-bold">REGISTRO INDIVIDUAL</td>
                                            <td className="p-2 border-r text-left pl-4">
                                                {activeTab === 'compras'
                                                    ? `PROV: ${item.nitProveedor} | FACT: ${item.nroFactura} | BS: ${item.montoPagado}`
                                                    : `CLI: ${item.nitCliente} | BS: ${item.montoPercibido}`
                                                }
                                            </td>
                                            <td className="p-2 border-r">{item.fechaPago || item.fecha || '-'}</td>
                                            <td className="p-2 border-r"><span className="text-green-700 font-bold bg-green-200 px-2 py-0.5 rounded">VALIDADO</span></td>
                                            <td className="p-2 text-center">
                                                <button
                                                    onClick={() => activeTab === 'compras' ? handleDeleteCompra(item.id) : handleDeleteVenta(item.id)}
                                                    className="text-red-600 hover:text-red-800 p-1"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {(activeTab === 'compras' ? compras : ventas).length > 0 && (
                            <div className="flex justify-end pt-6 mt-4 mb-8">
                                <button onClick={handleBancarizarDatos} className="bg-[#003366] text-white px-6 py-2 rounded font-bold shadow-lg hover:bg-[#002244] flex items-center gap-2 uppercase transition-transform hover:scale-105">
                                    <Check size={18} /> BANCARIZAR DATOS
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <MassiveUpload
                        type={activeTab}
                        onProcess={handleImportSuccess}
                        onCancel={() => setShowUpload(false)}
                        activeTab={activeTab}
                    />
                )}
            </div>
        </div>
    );
}
