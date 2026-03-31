// ============================================================
// SCRIPT DE GOOGLE APPS – RESERVAS EL MANANTIAL
// Pega este código completo en Extensions → Apps Script
// ============================================================

function doPost(e) {
  try {
    var ss   = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Reservaciones');

    // Si la hoja no existe, la crea
    if (!sheet) {
      sheet = ss.insertSheet('Reservaciones');
    }

    // Si está vacía, agrega los encabezados
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        '📅 Fecha de Registro',
        '👤 Nombre',
        '📞 Teléfono',
        '🗓️ Fecha de Visita',
        '🕐 Hora de Llegada',
        '🎉 Tipo de Visita',
        '👥 No. de Personas',
        '📝 Nota Especial',
        '✅ Estado'
      ]);

      // Formato de encabezados
      var header = sheet.getRange(1, 1, 1, 9);
      header.setBackground('#2d4a2d');
      header.setFontColor('#ffffff');
      header.setFontWeight('bold');
      header.setFontSize(11);
      sheet.setFrozenRows(1);
      sheet.setColumnWidth(1, 160);
      sheet.setColumnWidth(2, 180);
      sheet.setColumnWidth(3, 150);
      sheet.setColumnWidth(4, 180);
      sheet.setColumnWidth(5, 130);
      sheet.setColumnWidth(6, 200);
      sheet.setColumnWidth(7, 140);
      sheet.setColumnWidth(8, 220);
      sheet.setColumnWidth(9, 120);
    }

    // Parsear datos del formulario
    var data = JSON.parse(e.postData.contents);

    var ahora = new Date();
    var fechaRegistro = Utilities.formatDate(ahora, 'America/Mexico_City', 'dd/MM/yyyy HH:mm');

    // Agregar fila con los datos
    var fila = [
      fechaRegistro,
      data.nombre    || '',
      data.telefono  || '',
      data.fecha     || '',
      data.hora      || '',
      data.tipo      || '',
      data.personas  || '',
      data.nota      || '',
      'Pendiente ⏳'
    ];

    sheet.appendRow(fila);

    // Colorear filas alternas para mejor lectura
    var ultimaFila = sheet.getLastRow();
    if (ultimaFila % 2 === 0) {
      sheet.getRange(ultimaFila, 1, 1, 9).setBackground('#f5f0e8');
    }

    // Respuesta exitosa
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', mensaje: 'Reserva guardada correctamente' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', mensaje: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Necesario para que el script acepte peticiones externas
function doGet(e) {
  return ContentService
    .createTextOutput('El Manantial – API de Reservaciones activa ✅')
    .setMimeType(ContentService.MimeType.TEXT);
}
