/**
 * Gaurishankar Celebrations — Leads to Google Sheets & Gmail Notifier
 *
 * SETUP:
 * 1. Create a new Google Sheet (https://sheets.new) and name it "Gaurishankar Celebrations Leads".
 * 2. Open Extensions -> Apps Script, delete any starter code, and paste this entire file.
 * 3. Optional: Set OWNER_EMAIL below to your Gmail address (leave empty to use the Sheet owner's Gmail).
 * 4. Click Deploy -> New deployment -> Select type: "Web app".
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 5. Authorize permissions (allow Google Sheets & Mail access), then copy the Web App URL.
 * 6. Paste that Web App URL into `GOOGLE_SCRIPT_URL` at the top of `script.js`.
 */

const OWNER_EMAIL = ''; // e.g. 'yourname@gmail.com' (leave blank to auto-use your Google account email)
const LEADS_SHEET_NAME = 'Leads';
const SUMMARY_SHEET_NAME = 'Daily Summary';
const TIMEZONE = 'Asia/Kolkata';

function doPost(e) {
  try {
    const params = e && e.parameter ? e.parameter : {};
    const now = new Date();
    const submittedDate = Utilities.formatDate(now, TIMEZONE, 'yyyy-MM-dd');
    const submittedTime = Utilities.formatDate(now, TIMEZONE, 'hh:mm a');

    const name = String(params.name || '').trim();
    const phone = String(params.phone || '').trim();
    const eventDate = String(params.eventDate || '').trim();
    const occasion = String(params.occasion || 'Not specified').trim();
    const setting = String(params.setting || 'Not specified').trim();
    const timing = String(params.timing || 'Not specified').trim();
    const guests = String(params.guests || 'Not specified').trim();
    const notes = String(params.notes || '').trim();

    if (!name || !phone || !eventDate) {
      return jsonResponse({ ok: false, error: 'Missing required fields (name, phone, eventDate).' });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const leadsSheet = getOrCreateLeadsSheet_(ss);
    const summarySheet = getOrCreateSummarySheet_(ss);

    const leadNumber = Math.max(leadsSheet.getLastRow(), 1);
    const leadId = 'GC-' + Utilities.formatDate(now, TIMEZONE, 'yyyyMMdd') + '-' + String(leadNumber).padStart(3, '0');

    leadsSheet.appendRow([
      leadId,
      submittedDate,
      submittedTime,
      name,
      phone,
      eventDate,
      occasion,
      setting,
      timing,
      guests,
      notes || 'Requesting availability & venue walkthrough',
      'New Lead'
    ]);

    updateDailySummary_(summarySheet, submittedDate, occasion, name);
    sendGmailNotification_({
      leadId,
      submittedDate,
      submittedTime,
      name,
      phone,
      eventDate,
      occasion,
      setting,
      timing,
      guests,
      notes,
      sheetUrl: ss.getUrl()
    });

    return jsonResponse({ ok: true, leadId: leadId });
  } catch (err) {
    return jsonResponse({ ok: false, error: err && err.message ? err.message : String(err) });
  }
}

function doGet() {
  return jsonResponse({ ok: true, service: 'Gaurishankar Celebrations Lead Receiver' });
}

function getOrCreateLeadsSheet_(ss) {
  let sheet = ss.getSheetByName(LEADS_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(LEADS_SHEET_NAME);
    const headers = [
      'Lead ID',
      'Submitted Date (IST)',
      'Submitted Time (IST)',
      'Host Name',
      'Phone / WhatsApp',
      'Preferred Event Date',
      'Occasion',
      'Preferred Setting',
      'Timing',
      'Estimated Guests',
      'Notes',
      'Lead Status'
    ];
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setBackground('#132a21').setFontColor('#f9f5ee').setFontWeight('bold');
    sheet.autoResizeColumns(1, headers.length);
  }
  return sheet;
}

function getOrCreateSummarySheet_(ss) {
  let sheet = ss.getSheetByName(SUMMARY_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SUMMARY_SHEET_NAME);
    const headers = [
      'Date (IST)',
      'Total Leads',
      'Weddings & Receptions',
      'Sangeet / Haldi & Mehendi',
      'Engagements',
      'Gatherings',
      'Latest Lead Name'
    ];
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setBackground('#132a21').setFontColor('#f9f5ee').setFontWeight('bold');
    sheet.autoResizeColumns(1, headers.length);
  }
  return sheet;
}

