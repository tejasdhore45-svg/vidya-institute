import { GOOGLE_SCRIPT_URL } from '../config/googleSheets';

export function buildSheetRow(fields, formType, subject = '') {
  return {
    submittedAt: new Date().toLocaleString('en-IN'),
    formType: fields.Form_Type || formType || '',
    applicationId:
      fields.Application_ID || fields.Application_Number || fields.applicationId || '',
    studentName:
      fields.Student_Name || fields.Full_Name || fields.name || fields.studentName || '',
    email: fields.Email || fields.email || '',
    phone: fields.Phone || fields.phone || '',
    course: fields.Course || fields.Course_Applying || fields.course || '',
    parentName: fields.Parent_Name || '',
    dob: fields.Date_of_Birth || '',
    gender: fields.Gender || '',
    address: fields.Address || '',
    previousSchool: fields.Previous_School || '',
    previousMarks: fields.Previous_Marks || '',
    photo: fields.Photo_Uploaded || '',
    documents: fields.Documents_Uploaded || '',
    subject: fields.Subject || fields.subject || '',
    message: fields.Message || fields.message || '',
    emailSubject: subject,
  };
}

export async function saveToGoogleSheet(row) {
  const url = GOOGLE_SCRIPT_URL?.trim();
  if (!url) return { saved: false, needsSetup: true };

  try {
    const body = new URLSearchParams();
    // Always send every column key (even empty) so Sheet columns stay aligned
    Object.entries(row).forEach(([key, value]) => {
      body.append(key, value != null ? String(value) : '');
    });

    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      mode: 'no-cors',
    });

    return { saved: true };
  } catch {
    return { saved: false, error: 'Could not reach Google Sheet' };
  }
}

export function isGoogleSheetConfigured() {
  return Boolean(GOOGLE_SCRIPT_URL?.trim());
}
