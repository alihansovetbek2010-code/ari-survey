// ARI survey: receives responses from index.html and appends them to this Google Sheet.
// Setup: open the Sheet > Extensions > Apps Script, paste this file, then
// Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
// Copy the web app URL into ENDPOINT near the top of the script in index.html.

const SHEET_NAME = 'Responses';
const FIELDS = [
  'submitted_at', 'language',
  'q1_part', 'q2_stage_or_system', 'q3_problem', 'q4_why_hard',
  'q5_frequency', 'q6_impact', 'q7_tried', 'q8_status', 'q9_resources',
  'q10_seasons', 'q10_country', 'q11_research', 'q11_team_number', 'q12_comment'
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(FIELDS);
    sheet.appendRow(FIELDS.map(f => String(data[f] == null ? '' : data[f]).slice(0, 1000)));
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
