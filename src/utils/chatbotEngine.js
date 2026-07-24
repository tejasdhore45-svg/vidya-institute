import knowledge from '../data/chatbotKnowledge.json';
import chatbotFAQ from '../data/chatbotFAQ.json';
import faq from '../data/faq.json';
import courses from '../data/courses.json';
import collegeInfo from '../data/collegeInfo.json';
import { getChatbotKB, logStudentQuery } from '../services/adminStorage';

const GREETING_PATTERNS = [
  /^(hi+|hello+|hey+|hola|yo+|sup|gm|gn)\b/,
  /^(good\s+(morning|afternoon|evening|night|day))\b/,
  /^(namaste|namaskar|नमस्ते|नमस्कार)\b/,
  /^(howdy|greetings|welcome)\b/,
];
const GREETING_EXACT = new Set([
  'hi', 'hii', 'hiii', 'hello', 'hey', 'help', 'start', 'namaste', 'namaskar',
  'नमस्ते', 'नमस्कार', 'good morning', 'good afternoon', 'good evening',
]);
const THANKS_PATTERNS = [/^(thanks|thank you|thankyou|thx|ty|dhanyawad|धन्यवाद|shukriya|शुक्रिया)\b/];
const GOODBYE_PATTERNS = [/^(bye|goodbye|good bye|see you|tata|alvida|अलविदा|फिर मिलेंगे)\b/];
const BOT_INTRO_PATTERNS = [
  'who are you', 'what are you', 'what can you do', 'what do you do', 'your name',
  'tell me about yourself', 'how can you help', 'what is this', 'कौन हो', 'तुम कौन',
  'क्या कर सकते हो', 'आप कौन',
];
const OFF_TOPIC_WORDS = [
  'weather', 'cricket', 'football match', 'movie', 'politics', 'bitcoin', 'crypto',
  'recipe', 'joke', 'song', 'game', 'iphone', 'android', 'python code', 'javascript',
];
const COLLEGE_SIGNALS = [
  'college', 'school', 'admission', 'course', 'fee', 'hostel', 'campus', 'vbhi', 'vidya',
  'placement', 'scholarship', 'faculty', 'exam', 'apply', 'document', 'transport', 'bus',
  'library', 'lab', 'mba', 'btech', 'mbbs', 'neet', 'jee', 'eligibility', 'प्रवेश', 'कोर्स',
  'शुल्क', 'छात्रावास', 'कॉलेज', 'संस्थान', 'प्लेसमेंट', 'छात्रवृत्ति', 'फीस', 'हॉस्टल',
];
const HINDI_CHARS = /[\u0900-\u097F]/;
const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'what', 'how', 'when', 'where', 'who', 'why', 'which',
  'can', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'me', 'my', 'i', 'you', 'your',
  'we', 'our', 'they', 'their', 'this', 'that', 'these', 'those', 'of', 'in', 'on', 'at', 'to',
  'for', 'with', 'about', 'from', 'by', 'or', 'and', 'but', 'if', 'so', 'be', 'have', 'has', 'had',
  'tell', 'know', 'want', 'need', 'please', 'give', 'say', 'explain', 'describe',
  'क्या', 'कैसे', 'कब', 'कहाँ', 'कौन', 'क्यों', 'मुझे', 'मेरा', 'हमारा', 'बताओ', 'बताइए', 'है', 'हैं', 'का', 'की', 'के', 'में', 'से', 'पर', 'और', 'या',
]);

