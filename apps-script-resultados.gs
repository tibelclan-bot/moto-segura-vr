/**
 * Moto Segura VR — registro de resultados en Google Sheets
 * 1. Crea una hoja de cálculo nueva > Extensiones > Apps Script y pega este código.
 * 2. Implementar > Nueva implementación > Tipo: Aplicación web
 *    - Ejecutar como: Yo   - Quién tiene acceso: Cualquier usuario
 * 3. Copia la URL que termina en /exec y pégala en CONFIG.RESULTS_URL dentro de index.html.
 */
const HOJA = 'Resultados VR';
const COLUMNAS = ['Fecha', 'Nombre', 'Documento', 'Empresa', 'Modo', 'Puntaje', 'Tiempo (s)',
  'Peligros/Pruebas superados', 'Peligros/Pruebas total', 'Maniobras/Conos bien', 'Maniobras/Conos total', 'Infracciones', 'Detalle de pruebas',
  'Teoría correctas', 'Teoría total', 'Puntaje práctica', 'Valoración', 'Observaciones'];   // columnas nuevas al final: las hojas que ya existen siguen funcionando

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(HOJA) || ss.insertSheet(HOJA);
  if (sh.getLastRow() === 0) sh.appendRow(COLUMNAS);
  else if (sh.getLastColumn() < COLUMNAS.length) sh.getRange(1, 1, 1, COLUMNAS.length).setValues([COLUMNAS]);   // completa los títulos nuevos
  sh.appendRow([d.fecha, d.nombre, d.documento, d.empresa, d.modo, d.puntaje, d.tiempo_s,
    d.peligros_superados, d.peligros_total, d.maniobras_ok, d.maniobras_total, d.infracciones, d.notas,
    d.teoria_ok, d.teoria_total, d.puntaje_practica, d.valoracion, d.observaciones]);
  return ContentService.createTextOutput('ok');
}
