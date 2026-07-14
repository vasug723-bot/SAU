/* ==============================================================
   South Asian University — New Delhi
   script.js
   ============================================================== */

/* ---------------------------------- DATA: FACULTIES / SCHOOLS */
const SCHOOLS = [
  {
    id: 'fmcs',
    name: 'Faculty of Mathematics & Computer Science',
    cat: 'sci',
    icon: '🧮',
    desc: 'Hosts the Department of Computer Science and the Department of Applied Mathematics, with strengths in AI, theoretical CS and applied analysis.',
    students: 240,
    faculty: 28,
    color: 'var(--indigo)',
    colorL: 'var(--indigo-l)'
  },
  {
    id: 'fls',
    name: 'Faculty of Life Sciences & Biotechnology',
    cat: 'sci',
    icon: '🧬',
    desc: 'A research-driven faculty exploring molecular biology, bioinformatics, plant sciences and microbiology with state-of-the-art lab infrastructure.',
    students: 150,
    faculty: 22,
    color: 'var(--green)',
    colorL: 'var(--green-l)'
  },
  {
    id: 'feco',
    name: 'Faculty of Economics',
    cat: 'soc',
    icon: '📈',
    desc: 'One of South Asia’s most reputed economics departments — known for rigorous training in macro, micro, development & econometrics.',
    students: 180,
    faculty: 24,
    color: 'var(--primary)',
    colorL: 'var(--primary-l)'
  },
  {
    id: 'fir',
    name: 'Faculty of International Relations',
    cat: 'soc',
    icon: '🌐',
    desc: 'Cross-cutting study of South Asian politics, foreign policy, security, regional cooperation and global affairs from a regional perspective.',
    students: 160,
    faculty: 20,
    color: 'var(--teal)',
    colorL: 'var(--teal-l)'
  },
  {
    id: 'fsoc',
    name: 'Faculty of Sociology',
    cat: 'soc',
    icon: '🤝',
    desc: 'Sociology of South Asia with thematic focus on migration, gender, ethnicity, urbanisation and the political economy of the region.',
    students: 130,
    faculty: 18,
    color: 'var(--rose)',
    colorL: 'var(--rose-l)'
  },
  {
    id: 'fls2',
    name: 'Faculty of Legal Studies',
    cat: 'law',
    icon: '⚖️',
    desc: 'Comparative law, international law and South Asian legal systems — preparing scholars for academic and policy careers.',
    students: 110,
    faculty: 16,
    color: 'var(--gold)',
    colorL: 'var(--gold-l)'
  },
  {
    id: 'fma',
    name: 'Faculty of Applied Sciences',
    cat: 'sci',
    icon: '🔬',
    desc: 'Interdisciplinary faculty bringing physics, materials science and applied research together for emerging South Asian challenges.',
    students: 90,
    faculty: 14,
    color: 'var(--indigo)',
    colorL: 'var(--indigo-l)'
  }
];

