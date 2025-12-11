import React, { useState, useRef } from 'react';
import { read, utils } from 'xlsx';
import { Upload, X, RefreshCw } from 'lucide-react';
import { STYLES } from '../../../utils/constants';

export default function MassiveUpload({ type, onProcess, onCancel, activeTab }) {
    const [file, setFile] = useState(null);
    const [status, setStatus] = useState('idle'); // idle, ready, processing, complete, error
    const [logs, setLogs] = useState([]);

    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setStatus('ready');
        }
    };

    const handleProcess = () => {
        if (!file) return;

        setStatus('processing');

        const reader = new FileReader();
        reader.onload = (e) => {
            const data = e.target.result;

            setTimeout(() => {
                try {
                    const workbook = read(data, { type: 'array' });
                    const sheetName = workbook.SheetNames[0];
                    const worksheet = workbook.Sheets[sheetName];
                    const json = utils.sheet_to_json(worksheet);

                    const normalizedJson = json.map(row => {
                        const newRow = {};
                        Object.keys(row).forEach(key => {
                            const cleanKey = key.toString().trim().toUpperCase().replace(/\s+/g, ' ');
                            newRow[cleanKey] = row[key];
                        });
                        return newRow;
                    });

                    let parsedData = [];

                    const parseNumber = (val) => {
                        if (!val) return 0;
                        if (typeof val === 'number') return val;
                        return parseFloat(val.toString().replace(',', '.'));
                    };

                    if (type === 'transacciones') {
                        parsedData = normalizedJson.map((row, index) => {
                            const getVal = (keys) => {
                                for (let k of keys) {
                                    const cleanK = k.toUpperCase();
                                    if (row[cleanK] !== undefined) return row[cleanK];
                                }
                                return undefined;
                            };

                            return {
                                nro: getVal(['N°', 'NRO', 'NO']) || index + 1,
                                tipoContrato: getVal(['TIPO DE CONTRATO O ACUERDO', 'TIPO CONTRATO', 'TIPO DE CONTRATO']) || 'DOCUMENTAL',
                                tipoTransaccion: getVal(['TIPO TRANSACCIÓN', 'TIPO TRANSACCION']) || 'CON FACTURA',
                                objeto: getVal(['OBJETO DEL CONTRATO O ACUERDO', 'OBJETO DEL CONTRATO', 'OBJETO']) || 'SIN OBJETO',
                                nitProveedor: getVal(['NIT/CI PROVEEDOR', 'NIT PROVEEDOR', 'NIT']) || '0',
                                numeroContrato: getVal(['NÚMERO CONTRATO O ACUERDO', 'NUMERO CONTRATO O ACUERDO', 'NRO. CONTRATO', 'NUMERO CONTRATO']) || 'S/N',
                                fecha: getVal(['FECHA DE CONTRATO O ACUERDO', 'FECHA CONTRATO', 'FECHA']) || '2024-01-01',
                                importeTotal: parseNumber(getVal(['IMPORTE TOTAL DEL CONTRATO O ACUERDO (BS)', 'IMPORTE TOTAL (BS)', 'IMPORTE TOTAL'])),
                                valorPermuta: parseNumber(getVal(['VALOR DE LA PERMUTA (BS)', 'VALOR PERMUTA (BS)', 'VALOR PERMUTA'])),
                                cuotas: parseInt(getVal(['CANTIDAD DE CUOTAS', 'CANTIDAD CUOTAS', 'CUOTAS']) || 1),
                                importeAdelantado: parseNumber(getVal(['IMPORTE ADELANTADO, IMPORTE RETENIDO, DESCUENTOS U OTROS (BS)', 'IMPORTE ADELANTADO (BS)', 'IMPORTE ADELANTADO'])),
                                objetoPermuta: getVal(['OBJETO PERMUTA', 'OBJETO DE PERMUTA']) || '',
                                montoAcumulado: parseNumber(getVal(['MONTO ACUMULADO (BS)', 'MONTO ACUMULADO']))
                            };
                        });
                    } else if (type === 'compras') {
                        parsedData = normalizedJson.map((row, index) => {
                            const getVal = (keys) => {
                                for (let k of keys) {
                                    const cleanK = k.toUpperCase();
                                    if (row[cleanK] !== undefined) return row[cleanK];
                                }
                                return undefined;
                            };
                            return {
                                id: index + 1,
                                nitProveedor: getVal(['NIT PROVEEDOR', 'NIT']) || '',
                                nroFactura: getVal(['NRO. FACTURA / DUI', 'NUMERO FACTURA / DUI', 'NRO FACTURA', 'NUMERO FACTURA']) || '',
                                montoPagado: parseNumber(getVal(['MONTO PAGADO (BS)', 'MONTO PAGADO'])),
                                documentoPago: getVal(['DOCUMENTO DE PAGO']) || '',
                                fechaPago: getVal(['FECHA DE PAGO']) || '',
                                cuentaBancaria: getVal(['NRO. CUENTA', 'CUENTA BANCARIA']) || '',
                                entidadFinanciera: getVal(['NIT DE LA ENTIDAD FINANCIERA', 'ENTIDAD FINANCIERA']) || ''
                            };
                        });
                    } else if (type === 'ventas') {
                        parsedData = normalizedJson.map((row, index) => {
                            const getVal = (keys) => {
                                for (let k of keys) {
                                    const cleanK = k.toUpperCase();
                                    if (row[cleanK] !== undefined) return row[cleanK];
                                }
                                return undefined;
                            };
                            return {
                                id: index + 1,
                                nitCliente: getVal(['NIT / CI CLIENTE', 'NIT CLIENTE', 'NIT']) || '',
                                montoPercibido: parseNumber(getVal(['MONTO PERCIBIDO (BS)', 'MONTO PERCIBIDO'])),
                                nroContrato: getVal(['NRO. CONTRATO', 'NUMERO DE CONTRATO', 'NUMERO CONTRATO']) || '',
                                fecha: getVal(['FECHA TRANSACCIÓN', 'FECHA TRANSACCION']) || ''
                            };
                        });
                    }

                    setStatus('complete');
                    setLogs([
                        { id: 1, name: file.name, date: new Date().toLocaleString(), status: 'REGISTRADO', type: file.name.split('.').pop().toUpperCase() }
                    ]);
                    onProcess(parsedData);
                } catch (error) {
                    setStatus('error');
                    console.error("Error parsing file:", error);
                }
            }, 1500);
        };

        reader.readAsArrayBuffer(file);
    };

    const getTemplateUrl = () => {
        switch (type) {
            case 'transacciones': return '/plantillas/Control_de_Transacciones.xlsx';
            case 'compras': return '/plantillas/Registro_Aux_Compras.xlsx';
            case 'ventas': return '/plantillas/Registro_Aux_Ventas.xlsx';
            default: return '#';
        }
    };

    return (
        <div className="space-y-8 animate-fade-in-up">
            <div className="flex justify-between items-center border-b pb-6">
                <div className="flex gap-4">
                    <a
                        href={getTemplateUrl()}
                        download
                        className="bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700 flex items-center gap-2 text-sm font-bold no-underline"
                    >
                        <Upload size={16} /> DESCARGAR PLANTILLA
                    </a>
                </div>
                <div className="flex gap-3">
                    {status === 'processing' && (
                        <button onClick={() => setStatus('idle')} className="bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold py-2 px-4 rounded shadow-sm flex items-center gap-2 transition-all uppercase">
                            <X size={16} /> CANCELAR
                        </button>
                    )}
                    <button onClick={onCancel} className={STYLES.btnDanger}>
                        <X size={16} /> VOLVER
                    </button>
                </div>
            </div>

            <div className="bg-gray-50 p-6 rounded border border-dashed border-gray-300">
                <h3 className="text-lg font-bold text-gray-700 mb-4">Importar Archivo de Contratos</h3>

                <div className="flex items-center gap-4">
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept=".csv,.xlsx,.xls"
                        className="block w-full text-sm text-gray-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-blue-50 file:text-blue-700
              hover:file:bg-blue-100
            "
                    />

                    {status === 'ready' && (
                        <button
                            onClick={handleProcess}
                            className={STYLES.btnPrimary}
                        >
                            <RefreshCw size={16} /> PROCESAR
                        </button>
                    )}

                    {status === 'processing' && (
                        <button disabled className="bg-gray-400 text-white px-4 py-2 rounded flex items-center gap-2 cursor-wait text-sm font-bold">
                            <RefreshCw size={16} className="animate-spin" /> PROCESANDO...
                        </button>
                    )}
                </div>

                <p className="mt-2 text-xs text-gray-500">Formatos permitidos: .xlsx, .csv (Tamaño máx: 5MB)</p>
            </div>

            <div>
                <div className="flex justify-between items-center mb-2">
                    <h3 className="text-[#003366] font-bold uppercase text-sm">Archivos Cargados</h3>
                    <button
                        onClick={() => setStatus('complete')}
                        className="bg-green-500 text-white text-xs px-3 py-1 rounded hover:bg-green-600 font-bold"
                    >
                        ACTUALIZAR
                    </button>
                </div>

                <table className="min-w-full border text-sm">
                    <thead className={STYLES.tableHeader}>
                        <tr>
                            <th className="p-2 border">N°</th>
                            <th className="p-2 border">Tipo Archivo</th>
                            <th className="p-2 border">Nombre Archivo</th>
                            <th className="p-2 border">Fecha/Hora Registro</th>
                            <th className="p-2 border">Estado Registro</th>
                            <th className="p-2 border">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white">
                        {logs.length === 0 ? (
                            <tr><td colSpan="6" className="p-4 text-center text-gray-400">No hay archivos cargados recientemente.</td></tr>
                        ) : (
                            logs.map((log) => (
                                <tr key={log.id}>
                                    <td className="p-2 border text-center">{log.id}</td>
                                    <td className="p-2 border text-center">{log.type}</td>
                                    <td className="p-2 border">{log.name}</td>
                                    <td className="p-2 border text-center">{log.date}</td>
                                    <td className="p-2 border text-center">
                                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-bold">
                                            {log.status}
                                        </span>
                                    </td>
                                    <td className="p-2 border text-center">
                                        <button className="text-blue-600 underline text-xs">Ver Archivo Errores</button>
                                    </td>
                                </tr>
                            ))
                        )}

                        {status === 'processing' && (
                            <tr>
                                <td className="p-2 border text-center">{logs.length + 1}</td>
                                <td className="p-2 border text-center">CSV</td>
                                <td className="p-2 border">{file?.name}</td>
                                <td className="p-2 border text-center">...</td>
                                <td className="p-2 border text-center">
                                    <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-bold animate-pulse">
                                        EN PROCESO
                                    </span>
                                </td>
                                <td className="p-2 border text-center">-</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
