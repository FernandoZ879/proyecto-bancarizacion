import React, { useState, useEffect } from 'react';
import { Edit2, Plus, Search, AlertCircle, X, Check } from 'lucide-react';
import { STYLES } from '../../../utils/constants';

export default function IndividualForm({ onSave, onCancel, editingItem }) {
    const [formData, setFormData] = useState({
        tipoContrato: 'DOCUMENTAL',
        numeroContrato: '',
        tipoTransaccion: 'CON FACTURA',
        fechaContrato: '',
        nitProveedor: '',
        nombreProveedor: '',
        objetoContrato: '',
        importeTotal: '',
        cantidadCuotas: '1',
        importeAdelantado: '0',
        valorPermuta: '0',
        objetoPermuta: '',
        montoAcumulado: '0'
    });

    useEffect(() => {
        if (editingItem) {
            setFormData({
                tipoContrato: editingItem.tipoContrato || 'DOCUMENTAL',
                numeroContrato: editingItem.numeroContrato || '',
                tipoTransaccion: editingItem.tipoTransaccion || 'CON FACTURA',
                fechaContrato: editingItem.fecha || '',
                nitProveedor: editingItem.nitProveedor || '',
                nombreProveedor: '',
                objetoContrato: editingItem.objeto || '',
                importeTotal: editingItem.importeTotal?.toString() || '',
                cantidadCuotas: editingItem.cuotas?.toString() || '1',
                importeAdelantado: editingItem.importeAdelantado?.toString() || '0',
                valorPermuta: editingItem.valorPermuta?.toString() || '0',
                objetoPermuta: editingItem.objetoPermuta || '',
                montoAcumulado: editingItem.montoAcumulado?.toString() || '0'
            });
        }
    }, [editingItem]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        if (!formData.fechaContrato || !formData.nitProveedor || !formData.importeTotal) {
            alert("Por favor complete los campos obligatorios (*)");
            return;
        }

        const newItem = {
            tipoContrato: formData.tipoContrato,
            tipoTransaccion: formData.tipoTransaccion,
            objeto: formData.objetoContrato,
            nitProveedor: formData.nitProveedor,
            numeroContrato: formData.numeroContrato || 'S/N',
            fecha: formData.fechaContrato,
            importeTotal: parseFloat(formData.importeTotal),
            valorPermuta: parseFloat(formData.valorPermuta),
            cuotas: parseInt(formData.cantidadCuotas),
            importeAdelantado: parseFloat(formData.importeAdelantado),
            objetoPermuta: formData.objetoPermuta,
            montoAcumulado: parseFloat(formData.montoAcumulado)
        };
        onSave(newItem);
    };

    return (
        <div className="bg-white border rounded-lg shadow-lg p-4 sm:p-6 max-w-5xl mx-auto animate-fade-in-up">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 mb-6 gap-3">
                <h3 className="text-base sm:text-lg font-bold text-[#003366] flex items-center gap-2">
                    {editingItem ? <Edit2 className="bg-[#003366] text-white rounded-full p-1" size={20} /> : <Plus className="bg-[#003366] text-white rounded-full p-1" size={20} />}
                    <span className="hidden sm:inline">{editingItem ? 'EDITAR CONTRATO/ACUERDO' : 'AGREGAR CONTRATO/ACUERDO'}</span>
                    <span className="sm:hidden">{editingItem ? 'EDITAR' : 'AGREGAR'}</span>
                </h3>
                <span className="text-xs text-red-600 font-bold">(*) CAMPOS OBLIGATORIOS</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="col-span-1 md:col-span-3">
                    <h4 className={STYLES.sectionTitle}>1. DATOS DEL CONTRATO O ACUERDO</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className={STYLES.label}>Tipo de Contrato / Acuerdo (*)</label>
                            <select name="tipoContrato" value={formData.tipoContrato} onChange={handleChange} className={STYLES.input}>
                                <option value="DOCUMENTAL">DOCUMENTAL</option>
                                <option value="VERBAL">VERBAL</option>
                                <option value="PERMUTA">PERMUTA DE ACTIVOS FIJOS</option>
                                <option value="OTRO">OTRO</option>
                            </select>
                        </div>
                        <div>
                            <label className={STYLES.label}>Nro. de Contrato / Acuerdo</label>
                            <input
                                type="text"
                                name="numeroContrato"
                                value={formData.numeroContrato}
                                onChange={handleChange}
                                className={STYLES.input}
                                placeholder="Ej: CNT-2024-001"
                                disabled={formData.tipoContrato === 'VERBAL'}
                            />
                            {formData.tipoContrato === 'VERBAL' && <span className="text-[9px] text-gray-500 ml-1">* Autogenerado para contratos verbales</span>}
                        </div>
                        <div>
                            <label className={STYLES.label}>Tipo de Transacción (*)</label>
                            <select name="tipoTransaccion" value={formData.tipoTransaccion} onChange={handleChange} className={STYLES.input}>
                                <option value="CON FACTURA">CON FACTURA</option>
                                <option value="SIN FACTURA">SIN FACTURA</option>
                                <option value="RETENCIONES">COMPRAS CON RETENCIONES</option>
                                <option value="IMPORTACION">IMPORTACIÓN</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="col-span-1 md:col-span-2">
                    <h4 className={STYLES.sectionTitle}>2. DETALLES DE LA TRANSACCIÓN</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className={STYLES.label}>Fecha Contrato / Acuerdo (*)</label>
                            <input type="date" name="fechaContrato" value={formData.fechaContrato} onChange={handleChange} className={STYLES.input} />
                        </div>
                        <div>
                            <label className={STYLES.label}>NIT / CI Proveedor (*)</label>
                            <div className="flex gap-2">
                                <input type="text" name="nitProveedor" value={formData.nitProveedor} onChange={handleChange} className={STYLES.input} placeholder="Ingrese NIT/CI" />
                                <button className="bg-[#003366] text-white px-3 rounded shadow"><Search size={14} /></button>
                            </div>
                        </div>
                    </div>
                    <div className="mb-4">
                        <label className={STYLES.label}>Objeto del Contrato / Acuerdo (*)</label>
                        <textarea
                            name="objetoContrato"
                            value={formData.objetoContrato}
                            onChange={handleChange}
                            className={`${STYLES.input} h-20 resize-none`}
                            placeholder="DESCRIPCIÓN DETALLADA DEL BIEN O SERVICIO..."
                        />
                    </div>
                </div>

                <div className="col-span-1">
                    <h4 className={STYLES.sectionTitle}>3. IMPORTES Y PAGOS</h4>
                    <div className="space-y-4">
                        <div>
                            <label className={STYLES.label}>Importe Total Contrato (Bs) (*)</label>
                            <input type="number" name="importeTotal" value={formData.importeTotal} onChange={handleChange} className={STYLES.input + " text-right font-bold text-blue-800"} placeholder="0.00" />
                        </div>
                        <div>
                            <label className={STYLES.label}>Monto Acumulado (Bs)</label>
                            <input type="number" name="montoAcumulado" value={formData.montoAcumulado} onChange={handleChange} className={STYLES.input + " text-right bg-gray-100"} readOnly />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label className={STYLES.label}>Cant. Cuotas</label>
                                <input type="number" name="cantidadCuotas" value={formData.cantidadCuotas} onChange={handleChange} className={STYLES.input + " text-center"} />
                            </div>
                            <div>
                                <label className={STYLES.label}>Imp. Retenido</label>
                                <input type="number" name="importeAdelantado" value={formData.importeAdelantado} onChange={handleChange} className={STYLES.input + " text-right"} />
                            </div>
                        </div>
                    </div>
                </div>

                {formData.tipoContrato === 'PERMUTA' && (
                    <div className="col-span-1 md:col-span-3 bg-yellow-50 p-4 rounded border border-yellow-200">
                        <h4 className="text-yellow-800 font-bold text-xs uppercase mb-3 flex items-center gap-2">
                            <AlertCircle size={14} /> Datos Adicionales de Permuta
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className={STYLES.label}>Valor de la Permuta (Bs)</label>
                                <input type="number" name="valorPermuta" value={formData.valorPermuta} onChange={handleChange} className={STYLES.input + " text-right"} />
                            </div>
                            <div>
                                <label className={STYLES.label}>Objeto de la Permuta</label>
                                <input type="text" name="objetoPermuta" value={formData.objetoPermuta} onChange={handleChange} className={STYLES.input} />
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t border-gray-100">
                <button onClick={onCancel} className={STYLES.btnDanger + ' w-full sm:w-auto justify-center'}>
                    <X size={16} /> CANCELAR
                </button>
                <button onClick={handleSubmit} className={STYLES.btnPrimary + " px-8 w-full sm:w-auto justify-center"}>
                    <Check size={16} /> {editingItem ? 'GUARDAR CAMBIOS' : 'AGREGAR CONTRATO'}
                </button>
            </div>
        </div>
    );
}
