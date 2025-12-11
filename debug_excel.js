import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const XLSX = require('xlsx');
const path = require('path');

const filePath = 'c:/Users/Fernando/Downloads/siat/Control_de_Transacciones.xlsx';

try {
    console.log(`Reading file: ${filePath}`);
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    console.log(`Sheet Name: ${sheetName}`);
    const worksheet = workbook.Sheets[sheetName];

    // Read raw with header: 1 to see the first few rows as arrays
    const rawRows = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    console.log('\n--- First 5 Raw Rows (Array of Arrays) ---');
    console.log(rawRows.slice(0, 5));

    // Read as standard JSON (default behavior)
    const json = XLSX.utils.sheet_to_json(worksheet);
    console.log('\n--- First 2 Rows (Standard JSON) ---');
    console.log(JSON.stringify(json.slice(0, 2), null, 2));

    // Test Normalization
    const normalizedJson = json.map(row => {
        const newRow = {};
        Object.keys(row).forEach(key => {
            const cleanKey = key.toString().trim().toUpperCase().replace(/\s+/g, ' ');
            newRow[cleanKey] = row[key];
        });
        return newRow;
    });

    console.log('\n--- First 2 Rows (Normalized JSON) ---');
    console.log(JSON.stringify(normalizedJson.slice(0, 2), null, 2));

    // Test Mapping Logic
    const row = normalizedJson[0];
    if (row) {
        const getVal = (keys) => {
            for (let k of keys) {
                const cleanK = k.toUpperCase();
                if (row[cleanK] !== undefined) return row[cleanK];
            }
            return undefined;
        };

        const mapped = {
            nro: getVal(['N°', 'NRO', 'NO']),
            tipoContrato: getVal(['TIPO CONTRATO']),
            importeTotal: getVal(['IMPORTE TOTAL (BS)', 'IMPORTE TOTAL']),
            nitProveedor: getVal(['NIT PROVEEDOR', 'NIT'])
        };
        console.log('\n--- Mapped Data Test ---');
        console.log(mapped);
    }

} catch (error) {
    console.error('Error:', error.message);
}