function updateDailySummary_(summarySheet, dateStr, occasion, latestName) {
  const lastRow = summarySheet.getLastRow();
  let targetRow = -1;

  if (lastRow >= 2) {
    const dates = summarySheet.getRange(2, 1, lastRow - 1, 1).getDisplayValues();
    for (let i = 0; i < dates.length; i++) {
      if (String(dates[i][0]).trim() === dateStr) {
        targetRow = i + 2;
        break;
      }
    }
  }

  if (targetRow === -1) {
    targetRow = lastRow + 1;
    summarySheet.getRange(targetRow, 1, 1, 7).setValues([[dateStr, 0, 0, 0, 0, 0, latestName]]);
  }

  // Recompute counts using live COUNTIFS formulas against the Leads sheet for accuracy
  summarySheet.getRange(targetRow, 2).setFormula(`=COUNTIF(${LEADS_SHEET_NAME}!B:B, A${targetRow})`);
  summarySheet.getRange(targetRow, 3).setFormula(`=COUNTIFS(${LEADS_SHEET_NAME}!B:B, A${targetRow}, ${LEADS_SHEET_NAME}!G:G, "*Wedding*")`);
  summarySheet.getRange(targetRow, 4).setFormula(`=COUNTIFS(${LEADS_SHEET_NAME}!B:B, A${targetRow}, ${LEADS_SHEET_NAME}!G:G, "*Sangeet*")`);
  summarySheet.getRange(targetRow, 5).setFormula(`=COUNTIFS(${LEADS_SHEET_NAME}!B:B, A${targetRow}, ${LEADS_SHEET_NAME}!G:G, "*Engagement*")`);
  summarySheet.getRange(targetRow, 6).setFormula(`=COUNTIFS(${LEADS_SHEET_NAME}!B:B, A${targetRow}, ${LEADS_SHEET_NAME}!G:G, "*Gathering*")`);
  summarySheet.getRange(targetRow, 7).setValue(latestName);
}

function sendGmailNotification_(lead) {
  const recipient = OWNER_EMAIL || Session.getEffectiveUser().getEmail();
  if (!recipient) return;

  const subject = `New Wedding Lawn Inquiry: ${lead.name} (${lead.eventDate})`;
  const plainBody = [
    'New Availability Request — Gaurishankar Celebrations (Tumsar, Mangli)',
    '---------------------------------------------------------------------',
    `Lead ID: ${lead.leadId}`,
    `Submitted: ${lead.submittedDate} at ${lead.submittedTime} IST`,
    `Host Name: ${lead.name}`,
    `Phone / WhatsApp: ${lead.phone}`,
    `Preferred Event Date: ${lead.eventDate}`,
    `Occasion: ${lead.occasion}`,
    `Preferred Setting: ${lead.setting} (${lead.timing})`,
    `Estimated Guests: ${lead.guests}`,
    `Notes: ${lead.notes || 'Requesting availability & venue walkthrough'}`,
    '',
    `View all leads & daywise counts in Google Sheet: ${lead.sheetUrl}`
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5dccb; border-radius: 10px; overflow: hidden;">
      <div style="background: #132a21; color: #f9f5ee; padding: 18px 22px;">
        <div style="font-size: 12px; letter-spacing: 1px; text-transform: uppercase; color: #e0af5a;">Gaurishankar Celebrations &middot; Tumsar</div>
        <h2 style="margin: 6px 0 0; font-size: 20px;">New Availability &amp; Venue Tour Request</h2>
      </div>
      <div style="padding: 20px 22px; background: #faf6ef; color: #1f1d1a;">
        <p style="margin: 0 0 14px; font-size: 14px;">Lead ID: <strong>${escapeHtml_(lead.leadId)}</strong> &bull; Received ${escapeHtml_(lead.submittedDate)} at ${escapeHtml_(lead.submittedTime)} IST</p>
        <table style="width: 100%; border-collapse: collapse; background: #ffffff; border: 1px solid #e5dccb;">
          <tr><td style="padding: 9px 12px; border-bottom: 1px solid #eee; font-weight: bold; width: 38%;">Host Name</td><td style="padding: 9px 12px; border-bottom: 1px solid #eee;">${escapeHtml_(lead.name)}</td></tr>
          <tr><td style="padding: 9px 12px; border-bottom: 1px solid #eee; font-weight: bold;">Phone / WhatsApp</td><td style="padding: 9px 12px; border-bottom: 1px solid #eee;"><a href="tel:${escapeHtml_(lead.phone)}">${escapeHtml_(lead.phone)}</a></td></tr>
          <tr><td style="padding: 9px 12px; border-bottom: 1px solid #eee; font-weight: bold;">Preferred Event Date</td><td style="padding: 9px 12px; border-bottom: 1px solid #eee;"><strong>${escapeHtml_(lead.eventDate)}</strong></td></tr>
          <tr><td style="padding: 9px 12px; border-bottom: 1px solid #eee; font-weight: bold;">Occasion</td><td style="padding: 9px 12px; border-bottom: 1px solid #eee;">${escapeHtml_(lead.occasion)}</td></tr>
          <tr><td style="padding: 9px 12px; border-bottom: 1px solid #eee; font-weight: bold;">Setting &amp; Timing</td><td style="padding: 9px 12px; border-bottom: 1px solid #eee;">${escapeHtml_(lead.setting)} (${escapeHtml_(lead.timing)})</td></tr>
          <tr><td style="padding: 9px 12px; border-bottom: 1px solid #eee; font-weight: bold;">Estimated Guests</td><td style="padding: 9px 12px; border-bottom: 1px solid #eee;">${escapeHtml_(lead.guests)}</td></tr>
          <tr><td style="padding: 9px 12px; font-weight: bold;">Notes</td><td style="padding: 9px 12px;">${escapeHtml_(lead.notes || 'Requesting availability & venue walkthrough')}</td></tr>
        </table>
        <p style="margin: 18px 0 0;">
          <a href="${lead.sheetUrl}" style="display: inline-block; background: #c8923a; color: #16130d; text-decoration: none; font-weight: bold; padding: 10px 18px; border-radius: 999px;">Open Leads Google Sheet</a>
        </p>
      </div>
    </div>
  `;

  MailApp.sendEmail({
    to: recipient,
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody
  });
}

function escapeHtml_(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
