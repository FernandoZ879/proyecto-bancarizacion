export const INITIAL_TRANSACTIONS = [
    {
        nro: 1,
        tipoContrato: 'DOCUMENTAL',
        tipoTransaccion: 'CON FACTURA',
        objeto: 'SERVICIO DE STREAMING EN RRS',
        nitProveedor: '10029873028',
        numeroContrato: 'CNT-2024/001',
        fecha: '2024-10-02',
        importeTotal: 60000.00,
        valorPermuta: 0.00,
        cuotas: 1,
        importeAdelantado: 0.00,
        objetoPermuta: '',
        montoAcumulado: 60000.00,
        origen: 'compras'
    },
    {
        nro: 2,
        tipoContrato: 'VERBAL',
        tipoTransaccion: 'SIN FACTURA',
        objeto: 'COMPRA DE MATERIAL PUBLICITARIO',
        nitProveedor: '4838751013',
        numeroContrato: 'S/N',
        fecha: '2024-10-15',
        importeTotal: 15500.00,
        valorPermuta: 0.00,
        cuotas: 1,
        importeAdelantado: 0.00,
        objetoPermuta: '',
        montoAcumulado: 15500.00,
        origen: 'compras'
    }
];

export const INITIAL_PERIODO = {
    id: 1,
    periodo: 'OCTUBRE',
    gestion: '2024',
    fechaIni: '01/10/2024',
    fechaPresentacion: '31/10/2024',
    estado: 'CREADO',
    cantCompras: 0,
    cantVentas: 0,
    importeCompras: 0,
    importeVentas: 0
};
