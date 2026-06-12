// Genera Registro_Requerimientos.xlsx con una tabla con formato (la que Power Automate necesita)
// Uso: node gen-excel.js
const ExcelJS = require('exceljs');

(async () => {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'Bootcamp Power Automate CESDE';
  const ws = wb.addWorksheet('Registro');

  ws.addTable({
    name: 'Tabla1',
    ref: 'A1',
    headerRow: true,
    style: { theme: 'TableStyleMedium2', showRowStripes: true },
    columns: [
      { name: 'Solicitante' },
      { name: 'Correo' },
      { name: 'Tipo' },
      { name: 'Estado' },
      { name: 'FechaRegistro' },
      { name: 'Aprobador' },
    ],
    rows: [
      ['Ejemplo: Juan Perez (puedes borrar esta fila)', 'juan@ejemplo.com', 'Permiso', 'Aprobado', '2026-06-13', 'jgallego_test@cesde.edu.co'],
    ],
  });

  ws.columns.forEach((c) => (c.width = 24));
  ws.getRow(1).font = { bold: true };

  await wb.xlsx.writeFile('Registro_Requerimientos.xlsx');
  console.log('OK: Registro_Requerimientos.xlsx generado');
})();
