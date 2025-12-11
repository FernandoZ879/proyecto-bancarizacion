import React, { useState } from 'react';
import { FileSpreadsheet, Search, Plus, Edit2, Trash2 } from 'lucide-react';
import { STYLES } from '../../../utils/constants';
import MassiveUpload from '../components/MassiveUpload';
import IndividualForm from '../components/IndividualForm';

export default function ControlTransaccionesView({ contratos, setContratos, sidebarCollapsed, setSidebarCollapsed }) {
    const [activeTab, setActiveTab] = useState('compras');
    const [subView, setSubView] = useState('list');
    const [gestion, setGestion] = useState('2024');
    const [periodo, setPeriodo] = useState('OCTUBRE');
    const [tipoContrato, setTipoContrato] = useState('');
    const [editingItem, setEditingItem] = useState(null);

    // Referencia para guardar el estado previo del sidebar
    const prevSidebarState = React.useRef(false);

    const handleImport = (data) => {
        const dataWithContext = data.map(d => ({ ...d, origen: activeTab }));
        setContratos([...contratos, ...dataWithContext]);
    };

    const handleDelete = (nro) => {
        if (window.confirm('¿Está seguro de eliminar este registro?')) {
            setContratos(contratos.filter(c => c.nro !== nro));
        }
    };

    const handleEdit = (item) => {
        setEditingItem(item);
        // Guardar estado y minimizar
        prevSidebarState.current = sidebarCollapsed;
        setSidebarCollapsed(true);
        setSubView('individual');
    };

    const handleNuevoRegistro = () => {
        // Guardar estado y minimizar
        prevSidebarState.current = sidebarCollapsed;
        setSidebarCollapsed(true);
        setSubView('individual');
    };

    const handleSaveIndividual = (newItem) => {
        if (editingItem) {
            setContratos(contratos.map(c => c.nro === editingItem.nro ? { ...newItem, nro: editingItem.nro, origen: activeTab } : c));
            setEditingItem(null);
        } else {
            setContratos([...contratos, { ...newItem, nro: contratos.length + 1, origen: activeTab }]);
        }
        // Restaurar estado del sidebar
        setSidebarCollapsed(prevSidebarState.current);
        setSubView('list');
    };

    const handleCancelEdit = () => {
        setEditingItem(null);
        // Restaurar estado del sidebar
        setSidebarCollapsed(prevSidebarState.current);
        setSubView('list');
    };

    const filteredContratos = contratos.filter(c => {
        if (c.origen !== activeTab) return false;
        if (tipoContrato && c.tipoContrato !== tipoContrato) return false;
        return true;
    });

    return (
        <div className={`${STYLES.card} h-full flex flex-col`}>
            <div className="p-2 sm:p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center shadow-sm z-10">
                <h2 className="text-sm sm:text-lg font-bold text-[#003366] uppercase flex items-center gap-2">
                    <FileSpreadsheet className="text-yellow-500" size={20} />
                    <span className="hidden sm:inline">Registro de Control de Transacciones</span>
                    <span className="sm:hidden">Control Transacciones</span>
                </h2>
            </div>

            <div className="p-2 sm:p-4 flex-1 overflow-auto bg-gray-50/50">
                {subView === 'list' && (
                    <div className="animate-fade-in-up">
                        <div className="bg-white p-4 rounded-lg border border-blue-100 grid grid-cols-1 md:grid-cols-4 gap-4 items-end mb-6 shadow-sm">
                            <div>
                                <label className={STYLES.label}>Gestión:</label>
                                <select value={gestion} onChange={e => setGestion(e.target.value)} className={STYLES.input}>
                                    <option value="2024">2024</option>
                                    <option value="2025">2025</option>
                                    <option value="2026">2026</option>
                                </select>
                            </div>
                            <div>
                                <label className={STYLES.label}>Periodo:</label>
                                <select value={periodo} onChange={e => setPeriodo(e.target.value)} className={STYLES.input}>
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
                                <label className={STYLES.label}>Tipo de Contrato:</label>
                                <select value={tipoContrato} onChange={e => setTipoContrato(e.target.value)} className={STYLES.input}>
                                    <option value="">TODOS</option>
                                    <option value="DOCUMENTAL">DOCUMENTAL</option>
                                    <option value="VERBAL">VERBAL</option>
                                    <option value="PERMUTA">PERMUTA</option>
                                    <option value="OTRO">OTRO</option>
                                </select>
                            </div>
                            <button className={STYLES.btnSecondary + ' h-[34px] w-full md:w-auto'}>
                                <Search size={16} /> <span className="hidden sm:inline">BUSCAR</span>
                            </button>
                        </div>

                        <div className="flex border-b border-gray-300 mb-0">
                            <button
                                className={`flex-1 sm:flex-none px-4 sm:px-8 py-3 rounded-t-lg transition-all text-xs uppercase tracking-wider ${activeTab === 'compras' ? STYLES.tabActive : STYLES.tabInactive}`}
                                onClick={() => setActiveTab('compras')}
                            >
                                Compras
                            </button>
                            <button
                                className={`flex-1 sm:flex-none px-4 sm:px-8 py-3 rounded-t-lg transition-all text-xs uppercase tracking-wider ${activeTab === 'ventas' ? STYLES.tabActive : STYLES.tabInactive}`}
                                onClick={() => setActiveTab('ventas')}
                            >
                                Ventas
                            </button>
                        </div>

                        <div className="bg-white border-x border-b p-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 rounded-b-lg shadow-sm">
                            <span className="text-xs font-bold text-gray-500">{filteredContratos.length} Registros encontrados</span>
                            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                                <button onClick={handleNuevoRegistro} className={STYLES.btnPrimary + ' justify-center w-full sm:w-auto'}>
                                    <Plus size={16} /> <span className="hidden sm:inline">Registro Individual</span><span className="sm:hidden">Individual</span>
                                </button>
                                <button onClick={() => setSubView('massive')} className={STYLES.btnSecondary + ' justify-center w-full sm:w-auto'}>
                                    <FileSpreadsheet size={16} /> <span className="hidden sm:inline">Registro Masivo</span><span className="sm:hidden">Masivo</span>
                                </button>
                            </div>
                        </div>

                        <div className="overflow-x-auto border rounded-lg shadow-sm bg-white">
                            <table className="min-w-max w-full divide-y divide-gray-200 text-sm">
                                <thead className={STYLES.tableHeader}>
                                    <tr>
                                        <th className="p-2 border">N°</th>
                                        <th className="p-2 border min-w-[100px]">Tipo Contrato</th>
                                        <th className="p-2 border min-w-[100px]">Tipo Transacción</th>
                                        <th className="p-2 border min-w-[200px]">Objeto Contrato</th>
                                        <th className="p-2 border">NIT/CI Prov.</th>
                                        <th className="p-2 border">N° Contrato</th>
                                        <th className="p-2 border">Fecha</th>
                                        <th className="p-2 border text-right">Importe Total</th>
                                        <th className="p-2 border text-right">Valor Permuta</th>
                                        <th className="p-2 border">Cuotas</th>
                                        <th className="p-2 border text-right">Adelantado/Ret.</th>
                                        <th className="p-2 border">Obj. Permuta</th>
                                        <th className="p-2 border text-right">Monto Acum.</th>
                                        <th className="p-2 border text-center">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {filteredContratos.length === 0 ? (
                                        <tr>
                                            <td colSpan="14" className="px-4 py-12 text-center text-gray-500 bg-gray-50">
                                                <div className="flex flex-col items-center justify-center gap-2">
                                                    <FileSpreadsheet size={32} className="text-gray-300" />
                                                    <p>No se encontraron registros para {activeTab}.</p>
                                                    <p className="text-xs">Utilice el botón "Registro Individual" o "Registro Masivo".</p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredContratos.map((item, idx) => (
                                            <tr key={idx} className="hover:bg-blue-50 transition-colors cursor-default even:bg-gray-50">
                                                <td className="p-2 text-center font-bold text-gray-600 border-r">{item.nro}</td>
                                                <td className="p-2 border-r">{item.tipoContrato}</td>
                                                <td className="p-2 border-r text-center">{item.tipoTransaccion}</td>
                                                <td className="p-2 border-r truncate max-w-[200px]" title={item.objeto}>{item.objeto}</td>
                                                <td className="p-2 border-r">{item.nitProveedor}</td>
                                                <td className="p-2 border-r font-bold text-[#003366]">{item.numeroContrato}</td>
                                                <td className="p-2 border-r text-center">{item.fecha}</td>
                                                <td className="p-2 border-r text-right font-mono">{Number(item.importeTotal).toLocaleString('es-BO', { minimumFractionDigits: 2 })}</td>
                                                <td className="p-2 border-r text-right font-mono">{Number(item.valorPermuta).toLocaleString('es-BO', { minimumFractionDigits: 2 })}</td>
                                                <td className="p-2 border-r text-center">{item.cuotas}</td>
                                                <td className="p-2 border-r text-right font-mono">{Number(item.importeAdelantado).toLocaleString('es-BO', { minimumFractionDigits: 2 })}</td>
                                                <td className="p-2 border-r text-center">{item.objetoPermuta || '-'}</td>
                                                <td className="p-2 border-r text-right font-mono font-bold">{Number(item.montoAcumulado).toLocaleString('es-BO', { minimumFractionDigits: 2 })}</td>
                                                <td className="p-2 text-center flex gap-1 justify-center">
                                                    <button onClick={() => handleEdit(item)} className="text-blue-600 hover:text-blue-800 p-1 bg-blue-50 rounded" title="Editar"><Edit2 size={14} /></button>
                                                    <button onClick={() => handleDelete(item.nro)} className="text-red-600 hover:text-red-800 p-1 bg-red-50 rounded" title="Eliminar"><Trash2 size={14} /></button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {subView === 'massive' && (
                    <MassiveUpload
                        type="transacciones"
                        onProcess={handleImport}
                        onCancel={() => setSubView('list')}
                        activeTab={activeTab}
                    />
                )}

                {subView === 'individual' && (
                    <IndividualForm onSave={handleSaveIndividual} onCancel={handleCancelEdit} editingItem={editingItem} />
                )}
            </div>
        </div>
    );
}