/* ---------------------------------- DATA: PROGRAMS */
const PROGRAMS = [
  { name: 'M.Sc. Computer Science', faculty: 'Mathematics & CS', level: 'masters', dur: '2 yrs', seats: 36, status: 'open' },
  { name: 'M.Sc. Applied Mathematics', faculty: 'Mathematics & CS', level: 'masters', dur: '2 yrs', seats: 32, status: 'open' },
  { name: 'M.A. Economics', faculty: 'Economics', level: 'masters', dur: '2 yrs', seats: 40, status: 'open' },
  { name: 'M.A. International Relations', faculty: 'International Relations', level: 'masters', dur: '2 yrs', seats: 36, status: 'open' },
  { name: 'M.A. Sociology', faculty: 'Sociology', level: 'masters', dur: '2 yrs', seats: 30, status: 'open' },
  { name: 'M.Sc. Biotechnology', faculty: 'Life Sciences', level: 'masters', dur: '2 yrs', seats: 28, status: 'open' },
  { name: 'LL.M. Comparative Law', faculty: 'Legal Studies', level: 'masters', dur: '1 yr', seats: 24, status: 'closing' },
  { name: 'M.Phil Economics', faculty: 'Economics', level: 'mphil', dur: '2 yrs', seats: 12, status: 'open' },
  { name: 'M.Phil Sociology', faculty: 'Sociology', level: 'mphil', dur: '2 yrs', seats: 10, status: 'open' },
  { name: 'M.Phil International Relations', faculty: 'International Relations', level: 'mphil', dur: '2 yrs', seats: 10, status: 'closing' },
  { name: 'Ph.D. Computer Science', faculty: 'Mathematics & CS', level: 'phd', dur: '3–5 yrs', seats: 8, status: 'open' },
  { name: 'Ph.D. Mathematics', faculty: 'Mathematics & CS', level: 'phd', dur: '3–5 yrs', seats: 6, status: 'open' },
  { name: 'Ph.D. Economics', faculty: 'Economics', level: 'phd', dur: '3–5 yrs', seats: 10, status: 'open' },
  { name: 'Ph.D. International Relations', faculty: 'International Relations', level: 'phd', dur: '3–5 yrs', seats: 8, status: 'open' },
  { name: 'Ph.D. Sociology', faculty: 'Sociology', level: 'phd', dur: '3–5 yrs', seats: 6, status: 'closing' },
  { name: 'Ph.D. Biotechnology', faculty: 'Life Sciences', level: 'phd', dur: '3–5 yrs', seats: 6, status: 'open' },
  { name: 'Ph.D. Legal Studies', faculty: 'Legal Studies', level: 'phd', dur: '3–5 yrs', seats: 4, status: 'open' },
  { name: 'PG Diploma South Asian Studies', faculty: 'Inter-Disciplinary', level: 'diploma', dur: '1 yr', seats: 25, status: 'open' },
  { name: 'PG Diploma Climate Policy', faculty: 'Inter-Disciplinary', level: 'diploma', dur: '1 yr', seats: 20, status: 'closing' },
  { name: 'Certificate in Regional Diplomacy', faculty: 'International Relations', level: 'diploma', dur: '6 mos', seats: 30, status: 'open' },
  { name: 'M.Sc. Applied Physics', faculty: 'Applied Sciences', level: 'masters', dur: '2 yrs', seats: 24, status: 'open' },
  { name: 'Ph.D. Applied Physics', faculty: 'Applied Sciences', level: 'phd', dur: '3–5 yrs', seats: 6, status: 'closed' }
];

/* ---------------------------------- DATA: FACULTY MEMBERS */
const FACULTY = [
  { name: 'Prof. K.K. Aggarwal',     role: 'Vice-Chancellor',         dept: 'Office of the VC',        bio: 'Computer Science · Higher-education leadership · Founder VC of GGSIPU & SAU.',     tags: ['Leadership', 'CS'] },
  { name: 'Prof. Sasanka Perera',     role: 'Dean, Social Sciences',  dept: 'Sociology',               bio: 'Sociology of South Asia, visual anthropology, Sri Lankan studies.',                  tags: ['Sociology', 'South Asia'] },
  { name: 'Dr. Ashok Acharya',        role: 'Associate Professor',    dept: 'International Relations', bio: 'South Asian foreign policy, regional integration, comparative politics.',           tags: ['Politics', 'IR'] },
  { name: 'Dr. Rabia Khan',           role: 'Assistant Professor',    dept: 'Computer Science',        bio: 'Machine learning, NLP for low-resource South Asian languages.',                       tags: ['ML', 'NLP'] },
  { name: 'Dr. Sanjay Chaturvedi',    role: 'Professor',              dept: 'International Relations', bio: 'Geopolitics, environmental security and polar/Indian-Ocean studies.',                tags: ['Geopolitics'] },
  { name: 'Dr. Meera Nanda',          role: 'Professor',              dept: 'Sociology',               bio: 'Sociology of science, religion, secularism in South Asia.',                          tags: ['Religion', 'Society'] },
  { name: 'Dr. Tanveer Ahmad',        role: 'Assistant Professor',    dept: 'Economics',               bio: 'Development economics, labour markets and South Asian growth.',                       tags: ['Development', 'Labour'] },
  { name: 'Dr. Anjali Pathak',        role: 'Associate Professor',    dept: 'Biotechnology',           bio: 'Molecular biology, cancer genomics, regional health research.',                       tags: ['Biotech', 'Health'] },
  { name: 'Dr. Imran Hasan',          role: 'Assistant Professor',    dept: 'Mathematics',             bio: 'Applied mathematics, dynamical systems, climate modelling.',                          tags: ['Math', 'Climate'] },
  { name: 'Dr. Priya Sharma',         role: 'Assistant Professor',    dept: 'Legal Studies',           bio: 'International law, human rights jurisprudence in South Asia.',                        tags: ['Law', 'Human Rights'] },
  { name: 'Dr. Ravi Bhandari',        role: 'Professor',              dept: 'Economics',               bio: 'Political economy of South Asia, agrarian change & globalisation.',                    tags: ['Economics'] },
  { name: 'Dr. Nayanika Mukherjee',   role: 'Assistant Professor',    dept: 'Sociology',               bio: 'Gender studies, partition memories, post-conflict societies.',                        tags: ['Gender', 'Conflict'] }
];

