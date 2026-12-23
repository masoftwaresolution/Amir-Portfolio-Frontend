'use strict';
/* ---------- Editable data ---------- */
const SKILLS = [
  ['HTML5','code'],['CSS3','pen'],['JavaScript','zap'],['Tailwind CSS','sparkles'],['React.js','layers'],
  ['Responsive Web Design','smartphone'],['Git','git'],['GitHub','github'],['UI/UX Fundamentals','layout']
];
// Replace these sample projects. Put screenshots in images/projects/ and set image: 'images/projects/name.jpg'
const PROJECTS = [
  {
    title: 'Business Website',
    desc: 'A professional business website showcasing company services, information and contact details.',
    tags: ['HTML', 'Tailwind CSS', 'JavaScript'],
    image: 'images/Centric.png',
    demo: 'https://centric-design-studio-website.vercel.app/',
    github: 'https://github.com/masoftwaresolution/Centric-Design-Studio-Website'
  },
  {
    title: 'Real Estate Website',
    desc: 'A modern property website featuring property listings, search functionality and responsive design.',
    tags: ['HTML', 'Tailwind CSS', 'JavaScript'],
    image: 'images/Realestate.png',
    demo: 'https://usa-real-estate-website.vercel.app/',
    github: 'https://github.com/masoftwaresolution/usa-real-estate-website'
  },
  {
    title: 'Restaurant Website',
    desc: 'A stylish restaurant website featuring food menus, restaurant information and responsive layouts.',
    tags: ['HTML', 'Tailwind CSS', 'JavaScript'],
    image: 'images/Resturent.png',
    demo: 'https://mimis-restaurant-website.vercel.app/',
    github: 'https://github.com/masoftwaresolution/Mimi-s-Cafe-'
  },
];
const TYPED = ['Frontend Developer','Web Developer','UI Developer'];

/* ---------- Icons ---------- */
const ICONS = {
  menu:'<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
  x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  code:'<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4z"/>',
  zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  sparkles:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>',
  layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  smartphone:'<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
  git:'<line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 01-9 9"/>',
  github:'<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>',
  linkedin:'<path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  briefcase:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/>',
  layout:'<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',
  mail:'<path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z"/><polyline points="22,6 12,13 2,6"/>',
  users:'<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>',
  search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  download:'<path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  external:'<path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  'arrow-up':'<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>'
};
const icon = (n, s = 24) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const hydrateIcons = (root = document) => root.querySelectorAll('[data-icon]').forEach(el => {
  el.innerHTML = icon(el.dataset.icon, el.hasAttribute('data-box') ? 22 : 20);
  if (el.hasAttribute('data-box')) el.classList.add('icon-box');
});

/* ---------- Helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const placeholderShot = t => 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><rect width="640" height="400" fill="#06464D"/><rect x="40" y="40" width="560" height="36" rx="10" fill="#28666A"/><rect x="40" y="100" width="340" height="24" rx="8" fill="#F59A00"/><rect x="40" y="144" width="260" height="14" rx="7" fill="#28666A"/><rect x="40" y="200" width="170" height="130" rx="14" fill="#28666A"/><rect x="235" y="200" width="170" height="130" rx="14" fill="#28666A"/><rect x="430" y="200" width="170" height="130" rx="14" fill="#28666A"/><text x="320" y="375" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#D5E3E3">${t}</text></svg>`);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Render skills & projects ---------- */
$('#skillsGrid').innerHTML = SKILLS.map(([n, i]) =>
  `<div class="card skill reveal" data-anim="zoom"><span class="icon-box" style="width:56px;height:56px">${icon(i, 28)}</span>${esc(n)}</div>`).join('');
