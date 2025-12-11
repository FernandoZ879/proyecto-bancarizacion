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
        console.log('--- ALL KEYS FROM FIRST ROW ---');
        Object.keys(json[0]).forEach((key, index) => {
            console.log(`${index + 1}. "${key}"`);
        });

        console.log('\n--- FIRST ROW DATA ---');
        console.log(JSON.stringify(json[0], null, 2));
    }

} catch (error) {
    console.error('Error:', error.message);
}