/* ---------------------------------- DATA: RESEARCH CENTRES */
const CENTRES = [
  { icon: '🌏', title: 'Centre for South Asian Studies',          desc: 'Cross-disciplinary research on history, culture, politics & society of the region.', projects: 38, labs: 4 },
  { icon: '🌡️', title: 'Climate & Sustainability Lab',            desc: 'Climate modelling, adaptation policy and energy-transition research for South Asia.', projects: 22, labs: 3 },
  { icon: '🧬', title: 'Centre for Regional Biotechnology',        desc: 'Genomics, infectious disease and food-security research focused on the region.',     projects: 18, labs: 5 },
  { icon: '🤖', title: 'AI & Data Science Lab',                    desc: 'Machine learning for healthcare, agriculture and language tech in South Asia.',      projects: 31, labs: 6 },
  { icon: '⚖️', title: 'Centre for Comparative Law',                desc: 'Comparative constitutional law and human-rights jurisprudence across SAARC.',         projects: 14, labs: 2 },
  { icon: '🕊️', title: 'Centre for Peace & Regional Cooperation',  desc: 'Conflict resolution, track-II diplomacy and SAARC integration studies.',              projects: 19, labs: 2 },
  { icon: '👩‍🌾', title: 'Centre for Rural Development',             desc: 'Agrarian economics, rural livelihoods and policy research for South Asia.',           projects: 16, labs: 3 },
  { icon: '🏛️', title: 'Centre for Public Policy',                  desc: 'Cross-country comparative policy on health, education and governance.',                projects: 21, labs: 3 }
];

/* ---------------------------------- DATA: PUBLICATIONS */
const PUBS = [
  { year: 2025, title: 'Regional Integration in the South Asia: A Half-Century Review',     auth: 'Acharya, A. & Chaturvedi, S.',     type: 'Book Chapter' },
  { year: 2025, title: 'NLP for Low-Resource Languages of the Indian Subcontinent',          auth: 'Khan, R. & Hasan, I.',             type: 'Journal' },
  { year: 2024, title: 'Climate Adaptation in the Himalayas: A Policy Framework',           auth: 'Hasan, I. & SAU Climate Lab',      type: 'Working Paper' },
  { year: 2024, title: 'Gender, Memory and the Partition of British India',                  auth: 'Mukherjee, N.',                     type: 'Book' },
  { year: 2024, title: 'Comparative Constitutionalism Across SAARC Nations',                 auth: 'Sharma, P. & Acharya, A.',         type: 'Journal' },
  { year: 2023, title: 'Cancer Genomics in South Asian Populations',                          auth: 'Pathak, A. et al.',                 type: 'Journal' },
  { year: 2023, title: 'Agrarian Change and Globalisation in Bangladesh & India',             auth: 'Bhandari, R.',                      type: 'Book Chapter' }
];

/* ---------------------------------- DATA: COUNTRIES */
const COUNTRIES = [
  { name: 'Afghanistan', flag: '🇦🇫', seats: 22, pct: 14 },
  { name: 'Bangladesh',  flag: '🇧🇩', seats: 22, pct: 15 },
  { name: 'Bhutan',      flag: '🇧🇹', seats: 16, pct: 8  },
  { name: 'India',       flag: '🇮🇳', seats: 50, pct: 50 },
  { name: 'Maldives',    flag: '🇲🇻', seats: 14, pct: 6  },
  { name: 'Nepal',       flag: '🇳🇵', seats: 22, pct: 14 },
  { name: 'Pakistan',    flag: '🇵🇰', seats: 22, pct: 14 },
  { name: 'Sri Lanka',   flag: '🇱🇰', seats: 22, pct: 13 }
];

