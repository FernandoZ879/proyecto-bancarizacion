import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const XLSX = require('xlsx');

const filePath = 'c:/Users/Fernando/Downloads/siat/Control_de_Transacciones.xlsx';

try {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const json = XLSX.utils.sheet_to_json(worksheet);

    if (json.length > 0) {
        const row = json[0];
        const keys = Object.keys(row);
        console.log('--- RAW KEYS ---');
        console.log(keys);

        const normalizedKeys = keys.map(k => k.toString().trim().toUpperCase().replace(/\s+/g, ' '));
        console.log('\n--- NORMALIZED KEYS ---');
        console.log(normalizedKeys);
    } else {
        console.log('No data found in file.');
    }

} catch (error) {
    console.error('Error:', error.message);
}
