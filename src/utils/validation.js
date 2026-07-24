const PHONE_REGEX = /^[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_REGEX = /^[a-zA-Z\s.'-]{2,60}$/;

export function validateName(value, fieldName = 'Name') {
  if (!value?.trim()) return `${fieldName} is required`;
  if (!NAME_REGEX.test(value.trim())) return `${fieldName} must be 2-60 letters only`;
  return '';
}

export function validateEmail(value) {
  if (!value?.trim()) return 'Email is required';
  if (!EMAIL_REGEX.test(value.trim())) return 'Enter a valid email address';
  return '';
}

export function validatePhone(value) {
  const cleaned = value?.replace(/\D/g, '') || '';
  if (!cleaned) return 'Phone number is required';
  if (!PHONE_REGEX.test(cleaned)) return 'Enter a valid 10-digit Indian mobile number';
  return '';
}

export function validateDOB(value) {
  if (!value) return 'Date of birth is required';
  const dob = new Date(value);
  const today = new Date();
  const age = today.getFullYear() - dob.getFullYear();
  if (age < 3 || age > 60) return 'Please enter a valid date of birth';
  return '';
}

export function validateAddress(value) {
  if (!value?.trim()) return 'Address is required';
  if (value.trim().length < 10) return 'Address must be at least 10 characters';
  return '';
}

export function validatePreviousSchool(value) {
  if (!value?.trim()) return 'Previous school/college name is required';
  return '';
}

export function validateMarks(value) {
  if (!value?.trim()) return 'Previous marks are required';
  const num = parseFloat(value);
  if (isNaN(num) || num < 0 || num > 100) return 'Enter marks between 0 and 100';
  return '';
}

export function validateCourse(value) {
  if (!value) return 'Please select a course';
  return '';
}

export function validateGender(value) {
  if (!value) return 'Please select gender';
  return '';
}

export function validatePhoto(file) {
  if (!file) return 'Passport photo is required';
  const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (!allowed.includes(file.type)) return 'Photo must be JPG, PNG, or WEBP';
  if (file.size > 2 * 1024 * 1024) return 'Photo must be under 2 MB';
  return '';
}

export function validateDocuments(files) {
  if (!files || files.length === 0) return 'Upload at least one document (marksheet, TC, etc.)';
  const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
  for (const file of files) {
    if (!allowed.includes(file.type)) return 'Documents must be JPG, PNG, or PDF';
    if (file.size > 5 * 1024 * 1024) return 'Each document must be under 5 MB';
  }
  return '';
}

export function validateDeclaration(checked) {
  if (!checked) return 'You must accept the declaration to submit';
  return '';
}

export function validateStep(step, form, files) {
  const errors = {};

  if (step === 0) {
    const e1 = validateName(form.studentName, 'Student name');
    if (e1) errors.studentName = e1;
    const e2 = validateName(form.parentName, 'Parent name');
    if (e2) errors.parentName = e2;
    const e3 = validatePhone(form.phone);
    if (e3) errors.phone = e3;
    const e4 = validateEmail(form.email);
    if (e4) errors.email = e4;
    const e5 = validateDOB(form.dob);
    if (e5) errors.dob = e5;
    const e6 = validateGender(form.gender);
    if (e6) errors.gender = e6;
    const e7 = validateAddress(form.address);
    if (e7) errors.address = e7;
  }

  if (step === 1) {
    const e1 = validatePreviousSchool(form.previousSchool);
    if (e1) errors.previousSchool = e1;
    const e2 = validateMarks(form.previousMarks);
    if (e2) errors.previousMarks = e2;
    const e3 = validateCourse(form.course);
    if (e3) errors.course = e3;
  }

  if (step === 2) {
    const e1 = validatePhoto(files.photo);
    if (e1) errors.photo = e1;
    const e2 = validateDocuments(files.documents);
    if (e2) errors.documents = e2;
  }

  if (step === 3) {
    const e1 = validateDeclaration(form.declaration);
    if (e1) errors.declaration = e1;
  }

  return errors;
}