$('#projectsGrid').innerHTML = PROJECTS.map(p => `
  <article class="project reveal">
    <div class="shot"><img src="${esc(p.image || placeholderShot(p.title))}" alt="Screenshot of ${esc(p.title)}" loading="lazy" width="640" height="400"></div>
    <div class="p-5">
      <h3 class="font-display font-bold text-xl">${esc(p.title)}</h3>
      <p class="text-mist text-sm mt-2">${esc(p.desc)}</p>
      <div class="flex flex-wrap gap-2 mt-4">${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      <div class="flex gap-3 mt-5">
        <a class="mini fill" href="${esc(p.demo)}" target="_blank" rel="noopener">${icon('external', 16)}Live Demo</a>
        <a class="mini line" href="${esc(p.github)}" target="_blank" rel="noopener">${icon('github', 16)}GitHub</a>
      </div>
    </div>
  </article>`).join('');
hydrateIcons();

/* ---------- Navbar, active link, back to top ---------- */
const nav = $('#navbar'), toTop = $('#toTop');
const sections = $$('main section[id]');
function onScroll() {
  nav.classList.toggle('scrolled', scrollY > 30);
  toTop.classList.toggle('visible', scrollY > 600);
  let current = 'home';
  sections.forEach(s => { if (scrollY + 140 >= s.offsetTop) current = s.id; });
  $$('.nav-link').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

/* ---------- Mobile menu ---------- */
const menuBtn = $('#menuBtn'), menu = $('#mobileMenu');
function setMenu(open) {
  menu.classList.toggle('hidden', !open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menuBtn.querySelector('[data-icon]').innerHTML = icon(open ? 'x' : 'menu', 20);
  nav.classList.toggle('scrolled', open || scrollY > 30);
}
menuBtn.addEventListener('click', () => setMenu(menu.classList.contains('hidden')));
$$('#mobileMenu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
addEventListener('resize', () => { if (innerWidth >= 768) setMenu(false); });

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    const el = e.target; el.classList.add('show'); io.unobserve(el);
    // Once revealed, drop reveal classes so card hover effects work normally
    setTimeout(() => { el.classList.remove('reveal', 'show'); el.classList.add('revealed'); el.style.transitionDelay = ''; }, 1000 + parseInt(el.style.transitionDelay || 0));
  }
}), { threshold: .12 });
$$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el); });

/* ---------- Typing animation ---------- */
const typed = $('#typed');
if (!reduceMotion) {
  let w = 0, c = 0, del = false;
  (function tick() {
    const word = TYPED[w];
    typed.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1400); }
    if (del && c === 0) { del = false; w = (w + 1) % TYPED.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 45 : 90);
  })();
}

/* ---------- Contact form (Node.js + Nodemailer backend) ---------- */
// On your computer (Live Server) the form talks to your local backend.
// On the live website it uses the deployed backend URL below.
// >>> BEFORE DEPLOYING: replace YOUR-BACKEND-URL with your real backend address. <<<
const IS_LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
const API_URL = IS_LOCAL
  ? 'http://localhost:5000/api/contact'
  : 'https://YOUR-BACKEND-URL/api/contact';
const CONTACT_EMAIL = 'amircodedeveloper@gmail.com'; // shown to visitors if sending fails

const form = $('#contactForm'), status = $('#formStatus'), sendBtn = $('#sendBtn'), sendLabel = $('.label', sendBtn);
const fields = $$('.field', form);
let sending = false;

const rules = {
  name: v => v.trim().length >= 2 || 'Enter your full name.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Enter a valid email address.',
  subject: v => v.trim().length >= 3 || 'Enter a subject (at least 3 characters).',
  message: v => v.trim().length >= 10 || 'Write a message of at least 10 characters.'
};
function showFieldError(f, msg) {
  f.classList.toggle('invalid', !!msg);
  f.setAttribute('aria-invalid', !!msg);
  $(`.err[data-for="${f.name}"]`).textContent = msg || '';
}
function check(f) {
  const r = rules[f.name](f.value);
  showFieldError(f, r === true ? '' : r);
  return r === true;
}
fields.forEach(f => {
  f.addEventListener('blur', () => check(f));
  f.addEventListener('input', () => { if (f.classList.contains('invalid')) check(f); });
});

