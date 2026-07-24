// Reliable image URLs (Pexels + Pravatar) — all tested CDN links
const p = (id, w = 800, h = 600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;

const avatar = (n, size = 400) => `https://i.pravatar.cc/${size}?img=${n}`;

export const images = {
  hero: p(207691, 1200, 800),
  campus: p(256490, 1200, 675),
  campusAerial: p(256490, 1200, 675),
  graduation: p(267758, 700, 500),
  library: p(159775, 700, 450),
  lab: p(2280547, 700, 450),
  classroom: p(267885, 700, 450),
  computerLab: p(1181677, 700, 450),
  sports: p(47730, 700, 450),
  hostel: p(271624, 700, 450),
  bus: p(159376, 700, 450),
  medical: p(263402, 700, 450),
  auditorium: p(277455, 700, 450),
  cafeteria: p(696218, 700, 450),
  wifi: p(373543, 700, 450),
  security: p(538066, 700, 450),
  engineering: p(1181677, 600, 400),
  mechanical: p(256219, 600, 400),
  medicalDept: p(263402, 600, 400),
  management: p(3184292, 600, 400),
  commerce: p(53621, 600, 400),
  science: p(8199566, 600, 400),
  principal: avatar(12),
  director: avatar(5),
  placeholder: p(207691, 800, 600),
};

// School & college clips — stored locally for reliable playback; cycle on the home page
export const campusVideo = {
  clips: [
    { src: '/videos/classroom-lecture.mp4', label: 'Classroom Lecture' },
    { src: '/videos/teacher-students.mp4', label: 'Teacher & Students' },
    { src: '/videos/students-learning.mp4', label: 'Students Learning' },
    { src: '/videos/college-campus.mp4', label: 'College Campus' },
  ],
  poster: p(267885, 1200, 675),
};
