/**
 * VBHI Form → Google Sheets
 * Deploy as Web App (Execute as: Me, Who has access: Anyone)
 * After updating: Deploy → Manage deployments → Edit → New version → Deploy
 */

var HEADERS = [
  'Submitted At',
  'Form Type',
  'Application ID',
  'Student Name',
  'Email',
  'Phone',
  'Course',
  'Parent Name',
  'Date of Birth',
  'Gender',
  'Address',
  'Previous School',
  'Previous Marks',
  'Photo',
  'Documents',
  'Subject',
  'Message',
  'Email Subject',
];

// Maps each column header → field name sent from the website
var FIELD_KEYS = [
  'submittedAt',
  'formType',
  'applicationId',
  'studentName',
  'email',
  'phone',
  'course',
  'parentName',
  'dob',
  'gender',
  'address',
  'previousSchool',
  'previousMarks',
  'photo',
  'documents',
  'subject',
  'message',
  'emailSubject',
];

function ensureHeaders(sheet) {
  var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);

  if (sheet.getLastRow() === 0) {
    headerRange.setValues([HEADERS]);
  } else {
    var existing = headerRange.getValues()[0];
    var needsFix = false;
    for (var i = 0; i < HEADERS.length; i++) {
      if (String(existing[i] || '').trim() !== HEADERS[i]) {
        needsFix = true;
        break;
      }
    }
    if (needsFix) {
      headerRange.setValues([HEADERS]);
    }
  }

  headerRange.setFontWeight('bold').setBackground('#0c1e3a').setFontColor('#ffffff');
  sheet.setFrozenRows(1);
}

function parseParams(e) {
  var p = {};
  if (e && e.parameter) {
    Object.keys(e.parameter).forEach(function(key) {
      p[key] = e.parameter[key];
    });
  }

  // Fallback: parse raw POST body if parameters are missing
  if (e && e.postData && e.postData.contents) {
    var pairs = e.postData.contents.split('&');
    for (var i = 0; i < pairs.length; i++) {
      var parts = pairs[i].split('=');
      if (parts.length >= 2) {
        var k = decodeURIComponent(parts[0].replace(/\+/g, ' '));
        var v = decodeURIComponent(parts.slice(1).join('=').replace(/\+/g, ' '));
        if (p[k] === undefined || p[k] === '') {
          p[k] = v;
        }
      }
    }
  }

  return p;
}

function buildRow(p) {
  var row = [];
  for (var i = 0; i < FIELD_KEYS.length; i++) {
    var key = FIELD_KEYS[i];
    if (key === 'submittedAt') {
      row.push(
        p.submittedAt || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
      );
    } else {
      row.push(p[key] != null ? String(p[key]) : '');
    }
  }
  return row;
}

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    ensureHeaders(sheet);

    var p = parseParams(e);
    sheet.appendRow(buildRow(p));

    return ContentService.createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ success: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ status: 'VBHI Google Sheet endpoint is active' }))
    .setMimeType(ContentService.MimeType.JSON);
}