function setStatus(type, msg, withMailLink) {
  status.className = 'mt-4 text-sm status status-' + type;
  status.textContent = msg;
  if (withMailLink) {
    const a = document.createElement('a');
    a.href = 'mailto:' + CONTACT_EMAIL; a.textContent = CONTACT_EMAIL; a.className = 'underline font-bold';
    status.append(' ', a, '.');
  }
  status.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
}
function setLoading(on) {
  sending = on;
  sendBtn.disabled = on;
  sendBtn.classList.toggle('loading', on);
  sendBtn.setAttribute('aria-busy', on);
  sendLabel.textContent = on ? 'Sending…' : 'Send Message';
  fields.forEach(f => f.readOnly = on);
}

// Talk to the backend. Returns { res, data } or throws if the server can't be reached.
async function postToBackend(payload) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);          // give up after 15 seconds
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl.signal
    });
    const data = await res.json().catch(() => ({}));
    return { res, data };
  } finally { clearTimeout(timer); }
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  if (sending) return;                                           // block duplicate submissions
  const ok = fields.map(check).every(Boolean);                   // quick check in the browser (the server checks again)
  if (!ok) { setStatus('error', 'Please fix the highlighted fields.'); fields.find(f => f.classList.contains('invalid')).focus(); return; }
  if (API_URL.includes('YOUR-BACKEND-URL')) return setStatus('error', 'The contact form is not connected to a server yet. Please email me at', true);

  const v = n => form.elements[n].value.trim();
  setLoading(true); setStatus('info', 'Sending your message…');
  try {
    const { res, data } = await postToBackend({
      name: v('name'), email: v('email'), subject: v('subject'), message: v('message'),
      website: form.elements.website.value                       // hidden spam-trap field, must stay empty
    });
    if (res.ok && data.success) {
      const first = v('name').split(' ')[0];
      form.reset();                                              // clear the form ONLY after success
      fields.forEach(f => showFieldError(f, ''));
      setStatus('success', `Thank you, ${first}! Your message was sent successfully. I'll get back to you soon.`);
    } else if (res.status === 400 && data.errors) {              // the server rejected some fields
      let firstBad;
      for (const [name, msg] of Object.entries(data.errors)) {
        const f = form.elements[name]; if (f) { showFieldError(f, msg); firstBad = firstBad || f; }
      }
      setStatus('error', 'Please fix the highlighted fields.');
      if (firstBad) firstBad.focus();
    } else if (res.status === 429) {
      setStatus('error', data.message || 'Too many messages sent. Please wait a few minutes and try again.');
    } else {
      setStatus('error', 'Sorry, your message could not be sent right now. Please try again later or email me at', true);
    }
  } catch (err) {
    console.error('Contact form error:', err);
    if (IS_LOCAL && err.name !== 'AbortError') {
      // Developer-only hint (visitors on the live site never see this branch).
      // A blocked CORS request looks exactly like "server offline" to the browser, so check both.
      return setStatus('error', `Could not reach ${API_URL}. 1) Is the backend running (npm run dev in /backend)? 2) Does ALLOWED_ORIGINS in backend/.env include ${location.origin}?`);
    }
    setStatus('error', err.name === 'AbortError' ? 'The server took too long to respond. Please try again, or email me at'
                                                : 'Could not reach the server. Check your internet connection and try again, or email me at', true);
  } finally {
    setLoading(false);
  }
});

/* ---------- Footer year ---------- */
$('#year').textContent = new Date().getFullYear();

/* ---------- Extra animations ---------- */
// Preloader, then hero entrance sequence
(function () {
  const loader = $('#loader'); let done = false;
  const go = () => { if (done) return; done = true; loader.classList.add('hide'); document.body.classList.add('ready'); setTimeout(() => loader.remove(), 700); };
  addEventListener('load', () => setTimeout(go, reduceMotion ? 0 : 700));
  setTimeout(go, 3500); // safety fallback
})();

