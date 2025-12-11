import { createRequire } from 'module';
import { writeFileSync } from 'fs';
const require = createRequire(import.meta.url);
const XLSX = require('xlsx');

const filePath = 'c:/Users/Fernando/Downloads/siat/Control_de_Transacciones.xlsx';

try {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const json = XLSX.utils.sheet_to_json(worksheet);

    if (json.length > 0) {
        const output = {
            keys: Object.keys(json[0]),
            firstRow: json[0]
        };

        writeFileSync('excel_structure.json', JSON.stringify(output, null, 2));
        console.log('Structure saved to excel_structure.json');
    }

} catch (error) {
    console.error('Error:', error.message);
}
