/**
 * Suini & Eshan — RSVP + Wishes collector
 *
 * Setup:
 * 1. Open the Google Sheet → Extensions → Apps Script, paste this whole file into Code.gs, save.
 * 2. Run `setup` once (authorise when asked) — it creates the "RSVP" and "Wishes" sheets with headers.
 * 3. Deploy → New deployment → type "Web app"
 *      Execute as: Me    Who has access: Anyone
 * 4. Copy the Web app URL (ends in /exec) into GOOGLE_SCRIPT_URL on the website.
 * After editing this script later: Deploy → Manage deployments → Edit → Version: New version.
 */

var SPREADSHEET_ID = '12BGmZc_AlMVlp_yy6pRHQOS4xG9LaLqoK9Gnn2zjxGw';

var SHEETS = {
  rsvp: {
    name: 'RSVP',
    headers: ['Timestamp', 'Name', 'Attending', 'Number of Guests', 'Invited As'],
    widths: [170, 220, 110, 140, 220],
  },
  wish: {
    name: 'Wishes',
    headers: ['Timestamp', 'Name', 'Wish', 'Invited As'],
    widths: [170, 220, 480, 220],
  },
};

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var cfg = SHEETS[data.type];
    if (!cfg) return json({ ok: false, error: 'Unknown type' });

    var name = clean(data.name, 100);
    if (!name) return json({ ok: false, error: 'Name is required' });

    var sheet = getSheet(cfg);
    var row;
    if (data.type === 'rsvp') {
      var attending = data.attending === true;
      row = [new Date(), name, attending ? 'Yes' : 'No', attending ? Number(data.guests) || 1 : 0, clean(data.invitedAs, 100)];
    } else {
      var message = clean(data.message, 1000);
      if (!message) return json({ ok: false, error: 'Wish is required' });
      row = [new Date(), name, message, clean(data.invitedAs, 100)];
    }
    sheet.appendRow(row);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json({ ok: true, message: 'RSVP endpoint is running' });
}

/** Run once from the editor to create both sheets with headers. Safe to run again. */
function setup() {
  getSheet(SHEETS.rsvp);
  getSheet(SHEETS.wish);
}

/** Returns the sheet, creating it (and its header row) if it does not exist yet. */
function getSheet(cfg) {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheet = ss.getSheetByName(cfg.name) || ss.insertSheet(cfg.name);
  if (sheet.getLastRow() === 0) {
    sheet
      .getRange(1, 1, 1, cfg.headers.length)
      .setValues([cfg.headers])
      .setFontWeight('bold')
      .setFontColor('#FFFFFF')
      .setBackground('#4A6151')
      .setHorizontalAlignment('center');
    sheet.setFrozenRows(1);
    cfg.widths.forEach(function (w, i) {
      sheet.setColumnWidth(i + 1, w);
    });
    sheet.getRange('A:A').setNumberFormat('yyyy-mm-dd hh:mm:ss');
    if (cfg.name === 'Wishes') sheet.getRange('C:C').setWrap(true);
  }
  return sheet;
}

/** Trims text and stops values starting with = + - @ being run as spreadsheet formulas. */
function clean(value, max) {
  var s = String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
