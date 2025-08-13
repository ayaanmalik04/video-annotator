// Google Apps Script (Web App) to receive POSTs and append to a Google Sheet.
// 1) Create a new Apps Script (script.google.com), paste this, deploy as Web App (Anyone with link).
// 2) Copy the Web App URL and pass it to annotator_ep.html via ?ep=<URL>.

const SHEET_NAME = 'Annotations';

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const sheet = getSheet_();
    const headers = [
      'id','url','user','started_at','submitted_at',
      'object_permanence','non_interpenetration','gravity_consistency','temporal_continuity','contact_causality','rigid_shape_consistency','instruction_following'
    ];
    const row = headers.map(h => body[h] ?? '');
    sheet.appendRow(row);
    return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)})).setMimeType(ContentService.MimeType.JSON);
  }
}

function getSheet_(){
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      'id','url','user','started_at','submitted_at',
      'object_permanence','non_interpenetration','gravity_consistency','temporal_continuity','contact_causality','rigid_shape_consistency','instruction_following'
    ]);
  }
  return sheet;
}
