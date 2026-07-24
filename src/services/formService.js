import { addItem, logStudentQuery, getAdminData, saveAdminData } from './adminStorage';
import { WEB3FORMS_ACCESS_KEY } from '../config/formConfig';
import { buildSheetRow, saveToGoogleSheet } from './googleSheets';

const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

function getAccessKey() {
  const settings = getAdminData().settings || {};
  return settings.web3formsAccessKey?.trim() || WEB3FORMS_ACCESS_KEY;
}

function saveLocally(type, data) {
  if (type === 'admission' || type === 'quick-admission') {
    addItem('admissions', {
      studentName: data.studentName || data.name || data.Full_Name,
      course: data.course || data.Course || data.Course_Applying,
      phone: data.phone || data.Phone,
      email: data.email || data.Email,
      applicationId: data.applicationId || data.Application_Number || data.Application_ID,
      status: 'New',
      formType: type,
      submittedAt: new Date().toLocaleString('en-IN'),
    });
  } else if (type === 'contact') {
    logStudentQuery(
      `Contact from ${data.name}: ${data.subject} — ${data.message} (${data.email}${data.phone ? ', ' + data.phone : ''})`
    );
  }

  const adminData = getAdminData();
  adminData.analytics = {
    ...adminData.analytics,
    formSubmissions: (adminData.analytics?.formSubmissions || 0) + 1,
  };
  saveAdminData(adminData);
}

async function sendViaWeb3Forms(fields, subject) {
  const accessKey = getAccessKey();
  if (!accessKey) return { emailed: false, needsSetup: true };

  const studentEmail = fields.Email || fields.email || '';

  try {
    const response = await fetch(WEB3FORMS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        subject,
        from_name: 'VBHI Website',
        email: studentEmail || 'noreply@vbhi.edu',
        botcheck: '',
        ...fields,
        Submitted_At: new Date().toLocaleString('en-IN'),
      }),
    });

    let result = {};
    try {
      result = await response.json();
    } catch {
      return { emailed: false, error: 'Email server returned invalid response' };
    }

    if (result.success) return { emailed: true };
    return { emailed: false, error: result.message || `Email failed (${response.status})` };
  } catch {
    return { emailed: false, error: 'Could not reach email server' };
  }
}

export async function submitForm(fields, subject, type = 'general') {
  saveLocally(type, fields);

  const sheetRow = buildSheetRow(fields, type, subject);

  const [emailResult, sheetResult] = await Promise.all([
    sendViaWeb3Forms(fields, subject),
    saveToGoogleSheet(sheetRow),
  ]);

  return { ok: true, savedLocally: true, sheetSaved: sheetResult.saved, ...emailResult };
}

export async function submitAdmissionApplication(form, files, applicationId) {
  const photoInfo = files.photo
    ? `${files.photo.name} (${(files.photo.size / 1024).toFixed(0)} KB)`
    : 'Not uploaded';
  const docsInfo = files.documents?.length
    ? files.documents.map((d) => `${d.name} (${(d.size / 1024).toFixed(0)} KB)`).join(', ')
    : 'Not uploaded';

  return submitForm(
    {
      Application_Number: applicationId,
      Student_Name: form.studentName,
      Parent_Name: form.parentName,
      Phone: form.phone,
      Email: form.email,
      Date_of_Birth: form.dob,
      Gender: form.gender,
      Address: form.address,
      Previous_School: form.previousSchool,
      Previous_Marks: form.previousMarks,
      Course_Applying: form.course,
      Photo_Uploaded: photoInfo,
      Documents_Uploaded: docsInfo,
      Note: 'Photo & documents were selected on website. Student must bring originals on verification day. (File attachments need Web3Forms Pro — data sent as text.)',
      Form_Type: 'Full Admission Application',
      studentName: form.studentName,
      course: form.course,
      phone: form.phone,
      email: form.email,
      applicationId,
    },
    `New Admission - ${form.studentName} (${applicationId})`,
    'admission'
  );
}

export async function submitQuickAdmission(form, applicationId) {
  return submitForm(
    {
      Application_ID: applicationId,
      name: form.name,
      email: form.email,
      Phone: form.phone,
      Course: form.course,
      Message: form.message || '—',
      Form_Type: 'Quick Admission (Homepage)',
      studentName: form.name,
      course: form.course,
      phone: form.phone,
      applicationId,
    },
    `Quick Admission - ${form.name} (${applicationId})`,
    'quick-admission'
  );
}

export async function submitContactForm(form) {
  return submitForm(
    {
      name: form.name,
      email: form.email,
      Phone: form.phone || '—',
      subject: form.subject,
      message: form.message,
      Form_Type: 'Contact Page',
    },
    `Contact: ${form.subject} - ${form.name}`,
    'contact'
  );
}

export function isEmailConfigured() {
  return Boolean(getAccessKey());
}