/* ---------------------------------- DATA: NEWS, EVENTS, NOTICES */
const NEWS = [
  { cat: 'Academics',  date: 'Apr 28, 2025', title: 'SAU launches new PG Diploma in Climate Policy', snip: 'A one-year interdisciplinary diploma to train future climate-policy professionals across the SAARC region.', img: 'linear-gradient(135deg, var(--teal), var(--green))' },
  { cat: 'Research',   date: 'Apr 22, 2025', title: 'SAU researchers map languages of the Subcontinent',  snip: 'A multi-year project, supported by SAARC, aims to build NLP datasets for over 40 South Asian languages.', img: 'linear-gradient(135deg, var(--indigo), var(--primary))' },
  { cat: 'Campus',     date: 'Apr 15, 2025', title: 'Maidan Garhi campus inaugurates new library wing',  snip: 'The new wing adds 25,000 sqft of reading space, a digital archive section and 24×7 research carrels.', img: 'linear-gradient(135deg, var(--gold), var(--primary))' },
  { cat: 'Partnership',date: 'Apr 10, 2025', title: 'MoU signed with University of Colombo for joint research', snip: 'A multi-year MoU on regional security, marine ecology and South Asian literature studies.',           img: 'linear-gradient(135deg, var(--rose), var(--gold))' },
  { cat: 'Achievement',date: 'Apr 02, 2025', title: 'SAU PhD scholar wins SAARC Young Scientist Award',     snip: 'Doctoral scholar from Biotechnology recognised for work on regional infectious disease genomics.',     img: 'linear-gradient(135deg, var(--green), var(--teal))' },
  { cat: 'Events',     date: 'Mar 28, 2025', title: 'SAARC Cultural Week celebrates South Asian art & cuisine', snip: 'A week-long festival featuring student-led performances, food stalls and exhibitions from all 8 nations.', img: 'linear-gradient(135deg, var(--primary), var(--rose))' }
];

const EVENTS = [
  { day: '18', mon: 'May', title: 'SAU-ET 2025 — Entrance Test',           desc: 'Common entrance exam for all postgraduate programs at SAU.',         where: 'Across SAARC countries', when: '10:00 AM – 1:00 PM' },
  { day: '24', mon: 'May', title: 'Convocation Ceremony — Class of 2025',  desc: 'Annual convocation honouring graduating M.A. / M.Sc. / Ph.D. students.', where: 'Main Auditorium · Maidan Garhi', when: '11:00 AM' },
  { day: '12', mon: 'Jun', title: 'Intl. Conference on South Asian Studies', desc: 'Three-day conference with scholars, policymakers and practitioners.',  where: 'SAU Auditorium', when: '9:00 AM – 6:00 PM' },
  { day: '28', mon: 'Jun', title: 'AI for Public Good — Hackathon',        desc: '48-hour hackathon for students across SAARC universities.',          where: 'CS Block · SAU',  when: 'Friday 6 PM onwards' },
  { day: '15', mon: 'Jul', title: 'Welcome Orientation 2025–26',           desc: 'Orientation program for incoming Masters & PhD cohorts.',            where: 'Main Auditorium', when: '9:30 AM' }
];

const NOTICES = [
  { date: 'May 12, 2025', tag: 'urgent',   text: 'Last date to submit Masters application — May 25, 2025 (11:59 PM IST)' },
  { date: 'May 10, 2025', tag: 'academic', text: 'Mid-term examinations rescheduled to begin from May 22, 2025' },
  { date: 'May 08, 2025', tag: 'hostel',   text: 'New hostel allotments published for incoming international students' },
  { date: 'May 05, 2025', tag: 'event',    text: 'Registrations open for the SAARC Cultural Week — visit student portal' },
  { date: 'May 02, 2025', tag: 'academic', text: 'Library timings extended during exam season: 8 AM – 1 AM daily' },
  { date: 'Apr 28, 2025', tag: 'urgent',   text: 'PhD viva schedule for May 2025 batch released on department pages' },
  { date: 'Apr 25, 2025', tag: 'event',    text: 'Guest lecture by Dr. Amartya Sen — May 19, 2025, 3 PM, Auditorium' }
];

/* ============================================================
   STATE
   ============================================================ */
let isDark = false;
let admDeadline = new Date('Aug 15, 2026 23:59:59').getTime();
let activeSection = 'home';
let activeProgLevel = 'all';
let activeSchoolFilter = 'all';
let activeNTab = 'news';

/* ============================================================
   INIT
   ============================================================ */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 900);
});

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNav();
  initTicker();
  initSchools();
  initPrograms();
  initFaculty();
  initCentres();
  initPubs();
  initQuota();
  initNews();
  initEvents();
  initNotices();
  initDiversity();
  initAdmCountdown();
  initContactForm();
  initCmdPalette();
  initCounters();
  initSchoolFilter();
});

/* ============================================================
   THEME
   ============================================================ */
