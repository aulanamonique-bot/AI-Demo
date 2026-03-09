/**
 * Google Apps Script: Axis Integrations Landing Lead Intake → Google Sheets
 * 1) Create a Google Sheet
 * 2) Extensions → Apps Script → paste this file
 * 3) Replace SPREADSHEET_ID and SHEET_NAME if desired
 * 4) Deploy → New deployment → Web app
 *    Execute as: Me
 *    Who has access: Anyone (or Anyone with link)
 * 5) Copy the /exec URL into script.js ENDPOINT
 */

const SPREADSHEET_ID = "PASTE_SHEET_ID_HERE";
const SHEET_NAME = "Leads";

function doPost(e){
  try{
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

    const headers = ["Lead ID","Created At","Lead Name","Company","Email","Phone","Process","Desired Outcome","Pain Points","Build Type","Raw JSON"];
    if (sh.getLastRow() === 0){
      sh.getRange(1,1,1,headers.length).setValues([headers]);
      sh.setFrozenRows(1);
    }

    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    const now = new Date();
    const tz = Session.getScriptTimeZone();
    const leadId = "AX-" + Utilities.formatDate(now, tz, "yyyyMMdd-HHmmss");

    sh.appendRow([
      leadId,
      now,
      data.leadName || "",
      data.company || "",
      data.email || "",
      data.phone || "",
      data.process || "",
      data.desired || "",
      data.pain || "",
      data.buildType || "",
      JSON.stringify(data)
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok:true, leadId }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch(err){
    return ContentService
      .createTextOutput(JSON.stringify({ ok:false, error:String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
