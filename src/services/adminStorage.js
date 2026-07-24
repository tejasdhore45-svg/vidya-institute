const STORAGE_KEY = 'vbhi_admin_data';
const AUTH_KEY = 'vbhi_admin_auth';
const QUERIES_KEY = 'vbhi_student_queries';

const defaultData = {
  admissions: [],
  courses: [],
  faculty: [],
  gallery: [],
  news: [],
  events: [],
  notices: [],
  chatbotKB: [],
  seo: {
    title: 'Vidya Bharati Institute of Higher Education',
    description: 'Premier school & college for admissions, courses, and campus life.',
    keywords: 'college admission, school, engineering, MBA, medical, Pune',
  },
  settings: {
    collegeName: 'Vidya Bharati Institute of Higher Education',
    email: 'tejasdhore45@gmail.com',
    phone: '+91 9370247537',
    address: 'Plot No. 42, Knowledge Park, Hinjawadi Phase II, Pune 411057',
    admissionDeadline: '30 June 2026',
    web3formsAccessKey: '65336946-f6a4-4cc5-963a-5fb45ff2f989',
  },
  users: [
    { id: 1, name: 'Tejas Dhore', email: 'tejasdhore45@gmail.com', role: 'Super Admin' },
    { id: 2, name: 'Admission Officer', email: 'admission@vbhi.edu', role: 'Admin' },
  ],
  media: [],
  analytics: {
    pageViews: 12450,
    formSubmissions: 342,
    chatbotQueries: 1890,
    whatsappClicks: 567,
  },
};

export function getAdminData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? { ...defaultData, ...JSON.parse(stored) } : { ...defaultData };
  } catch {
    return { ...defaultData };
  }
}

export function saveAdminData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function updateSection(section, items) {
  const data = getAdminData();
  data[section] = items;
  saveAdminData(data);
  return data;
}

export function addItem(section, item) {
  const data = getAdminData();
  const id = Date.now();
  data[section] = [...(data[section] || []), { ...item, id }];
  saveAdminData(data);
  return data;
}

export function deleteItem(section, id) {
  const data = getAdminData();
  data[section] = (data[section] || []).filter((i) => i.id !== id);
  saveAdminData(data);
  return data;
}

export function loginAdmin(email, password) {
  if ((email === 'tejasdhore45@gmail.com' || email === 'admin@vbhi.edu') && password === 'admin123') {
    localStorage.setItem(AUTH_KEY, JSON.stringify({ email, loggedIn: true, time: Date.now() }));
    return true;
  }
  return false;
}

export function logoutAdmin() {
  localStorage.removeItem(AUTH_KEY);
}

export function isAdminLoggedIn() {
  try {
    const auth = JSON.parse(localStorage.getItem(AUTH_KEY));
    return auth?.loggedIn === true;
  } catch {
    return false;
  }
}

export function logStudentQuery(query, language = 'en') {
  const queries = getStudentQueries();
  queries.unshift({
    id: Date.now(),
    query,
    language,
    status: 'pending',
    date: new Date().toLocaleString('en-IN'),
  });
  localStorage.setItem(QUERIES_KEY, JSON.stringify(queries.slice(0, 100)));
}

export function getStudentQueries() {
  try {
    return JSON.parse(localStorage.getItem(QUERIES_KEY)) || [];
  } catch {
    return [];
  }
}

export function updateQueryStatus(id, status) {
  const queries = getStudentQueries().map((q) => (q.id === id ? { ...q, status } : q));
  localStorage.setItem(QUERIES_KEY, JSON.stringify(queries));
}

export function exportBackup() {
  return JSON.stringify({
    adminData: getAdminData(),
    studentQueries: getStudentQueries(),
    exportedAt: new Date().toISOString(),
  }, null, 2);
}

export function importBackup(jsonString) {
  try {
    const backup = JSON.parse(jsonString);
    if (backup.adminData) saveAdminData(backup.adminData);
    if (backup.studentQueries) localStorage.setItem(QUERIES_KEY, JSON.stringify(backup.studentQueries));
    return true;
  } catch {
    return false;
  }
}

export function getChatbotKB() {
  const data = getAdminData();
  return data.chatbotKB?.length > 0 ? data.chatbotKB : null;
}