function initTheme() {
  const saved = localStorage.getItem('sau-theme');
  if (saved === 'dark') applyTheme(true);

  const btn = document.getElementById('darkToggle');
  btn.addEventListener('click', () => applyTheme(!isDark));
}
function applyTheme(dark) {
  isDark = dark;
  if (dark) {
    document.body.setAttribute('data-theme', 'dark');
    document.getElementById('sunIcon').style.display = 'none';
    document.getElementById('moonIcon').style.display = 'block';
  } else {
    document.body.removeAttribute('data-theme');
    document.getElementById('sunIcon').style.display = 'block';
    document.getElementById('moonIcon').style.display = 'none';
  }
  localStorage.setItem('sau-theme', dark ? 'dark' : 'light');
}

/* ============================================================
   NAVIGATION
   ============================================================ */
function initNav() {
  const links = document.querySelectorAll('.nav-link');
  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      scrollToSection(link.dataset.section);
    });
  });
}
function scrollToSection(id) {
  document.querySelectorAll('.nav-link').forEach(l =>
    l.classList.toggle('active', l.dataset.section === id)
  );
  document.querySelectorAll('.page-section').forEach(s =>
    s.classList.toggle('active', s.id === id)
  );
  activeSection = id;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================================
   TICKER
   ============================================================ */
function initTicker() {
  const btn = document.getElementById('tickerClose');
  if (!btn) return;
  btn.addEventListener('click', () => {
    document.getElementById('ticker-bar').classList.add('hidden');
  });
}

/* ============================================================
   SCHOOLS GRID
   ============================================================ */
function initSchools() {
  const grid = document.getElementById('schoolsGrid');
  grid.innerHTML = SCHOOLS.map((s, i) => `
    <div class=\"school-card\" data-school=\"${s.cat}\" style=\"--accent:${s.color};--accent-l:${s.colorL};animation-delay:${i * 0.05}s\" data-testid=\"school-card-${s.id}\">
      <div class=\"sc-top\">
        <div class=\"sc-icon\">${s.icon}</div>
        <span class=\"sc-cat\">${s.cat === 'sci' ? 'Sciences' : s.cat === 'soc' ? 'Social Sciences' : 'Law'}</span>
      </div>
      <h3 class=\"sc-name\">${s.name}</h3>
      <p class=\"sc-desc\">${s.desc}</p>
      <div class=\"sc-meta\">
        <span><strong>${s.students}</strong>students</span>
        <span><strong>${s.faculty}</strong>faculty</span>
      </div>
    </div>
  `).join('');
}
function initSchoolFilter() {
  document.querySelectorAll('[data-school-filter]').forEach(b => {
    b.addEventListener('click', () => {
      activeSchoolFilter = b.dataset.schoolFilter;
      document.querySelectorAll('[data-school-filter]').forEach(x =>
        x.classList.toggle('active', x === b)
      );
      document.querySelectorAll('.school-card').forEach(c => {
        c.classList.toggle('hidden', activeSchoolFilter !== 'all' && c.dataset.school !== activeSchoolFilter);
      });
    });
  });
}

/* ============================================================
   PROGRAMS
   ============================================================ */
function initPrograms() {
  renderPrograms();
  document.querySelectorAll('.prog-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.prog-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeProgLevel = tab.dataset.progLevel;
      filterPrograms();
    });
  });
  const search = document.getElementById('progSearch');
  if (search) {
    search.addEventListener('input', filterPrograms);
  }
}
function renderPrograms() {
  const tbody = document.getElementById('progTbody');
  tbody.innerHTML = PROGRAMS.map((p, i) => `
    <tr data-level=\"${p.level}\" data-name=\"${p.name.toLowerCase()}\" data-fac=\"${p.faculty.toLowerCase()}\">
      <td class=\"prog-num\">${String(i + 1).padStart(2, '0')}</td>
      <td class=\"prog-name\">${p.name}</td>
      <td class=\"prog-fac\">${p.faculty}</td>
      <td><span class=\"level-chip level-${p.level}\">${p.level.toUpperCase()}</span></td>
      <td>${p.dur}</td>
      <td><strong>${p.seats}</strong></td>
      <td><span class=\"status-pill status-${p.status}\">${p.status === 'open' ? '● Open' : p.status === 'closing' ? '◐ Closing' : '○ Closed'}</span></td>
    </tr>
  `).join('');
}
function filterPrograms() {
  const q = (document.getElementById('progSearch')?.value || '').toLowerCase();
  document.querySelectorAll('#progTbody tr').forEach(tr => {
    const lvlOk = activeProgLevel === 'all' || tr.dataset.level === activeProgLevel;
    const qOk = !q || tr.dataset.name.includes(q) || tr.dataset.fac.includes(q);
    tr.classList.toggle('hidden', !(lvlOk && qOk));
  });
}