// Scroll progress bar
const bar = $('#progress');
addEventListener('scroll', () => {
  const h = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
}, { passive: true });

// Tech marquee
const words = ['HTML5','CSS3','JavaScript','Tailwind CSS','React.js','Responsive Design','UI/UX','Git','GitHub'];
const run = words.map(w => `<span>${w}</span><i></i>`).join('');
$('.marquee-track').innerHTML = run + run;

// Hero: mouse spotlight + 3D tilt (only on devices with a real pointer)
if (!reduceMotion && matchMedia('(hover: hover)').matches) {
  const hero = $('#home'), tilt = $('#tilt');
  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
    const t = tilt.getBoundingClientRect();
    const px = (e.clientX - (t.left + t.width / 2)) / innerWidth, py = (e.clientY - (t.top + t.height / 2)) / innerHeight;
    tilt.style.setProperty('--ry', (px * 14).toFixed(2) + 'deg');
    tilt.style.setProperty('--rx', (-py * 14).toFixed(2) + 'deg');
  });
  hero.addEventListener('mouseleave', () => { tilt.style.setProperty('--rx', '0deg'); tilt.style.setProperty('--ry', '0deg'); });
}

/* ---------- More animations ---------- */
const fine = !reduceMotion && matchMedia('(hover: hover)').matches;

// Hero name: letters rise one by one (words stay unbroken on small screens)
(function () {
  if (reduceMotion) return;
  const h = $('#home h1'), text = h.textContent.trim(); let n = 0;
  h.classList.remove('hero-in'); h.setAttribute('aria-label', text);
  h.innerHTML = text.split(' ').map(w => `<span class="w" aria-hidden="true">${[...w].map(c => `<span class="ch" style="--c:${n++}">${c}</span>`).join('')}</span>`).join(' ');
})();

// Floating gold motes in the hero
if (!reduceMotion) {
  const hero = $('#home');
  for (let i = 0; i < 14; i++) {
    const m = document.createElement('span'); m.className = 'mote';
    m.style.cssText = `left:${Math.random() * 100}%;--s:${3 + Math.random() * 5}px;--d:${10 + Math.random() * 10}s;--dl:${-Math.random() * 18}s`;
    hero.appendChild(m);
  }
  // Parallax on hero decorations
  const par = $$('#home .rotate-6, #home .-rotate-6, #home .dots, #home .ring');
  addEventListener('scroll', () => {
    if (scrollY > innerHeight) return;
    par.forEach((el, i) => el.style.translate = `0 ${scrollY * (.08 + i * .05)}px`);
  }, { passive: true });
}

if (fine) {
  // Trailing cursor ring that grows over links and buttons
  const ring = document.createElement('div'); ring.id = 'cring'; document.body.appendChild(ring);
  let x = -50, y = -50, rx = -50, ry = -50;
  addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; });
  (function loop() { rx += (x - rx) * .16; ry += (y - ry) * .16; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
  document.addEventListener('mouseover', e => ring.classList.toggle('big', !!e.target.closest('a,button,.field')));

  // Magnetic buttons and social icons
  $$('.btn, .social').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * .25}px ${(e.clientY - r.top - r.height / 2) * .35}px`;
    });
    el.addEventListener('mouseleave', () => el.style.translate = '');
  });

  // Light that follows the mouse inside cards
  $$('.card, .service, .project').forEach(el => el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--cx', e.clientX - r.left + 'px'); el.style.setProperty('--cy', e.clientY - r.top + 'px');
  }));
}

/* ---------- Hero: photo glare follows the mouse ---------- */
if (fine) {
  const heroEl = $('#home'), frame = $('#tilt');
  heroEl.addEventListener('mousemove', e => {
    const r = frame.getBoundingClientRect();
    frame.style.setProperty('--gx', (e.clientX - r.left) + 'px');
    frame.style.setProperty('--gy', (e.clientY - r.top) + 'px');
  });
}