const SYNONYMS = {
  fee: ['fees', 'cost', 'price', 'tuition', 'charge', 'charges', 'payment', 'pay', 'expensive', 'afford', 'structure', 'शुल्क', 'फीस', 'फीस संरचना', 'कितना', 'खर्च', 'पैसा'],
  course: ['courses', 'program', 'programs', 'degree', 'diploma', 'study', 'stream', 'branch', 'कोर्स', 'पाठ्यक्रम', 'डिग्री', 'प्रोग्राम', 'पढ़ाई'],
  admission: ['admissions', 'apply', 'application', 'enroll', 'enrollment', 'register', 'entry', 'प्रवेश', 'दाखिला', 'आवेदन', 'फॉर्म', 'अर्ज', 'भर्ती'],
  hostel: ['accommodation', 'stay', 'room', 'mess', 'lodging', 'boarding', 'छात्रावास', 'हॉस्टल', 'रहना', 'मेस'],
  placement: ['job', 'jobs', 'company', 'companies', 'package', 'recruit', 'career', 'नौकरी', 'प्लेसमेंट', 'पैकेज'],
  scholarship: ['scholarships', 'financial', 'aid', 'concession', 'discount', 'waiver', 'छात्रवृत्ति', 'छूट'],
  document: ['documents', 'certificate', 'certificates', 'marksheet', 'papers', 'required', 'दस्तावेज', 'कागजात', 'प्रमाण पत्र'],
  campus: ['college', 'institute', 'institution', 'university', 'facility', 'facilities', 'infrastructure', 'building', 'कैंपस', 'कॉलेज', 'संस्थान', 'सुविधा'],
  timing: ['timings', 'hours', 'time', 'schedule', 'open', 'close', 'closed', 'समय', 'कार्यालय'],
  contact: ['phone', 'email', 'call', 'reach', 'address', 'location', 'whatsapp', 'number', 'संपर्क', 'फोन', 'पता'],
  faculty: ['teacher', 'teachers', 'professor', 'staff', 'hod', 'शिक्षक', 'फैकल्टी'],
  eligibility: ['eligible', 'qualification', 'criteria', 'percentage', 'marks', 'requirement', 'योग्यता', 'पात्रता'],
  pattern: ['syllabus', 'curriculum', 'semester', 'annual', 'exam pattern', 'education system', 'academic', 'session', 'पैटर्न', 'पाठ्यक्रम', 'सेमेस्टर'],
  engineering: ['btech', 'b.tech', 'cse', 'mechanical', 'computer', 'इंजीनियरिंग', 'इंजीनियर'],
  medical: ['mbbs', 'neet', 'nursing', 'doctor', 'hospital', 'मेडिकल', 'डॉक्टर'],
  management: ['mba', 'business', 'administration', 'मैनेजमेंट', 'एमबीए'],
};

const COURSE_ALIASES = {
  cse: ['computer', 'cs', 'it', 'software', 'coding', 'programming'],
  mechanical: ['mech', 'mechanical'],
  mbbs: ['medical', 'medicine', 'doctor'],
  mba: ['management', 'business'],
  bcom: ['commerce', 'accounting'],
  nursing: ['nurse', 'bsc nursing'],
  polytechnic: ['diploma'],
  junior: ['11th', '12th', 'science', 'hsc', 'intermediate'],
};

export function detectLanguage(text) {
  return HINDI_CHARS.test(text) ? 'hi' : 'en';
}

function isGreeting(message) {
  const msg = normalize(message);
  if (!msg) return false;
  if (GREETING_EXACT.has(msg)) return true;
  if (GREETING_PATTERNS.some((p) => p.test(msg))) return true;
  const tokens = tokenize(msg);
  if (tokens.length <= 3 && tokens.some((t) => ['hi', 'hii', 'hiii', 'hello', 'hey', 'namaste', 'namaskar', 'help'].includes(t))) {
    return true;
  }
  return false;
}

function isThanks(message) {
  const msg = normalize(message);
  return THANKS_PATTERNS.some((p) => p.test(msg));
}

function isGoodbye(message) {
  const msg = normalize(message);
  return GOODBYE_PATTERNS.some((p) => p.test(msg));
}

function isBotIntro(message) {
  const msg = normalize(message);
  return BOT_INTRO_PATTERNS.some((p) => msg.includes(p));
}

function isCollegeRelated(message) {
  const msg = normalize(message);
  const tokens = expandTokens(tokenize(msg));
  if (COLLEGE_SIGNALS.some((s) => msg.includes(s))) return true;
  if (tokens.some((t) => COLLEGE_SIGNALS.some((s) => t.includes(s) || s.includes(t)))) return true;
  if (Object.keys(SYNONYMS).some((k) => tokens.includes(k) || msg.includes(k))) return true;
  if (findCourseInMessage(message)) return true;
  return false;
}

function isOffTopic(message) {
  const msg = normalize(message);
  if (isGreeting(message) || isThanks(message) || isGoodbye(message) || isBotIntro(message)) return false;
  if (isCollegeRelated(message)) return false;
  return OFF_TOPIC_WORDS.some((w) => msg.includes(w));
}