/* ============================================================
   FACULTY GRID
   ============================================================ */
function initFaculty() {
  const grid = document.getElementById('facultyGrid');
  grid.innerHTML = FACULTY.map(f => {
    const initials = f.name.replace('Prof.', '').replace('Dr.', '').trim().split(' ').map(s => s[0]).slice(0, 2).join('');
    return `
      <div class=\"fac-card\" data-name=\"${(f.name + ' ' + f.dept).toLowerCase()}\">
        <div class=\"fac-avatar\">${initials}</div>
        <div class=\"fac-info\">
          <h4 class=\"fac-name\">${f.name}</h4>
          <span class=\"fac-role\">${f.role}</span>
          <div class=\"fac-dept\">${f.dept}</div>
          <p class=\"fac-bio\">${f.bio}</p>
        </div>
        <div class=\"fac-tags\">${f.tags.map(t => `<span class=\"fac-tag\">${t}</span>`).join('')}</div>
      </div>
    `;
  }).join('');

  const search = document.getElementById('facSearch');
  if (search) {
    search.addEventListener('input', e => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll('.fac-card').forEach(c => {
        c.classList.toggle('hidden', q && !c.dataset.name.includes(q));
      });
    });
  }
}

/* ============================================================
   RESEARCH CENTRES
   ============================================================ */
function initCentres() {
  const grid = document.getElementById('centresGrid');
  grid.innerHTML = CENTRES.map(c => `
    <div class=\"centre-card\">
      <div class=\"centre-icon\">${c.icon}</div>
      <h4>${c.title}</h4>
      <p>${c.desc}</p>
      <div class=\"centre-meta\">
        <span>${c.projects} projects</span>
        <span>${c.labs} labs</span>
      </div>
    </div>
  `).join('');
}

/* ============================================================
   PUBLICATIONS
   ============================================================ */
function initPubs() {
  const list = document.getElementById('pubsList');
  list.innerHTML = PUBS.map(p => `
    <div class=\"pub-item\">
      <div class=\"pub-year\">${p.year}</div>
      <div class=\"pub-body\">
        <strong>${p.title}</strong>
        <p>${p.auth}</p>
      </div>
      <span class=\"pub-type\">${p.type}</span>
    </div>
  `).join('');
}

/* ============================================================
   QUOTA GRID
   ============================================================ */
function initQuota() {
  const grid = document.getElementById('quotaGrid');
  grid.innerHTML = COUNTRIES.map(c => `
    <div class=\"quota-card\" data-country=\"${c.name.toLowerCase()}\">
      <span class=\"qc-flag\">${c.flag}</span>
      <div class=\"qc-country\">${c.name}</div>
      <div class=\"qc-seats\"><strong>${c.seats}%</strong>of seats</div>
    </div>
  `).join('');
}

/* ============================================================
   NEWS, EVENTS, NOTICES
   ============================================================ */
function initNews() {
  const grid = document.getElementById('newsGrid');
  grid.innerHTML = NEWS.map(n => `
    <article class=\"news-card\">
      <div class=\"news-thumb\" style=\"background-image:${n.img}\">
        <span class=\"news-cat\">${n.cat}</span>
      </div>
      <div class=\"news-body\">
        <span class=\"news-date\">${n.date}</span>
        <h4 class=\"news-title\">${n.title}</h4>
        <p class=\"news-snip\">${n.snip}</p>
        <a href=\"#\" class=\"news-read\" onclick=\"event.preventDefault(); showToast('Full article opening soon', 'info')\">Read more →</a>
      </div>
    </article>
  `).join('');

  document.querySelectorAll('.ntab').forEach(t => {
    t.addEventListener('click', () => {
      document.querySelectorAll('.ntab').forEach(x => x.classList.remove('active'));
      t.classList.add('active');
      activeNTab = t.dataset.ntab;
      document.querySelectorAll('.news-panel').forEach(p =>
        p.classList.toggle('active', p.id === 'npanel-' + activeNTab)
      );
    });
  });
}
function initEvents() {
  const list = document.getElementById('eventsList');
  list.innerHTML = EVENTS.map(e => `
    <div class=\"event-row\">
      <div class=\"evt-date\">
        <strong>${e.day}</strong>
        <span>${e.mon}</span>
      </div>
      <div class=\"evt-info\">
        <h4>${e.title}</h4>
        <p>${e.desc}</p>
        <div class=\"evt-meta\">
          <span>📍 ${e.where}</span>
          <span>🕒 ${e.when}</span>
        </div>
      </div>
      <button class=\"evt-action\" onclick=\"showToast('Registered for ${e.title.substring(0, 24)}…', 'success')\">Register →</button>
    </div>
  `).join('');
}
function initNotices() {
  const list = document.getElementById('noticesList');
  list.innerHTML = NOTICES.map(n => `
    <div class=\"notice-item\">
      <span class=\"notice-date\">${n.date}</span>
      <span class=\"notice-text\">${n.text}</span>
      <span class=\"notice-tag tag-${n.tag}\">${n.tag}</span>
    </div>
  `).join('');
}

/* ============================================================
   DIVERSITY STRIP
   ============================================================ */
function initDiversity() {
  const strip = document.getElementById('diversityStrip');
  strip.innerHTML = COUNTRIES.map(c => `
    <div class=\"ds-item\">
      <span class=\"ds-flag\">${c.flag}</span>
      <span class=\"ds-country\">${c.name}</span>
      <div class=\"ds-bar\"><div class=\"ds-bar-fill\" style=\"width:0%\" data-pct=\"${c.pct}\"></div></div>
      <span class=\"ds-pct\">${c.pct}%</span>
    </div>
  `).join('');
  setTimeout(() => {
    document.querySelectorAll('.ds-bar-fill').forEach(f => {
      f.style.width = f.dataset.pct + '%';
    });
  }, 400);
}

/* ============================================================
   COUNTDOWN
   ============================================================ */
function initAdmCountdown() {
  function tick() {
    const dist = admDeadline - Date.now();
    if (dist <= 0) {
      ['admDays', 'admHours', 'admMins', 'admSecs'].forEach(id => {
        document.getElementById(id).innerText = '00';
      });
      return;
    }
    const days = Math.floor(dist / (1000 * 60 * 60 * 24));
    const hours = Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((dist % (1000 * 60)) / 1000);
    document.getElementById('admDays').innerText = String(days).padStart(2, '0');
    document.getElementById('admHours').innerText = String(hours).padStart(2, '0');
    document.getElementById('admMins').innerText = String(mins).padStart(2, '0');
    document.getElementById('admSecs').innerText = String(secs).padStart(2, '0');
  }
  tick();
  setInterval(tick, 1000);
}

/* ============================================================
   COUNTERS
   ============================================================ */
function initCounters() {
  const nums = document.querySelectorAll('.hs-num');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCount(e.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  nums.forEach(n => obs.observe(n));
}
function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const dur = 1400;
  const start = performance.now();
  function step(now) {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.innerText = Math.floor(target * eased);
    if (p < 1) requestAnimationFrame(step);
    else el.innerText = target;
  }
  requestAnimationFrame(step);
}

/* ============================================================
   CONTACT FORM
   ============================================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('cfName').value.trim();
    const email = document.getElementById('cfEmail').value.trim();
    if (!name || !email) {
      showToast('Please fill in your name and email', 'warn');
      return;
    }
    openModal('🎓', 'Thanks, ' + name + '!', 'Your message has been received. The SAU team will get back to you within 2 working days at <strong>' + email + '</strong>.');
    form.reset();
  });
}

/* ============================================================
   COMMAND PALETTE
   ============================================================ */
function initCmdPalette() {
  const palette = document.getElementById('cmdPalette');
  const input = document.getElementById('cmdInput');
  const results = document.getElementById('cmdResults');

  const COMMANDS = [
    { icon: '🏠', label: 'Go to Overview',     section: 'home' },
    { icon: '📖', label: 'About SAU',          section: 'about' },
    { icon: '🏛', label: 'Browse Faculties',   section: 'schools' },
    { icon: '🎓', label: 'View all Programs',  section: 'programs' },
    { icon: '📝', label: 'Admissions 2025–26', section: 'admissions' },
    { icon: '👨‍🏫', label: 'Faculty Directory', section: 'faculty' },
    { icon: '🔬', label: 'Research Centres',   section: 'research' },
    { icon: '🌳', label: 'Campus Life',        section: 'campus' },
    { icon: '📰', label: 'News & Events',      section: 'news' },
    { icon: '✉', label: 'Contact SAU',        section: 'contact' },
    { icon: '🌗', label: 'Toggle Dark Mode',   action: () => applyTheme(!isDark) }
  ];

  function open() { palette.classList.add('open'); input.value = ''; render(''); setTimeout(() => input.focus(), 100); }
  function close() { palette.classList.remove('open'); }

  function render(q) {
    q = (q || '').toLowerCase().trim();
    const matches = COMMANDS.filter(c => !q || c.label.toLowerCase().includes(q));
    if (!matches.length) {
      results.innerHTML = '<div class=\"cmd-empty\">No results. Try another search.</div>';
      return;
    }
    results.innerHTML = matches.map((c, i) => `
      <div class=\"cmd-result ${i === 0 ? 'focused' : ''}\" data-i=\"${COMMANDS.indexOf(c)}\">
        <span class=\"cmd-result-icon\">${c.icon}</span>
        <span>${c.label}</span>
        <span class=\"cmd-result-kbd\">↵</span>
      </div>
    `).join('');
    results.querySelectorAll('.cmd-result').forEach(el => {
      el.addEventListener('click', () => execute(COMMANDS[parseInt(el.dataset.i, 10)]));
    });
  }

  function execute(c) {
    close();
    if (c.section) scrollToSection(c.section);
    if (c.action) c.action();
  }

  input.addEventListener('input', e => render(e.target.value));
  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
    if (e.key === 'Enter') {
      const first = results.querySelector('.cmd-result.focused');
      if (first) execute(COMMANDS[parseInt(first.dataset.i, 10)]);
    }
  });

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      palette.classList.contains('open') ? close() : open();
    }
    if (e.key === 'Escape') close();
  });

  palette.addEventListener('click', e => {
    if (e.target === palette) close();
  });

  const search = document.getElementById('globalSearch');
  if (search) search.addEventListener('focus', open);
}

/* ============================================================
   TOAST
   ============================================================ */
function showToast(msg, type = 'info') {
  const c = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  t.innerText = msg;
  c.appendChild(t);
  setTimeout(() => {
    t.classList.add('hiding');
    setTimeout(() => t.remove(), 400);
  }, 2800);
}

/* ============================================================
   MODAL
   ============================================================ */
function openModal(icon, title, body) {
  const m = document.getElementById('modalOverlay');
  document.getElementById('modalIcon').innerText = icon;
  document.getElementById('modalTitle').innerText = title;
  document.getElementById('modalBody').innerHTML = body;
  m.classList.add('open');
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}
document.addEventListener('click', e => {
  if (e.target.id === 'modalOverlay') closeModal();
  if (e.target.id === 'modalCancel') closeModal();
  if (e.target.id === 'modalConfirm') {
    closeModal();
    showToast('Done! ✓', 'success');
  }
});

/* ============================================================
   EXTRA: KEYBOARD SHORTCUTS
   ============================================================ */
document.addEventListener('keydown', e => {
  if (e.target.matches('input, textarea, select')) return;
  if (e.key === '/') {
    e.preventDefault();
    const s = document.getElementById('globalSearch');
    if (s) s.focus();
  }
  if (e.altKey && e.key === '1') scrollToSection('home');
  if (e.altKey && e.key === '2') scrollToSection('about');
  if (e.altKey && e.key === '3') scrollToSection('schools');
  if (e.altKey && e.key === '4') scrollToSection('programs');
  if (e.altKey && e.key === '5') scrollToSection('admissions');
});

/* ============================================================
   PARALLAX EFFECT ON HERO
   ============================================================ */
let parallaxRunning = false;
window.addEventListener('scroll', () => {
  if (parallaxRunning) return;
  parallaxRunning = true;
  requestAnimationFrame(() => {
    const bg = document.querySelector('.hero-bg');
    if (bg) {
      const y = window.scrollY * 0.3;
      bg.style.transform = `translateY(${y}px)`;
    }
    parallaxRunning = false;
  });
});

/* ============================================================
   GREETING TOAST ON FIRST LOAD
   ============================================================ */
setTimeout(() => {
  if (!sessionStorage.getItem('sau-greeted')) {
    showToast('🪷 Welcome to South Asian University — Admissions are open!', 'info');
    sessionStorage.setItem('sau-greeted', '1');
  }
}, 2000);

/* ============================================================
   EASTER EGG: KONAMI
   ============================================================ */
const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let kIdx = 0;
window.addEventListener('keydown', e => {
  if (e.key === konami[kIdx]) {
    kIdx++;
    if (kIdx === konami.length) {
      openModal('🪷', 'Vasudhaiva Kutumbakam', '“The world is one family.” You found the South Asian Easter egg — a phrase from the Maha Upanishad that captures the spirit of SAU.');
      kIdx = 0;
    }
  } else {
    kIdx = 0;
  }
});