function normalize(text) {
  return text.toLowerCase().trim().replace(/[?!.,;:'"]/g, '').replace(/\s+/g, ' ');
}

function tokenize(text) {
  return normalize(text)
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

function expandTokens(tokens) {
  const expanded = new Set(tokens);
  for (const token of tokens) {
    for (const [root, syns] of Object.entries(SYNONYMS)) {
      if (token === root || syns.some((s) => token.includes(s) || s.includes(token))) {
        expanded.add(root);
        syns.forEach((s) => expanded.add(s));
      }
    }
  }
  return [...expanded];
}

function scoreKeywords(message, keywords = []) {
  let score = 0;
  const tokens = expandTokens(tokenize(message));
  const msg = normalize(message);

  for (const kw of keywords) {
    const key = kw.toLowerCase();
    if (msg.includes(key)) score += key.split(' ').length * 3;
    for (const token of tokens) {
      if (key.includes(token) || token.includes(key)) score += 2;
      if (key.split(' ').some((part) => part === token)) score += 3;
    }
  }
  return score;
}

function scoreFAQ(message, entry) {
  const qScore = scoreKeywords(message, entry.keywords || []);
  const questionWords = tokenize(entry.question || '');
  const msgTokens = tokenize(message);
  let overlap = 0;
  for (const w of msgTokens) {
    if (questionWords.some((qw) => qw.includes(w) || w.includes(qw))) overlap += 2;
  }
  return qScore + overlap;
}

function scoreTopic(message, topic) {
  const allKeywords = [...(topic.keywords || []), ...(topic.keywords_hi || [])];
  return scoreKeywords(message, allKeywords);
}

function findCourseInMessage(message) {
  const msg = normalize(message);
  for (const course of courses) {
    const nameParts = course.name.toLowerCase().split(/[\s()&]+/).filter((p) => p.length > 2);
    const hits = nameParts.filter((p) => msg.includes(p));
    if (hits.length >= 2) return course;
  }

  for (const [key, aliases] of Object.entries(COURSE_ALIASES)) {
    if (aliases.some((a) => msg.includes(a)) || msg.includes(key)) {
      const found = courses.find((c) => c.name.toLowerCase().includes(key) || c.category.toLowerCase().includes(key));
      if (found) return found;
    }
  }

  if (msg.includes('b.tech') || msg.includes('btech')) {
    return courses.find((c) => c.name.includes('Computer')) || courses[0];
  }
  return null;
}

function getCourseAnswer(course, lang) {
  if (lang === 'hi') {
    return `${course.name}:\n• अवधि: ${course.duration}\n• सीटें: ${course.seats}\n• योग्यता: ${course.eligibility}\n• शुल्क: ${course.fee}\n• मोड: ${course.mode}\n\nआवेदन के लिए Courses & Admissions पेज पर जाएं।`;
  }
  return `${course.name}:\n• Duration: ${course.duration}\n• Seats: ${course.seats}\n• Eligibility: ${course.eligibility}\n• Fee: ${course.fee}\n• Mode: ${course.mode}\n\nVisit Courses & Admissions page to apply.`;
}

function getCollegeAbout(lang) {
  if (lang === 'hi') {
    return `${collegeInfo.name} (${collegeInfo.shortName}) ${collegeInfo.established} से स्थापित है।\n\n• ${collegeInfo.tagline}\n• संबद्धता: ${collegeInfo.affiliation}\n• मान्यता: ${collegeInfo.accreditation}\n• छात्र: ${collegeInfo.stats[0].value} | संकाय: ${collegeInfo.stats[1].value}\n• पता: ${collegeInfo.address}\n\nशैक्षणिक पैटर्न: सेमेस्टर आधारित (जुलाई-नवंबर, दिसंबर-अप्रैल)। स्कूल विंग CBSE, कॉलेज Pune University से संबद्ध।`;
  }
  return `${collegeInfo.name} (${collegeInfo.shortName}) — established ${collegeInfo.established}.\n\n• ${collegeInfo.tagline}\n• Affiliation: ${collegeInfo.affiliation}\n• Accreditation: ${collegeInfo.accreditation}\n• Students: ${collegeInfo.stats[0].value} | Faculty: ${collegeInfo.stats[1].value}\n• Address: ${collegeInfo.address}\n\nAcademic pattern: Semester-based (Jul–Nov, Dec–Apr). School wing follows CBSE; college affiliated to Pune University.`;
}

function getFeeStructure(lang) {
  const list = courses.map((c) => `• ${c.name}: ${c.fee}`).join('\n');
  if (lang === 'hi') {
    return `VBHI शुल्क संरचना (वार्षिक):\n${list}\n\nहॉस्टल: ₹85,000/वर्ष | परिवहन: ₹18,000/वर्ष\nआवेदन शुल्क: ₹500\n\n90%+ अंक पर 25% मेरिट छात्रवृत्ति उपलब्ध।`;
  }
  return `VBHI Fee Structure (annual):\n${list}\n\nHostel: ₹85,000/year | Transport: ₹18,000/year\nApplication fee: ₹500\n\n25% merit scholarship for 90%+ in 12th.`;
}

function getAllCourses(lang) {
  const list = courses.map((c) => `• ${c.name} — ${c.fee} (${c.duration})`).join('\n');
  if (lang === 'hi') return `हमारे कोर्स:\n${list}\n\nकुल 85+ कार्यक्रम उपलब्ध। विवरण के लिए Courses पेज देखें।`;
  return `Our courses:\n${list}\n\n85+ programs available. Visit Courses page for full details.`;
}

function recommendCourses(message, lang) {
  const marks = message.match(/(\d{2,3})\s*%?/);
  const pct = marks ? parseInt(marks[1]) : null;
  let recommended = [...courses];

  if (message.includes('pcm') || message.includes('science') || message.includes('engineering') || message.includes('इंजीनियरिंग')) {
    recommended = courses.filter((c) => c.category === 'Engineering');
  } else if (message.includes('commerce') || message.includes('b.com') || message.includes('कॉमर्स')) {
    recommended = courses.filter((c) => c.category === 'Commerce');
  } else if (message.includes('medical') || message.includes('neet') || message.includes('mbbs') || message.includes('मेडिकल')) {
    recommended = courses.filter((c) => c.category === 'Medical');
  } else if (message.includes('mba') || message.includes('management') || message.includes('मैनेजमेंट')) {
    recommended = courses.filter((c) => c.category === 'Management');
  } else if (pct !== null) {
    if (pct >= 90) recommended = courses.filter((c) => c.featured);
    else if (pct >= 60) recommended = courses.filter((c) => c.category !== 'Medical');
    else if (pct >= 45) recommended = courses.filter((c) => ['Commerce', 'Polytechnic', 'School'].includes(c.category));
    else recommended = courses.filter((c) => c.category === 'Polytechnic' || c.category === 'School');
  } else {
    recommended = courses.filter((c) => c.featured);
  }

  const list = recommended.slice(0, 5).map((c) => `• ${c.name} (${c.fee}, ${c.eligibility})`).join('\n');
  if (lang === 'hi') {
    return `आपके लिए अनुशंसित कोर्स:\n${list}\n\nआवेदन के लिए Courses & Admissions पेज पर जाएं या "apply" लिखें।`;
  }
  return `Recommended courses for you:\n${list}\n\nVisit Courses & Admissions page to apply, or type "apply" for admission steps.`;
}

function getAdmissionGuide(step, lang) {
  const steps = lang === 'hi'
    ? [
        'चरण 1: Courses & Admissions पेज पर जाएं और Apply Online पर क्लिक करें।',
        'चरण 2: व्यक्तिगत विवरण भरें — नाम, माता-पिता, फोन, ईमेल, जन्मतिथि।',
        'चरण 3: शैक्षणिक विवरण — पिछला स्कूल, अंक, कोर्स चुनें।',
        'चरण 4: फोटो और दस्तावेज़ अपलोड करें (मार्कशीट, TC, आधार)।',
        'चरण 5: समीक्षा करें, घोषणा स्वीकार करें और सबमिट करें। आवेदन संख्या सहेजें!',
      ]
    : [
        'Step 1: Go to Courses & Admissions page and click Apply Online.',
        'Step 2: Fill personal details — name, parent, phone, email, DOB.',
        'Step 3: Education details — previous school, marks, select course.',
        'Step 4: Upload photo and documents (marksheet, TC, Aadhaar).',
        'Step 5: Review, accept declaration, and submit. Save your Application Number!',
      ];

  if (step >= steps.length) {
    return lang === 'hi'
      ? 'सभी चरण पूरे! कोई सहायता चाहिए तो +91 9370247537 पर कॉल करें।'
      : 'All steps covered! Need help? Call +91 9370247537 or visit Contact page.';
  }
  return steps[step];
}

function getFormHelp(field, lang) {
  const help = {
    en: {
      photo: 'Upload a passport-size photo (JPG/PNG, max 2MB). White background preferred.',
      documents: 'Upload marksheet, Transfer Certificate, and Aadhaar (JPG/PDF, max 5MB each).',
      marks: 'Enter your last exam percentage (0-100). For CGPA, convert to percentage.',
      course: 'Select the course you wish to apply for. Check eligibility on Courses page first.',
      declaration: 'Check the declaration box confirming all information is true before submitting.',
    },
    hi: {
      photo: 'पासपोर्ट साइज फोटो अपलोड करें (JPG/PNG, अधिकतम 2MB)। सफेद पृष्ठभूमि बेहतर।',
      documents: 'मार्कशीट, TC और आधार अपलोड करें (JPG/PDF, अधिकतम 5MB प्रत्येक)।',
      marks: 'अपने अंतिम परीक्षा प्रतिशत दर्ज करें (0-100)।',
      course: 'जिस कोर्स के लिए आवेदन करना है वह चुनें। पहले योग्यता जांचें।',
      declaration: 'सबमिट करने से पहले घोषणा बॉक्स चेक करें।',
    },
  };
  return help[lang][field] || (lang === 'hi' ? 'फॉर्म में सभी * चिह्नित फ़ील्ड भरना अनिवार्य है।' : 'All fields marked * are mandatory in the form.');
}

function matchBest(scorers) {
  let best = null;
  let bestScore = 0;
  for (const item of scorers) {
    if (item.score > bestScore) {
      bestScore = item.score;
      best = item;
    }
  }
  return bestScore >= 2 ? { ...best, score: bestScore } : null;
}

function getSuggestedTopics(message, lang) {
  const scores = knowledge.topics.map((t) => ({
    id: t.id,
    label: t.id,
    score: scoreTopic(message, t),
  })).filter((s) => s.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);

  if (scores.length === 0) return '';
  const labels = scores.map((s) => s.label).join(', ');
  return lang === 'hi'
    ? `\n\nशायद आप यह पूछना चाहते हैं: ${labels}`
    : `\n\nYou might be asking about: ${labels}`;
}

export function processMessage(userMessage, context = {}) {
  const lang = context.language || detectLanguage(userMessage);
  const message = normalize(userMessage);
  const tokens = expandTokens(tokenize(message));

  if (!message) {
    return { text: lang === 'hi' ? 'कृपया अपना प्रश्न लिखें।' : 'Please type your question.', actions: [] };
  }

  // Greetings — "Hi", "Hello", "Namaste", etc.
  if (isGreeting(message)) {
    return { text: knowledge.greetings[lang], actions: ['quick'] };
  }

  // Thanks & goodbye
  if (isThanks(message)) {
    return { text: knowledge.thanks[lang], actions: ['quick'] };
  }
  if (isGoodbye(message)) {
    return { text: knowledge.goodbye[lang], actions: ['whatsapp', 'contact'] };
  }

  // Who are you / what can you do
  if (isBotIntro(message)) {
    return { text: knowledge.greetings[lang], actions: ['quick', 'courses_link'] };
  }

  // Off-topic — stay college-focused
  if (isOffTopic(message)) {
    return { text: knowledge.offTopic[lang], actions: ['quick'] };
  }

  // Admission status shortcut
  if (
    message.includes('admission open') || message.includes('is admission open') ||
    message.includes('प्रवेश खुला') || message.includes('admissions open')
  ) {
    return {
      text: lang === 'hi'
        ? `हाँ! सत्र ${collegeInfo.admission.session} के लिए प्रवेश खुले हैं। अंतिम तिथि: ${collegeInfo.admission.lastDate}। आवेदन शुल्क: ₹500। ऑनलाइन आवेदन के लिए "Apply Now" पर क्लिक करें।`
        : `Yes! Admissions for session ${collegeInfo.admission.session} are OPEN. Last date: ${collegeInfo.admission.lastDate}. Application fee: ₹500. Click Apply Now on the website to apply online.`,
      actions: ['apply_link'],
      updateContext: { lastTopic: 'admissions' },
    };
  }

  // Next step in admission guide
  if (message === 'next step' || message === 'next' || message === 'अगला') {
    const step = context.admissionStep || 0;
    return {
      text: getAdmissionGuide(step, lang),
      actions: ['admission_next'],
      updateContext: { admissionStep: step + 1 },
    };
  }

  // Admission guide flow
  if (
    message.includes('apply') || message.includes('admission step') || message.includes('how to apply') ||
    message.includes('कैसे आवेदन') || message.includes('प्रवेश कैसे') || message.includes('online apply')
  ) {
    const step = context.admissionStep || 0;
    return {
      text: getAdmissionGuide(step, lang),
      actions: ['admission_next', 'apply_link'],
      updateContext: { admissionStep: step + 1 },
    };
  }

  // Form help
  if (message.includes('form') || message.includes('upload') || message.includes('फॉर्म') || message.includes('अपलोड')) {
    let field = 'documents';
    if (message.includes('photo') || message.includes('फोटो')) field = 'photo';
    else if (message.includes('mark') || message.includes('अंक')) field = 'marks';
    else if (message.includes('course') || message.includes('कोर्स')) field = 'course';
    else if (message.includes('declaration') || message.includes('घोषणा')) field = 'declaration';
    return { text: getFormHelp(field, lang), actions: ['apply_link'] };
  }

  // About college / pattern / institute info
  if (
    tokens.includes('pattern') || tokens.includes('about') || message.includes('tell me about') ||
    message.includes('which college') || message.includes('what is vbhi') || message.includes('about college') ||
    message.includes('कॉलेज के बारे') || message.includes('पैटर्न') || message.includes('संस्थान')
  ) {
    return { text: getCollegeAbout(lang), actions: ['courses_link'], updateContext: { lastTopic: 'about' } };
  }

  // Fee structure (explicit)
  if (
    tokens.includes('fee') || tokens.includes('fees') || tokens.includes('शुल्क') || tokens.includes('फीस') ||
    message.includes('fee structure') || message.includes('how much') || message.includes('cost') ||
    message.includes('कितना खर्च') || message.includes('फीस संरचना')
  ) {
    const specificCourse = findCourseInMessage(message);
    if (specificCourse && (message.includes('fee') || message.includes('शुल्क') || message.includes('cost'))) {
      return {
        text: lang === 'hi'
          ? `${specificCourse.name} का शुल्क: ${specificCourse.fee}\nयोग्यता: ${specificCourse.eligibility}\nअवधि: ${specificCourse.duration}`
          : `${specificCourse.name} fee: ${specificCourse.fee}\nEligibility: ${specificCourse.eligibility}\nDuration: ${specificCourse.duration}`,
        actions: ['apply_link'],
        updateContext: { lastTopic: 'fees' },
      };
    }
    return { text: getFeeStructure(lang), actions: ['courses_link'], updateContext: { lastTopic: 'fees' } };
  }

  // Specific course lookup
  const matchedCourse = findCourseInMessage(message);
  if (matchedCourse && (tokens.includes('course') || tokens.includes('कोर्स') || tokens.includes('program') || tokens.length <= 5)) {
    return { text: getCourseAnswer(matchedCourse, lang), actions: ['apply_link', 'courses_link'], updateContext: { lastTopic: 'courses' } };
  }

  // Course recommendation
  if (
    message.includes('recommend') || message.includes('suggest') || message.includes('which course') ||
    message.includes('best course') || message.includes('कौन सा कोर्स') || message.includes('सुझाव') || /\d{2,3}\s*%/.test(message)
  ) {
    return { text: recommendCourses(message, lang), actions: ['courses_link', 'apply_link'] };
  }

  // All courses list
  if (
    (tokens.includes('course') || tokens.includes('courses') || tokens.includes('कोर्स')) &&
    (message.includes('list') || message.includes('all') || message.includes('available') || message.includes('what course') || message.includes('कौन से'))
  ) {
    return { text: getAllCourses(lang), actions: ['courses_link'], updateContext: { lastTopic: 'courses' } };
  }

  // Admin-customized KB
  const customKB = getChatbotKB();
  if (customKB?.length > 0) {
    const customMatch = matchBest(customKB.map((entry) => ({
      score: scoreKeywords(message, entry.keywords || []),
      text: lang === 'hi' ? (entry.answer_hi || entry.answer) : entry.answer,
    })));
    if (customMatch) return { text: customMatch.text, actions: [] };
  }

  // Match chatbotFAQ.json
  const faqMatch = matchBest(chatbotFAQ.map((entry) => ({
    score: scoreFAQ(message, entry),
    text: entry.answer,
  })));
  if (faqMatch) {
    const actions = [];
    if (faqMatch.text.toLowerCase().includes('admission') || faqMatch.text.toLowerCase().includes('apply')) actions.push('apply_link');
    return { text: faqMatch.text, actions };
  }

  // Match faq.json (Q&A pairs)
  const qaMatch = matchBest(faq.map((entry) => ({
    score: scoreFAQ(message, { keywords: tokenize(entry.question), question: entry.question }),
    text: entry.answer,
  })));
  if (qaMatch) return { text: qaMatch.text, actions: ['apply_link'] };

  // Match knowledge topics
  let topicMatch = matchBest(knowledge.topics.map((topic) => ({
    score: scoreTopic(message, topic),
    topic,
    text: lang === 'hi' ? topic.hi : topic.en,
    id: topic.id,
  })));

  // Context follow-up (e.g., "what about fees?" after courses)
  if (!topicMatch && context.lastTopic) {
    const prev = knowledge.topics.find((t) => t.id === context.lastTopic);
    if (prev) {
      topicMatch = { text: lang === 'hi' ? prev.hi : prev.en, id: prev.id, score: 1 };
    }
  }

  // Related follow-up words
  if (!topicMatch && (message.includes('more') || message.includes('details') || message.includes('और बताओ'))) {
    if (context.lastTopic === 'fees') return { text: getFeeStructure(lang), actions: ['courses_link'] };
    if (context.lastTopic === 'courses') return { text: getAllCourses(lang), actions: ['courses_link'] };
  }

  if (topicMatch) {
    const actions = [];
    if (['admissions', 'deadline', 'documents', 'eligibility'].includes(topicMatch.id)) actions.push('apply_link');
    if (topicMatch.id === 'courses') actions.push('courses_link');
    if (topicMatch.id === 'contact') actions.push('whatsapp', 'contact');
    return {
      text: topicMatch.text,
      actions,
      updateContext: { lastTopic: topicMatch.id },
    };
  }

  // Partial match — give helpful related answer instead of failing
  const partialTopics = knowledge.topics
    .map((t) => ({ topic: t, score: scoreTopic(message, t) }))
    .filter((t) => t.score > 0)
    .sort((a, b) => b.score - a.score);

  if (partialTopics.length > 0 && partialTopics[0].score >= 1) {
    const t = partialTopics[0].topic;
    return {
      text: (lang === 'hi' ? t.hi : t.en) + getSuggestedTopics(message, lang),
      actions: t.id === 'admissions' ? ['apply_link'] : [],
      updateContext: { lastTopic: t.id },
    };
  }

  // Complex complaints — escalate
  if (message.includes('complaint') || message.includes('शिकायत') || message.includes('fraud') || message.includes('refund')) {
    logStudentQuery(userMessage, lang);
    return { text: knowledge.escalation[lang], actions: ['whatsapp', 'contact'], escalated: true };
  }

  // Smart fallback — suggest college topics
  logStudentQuery(userMessage, lang);
  const suggestions = getSuggestedTopics(message, lang);
  const fallback = lang === 'hi'
    ? `मुझे आपका सवाल पूरी तरह समझ नहीं आया, लेकिन मैं VBHI से जुड़े इन विषयों में मदद कर सकता हूं:\n• प्रवेश और ऑनलाइन आवेदन\n• कोर्स और शुल्क संरचना\n• छात्रावास और परिवहन\n• प्लेसमेंट और छात्रवृत्ति\n• कैंपस, संकाय और संपर्क${suggestions}\n\nफोन: ${collegeInfo.phone} | ईमेल: ${collegeInfo.email}`
    : `I'm not fully sure about that, but I can help with anything related to VBHI:\n• Admissions & how to apply online\n• Courses & fee structure\n• Hostel & transport\n• Placements & scholarships\n• Campus, faculty & contact info${suggestions}\n\nPhone: ${collegeInfo.phone} | Email: ${collegeInfo.email}`;

  return { text: fallback, actions: ['whatsapp', 'contact', 'courses_link', 'quick'], escalated: true };
}

export const quickReplies = {
  en: [
    'How to apply?',
    'Fee structure',
    'What courses are available?',
    'College pattern & info',
    'Hostel facility',
    'Contact info',
  ],
  hi: [
    'कैसे आवेदन करें?',
    'शुल्क संरचना',
    'कौन से कोर्स हैं?',
    'कॉलेज की जानकारी',
    'छात्रावास',
    'संपर्क',
  ],
};

export const quickRepliesHi = quickReplies.hi;
