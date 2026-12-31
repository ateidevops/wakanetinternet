// ── SCROLL PROGRESS + NAV ──
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  document.getElementById('scroll-progress').style.width = pct + '%';
  // nav compact on scroll
  document.getElementById('navWrapper').classList.toggle('scrolled', false);
  // back to top
  document.getElementById('backToTop').classList.toggle('show', h.scrollTop > 400);
});

// ── SMOOTH SCROLL with NAV OFFSET ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const offset = 75;
    const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ── MOBILE MENU ──
function closeMobile() { document.getElementById('mobileMenu').classList.remove('open'); }

// ── TABS ──
function switchTab(tab, btn) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  btn.classList.add('active');
}

// ── PACKAGE SELECT ──
function selectPackage(pkg) {
  location.href = '/contact?package=' + encodeURIComponent(pkg);
}

// Pre-select the package chosen on another page
(function () {
  const sel = document.getElementById('package');
  const pkg = new URLSearchParams(location.search).get('package');
  if (!sel || !pkg) return;
  for (let i = 0; i < sel.options.length; i++) {
    if (sel.options[i].value === pkg) { sel.selectedIndex = i; break; }
  }
})();

// Old one-page links such as /#packages now open the matching page
(function () {
  if (location.pathname !== '/') return;
  const pages = { hotspot: 'hotspot', about: 'about', testimonials: 'reviews', coverage: 'coverage', faq: 'faq', contact: 'contact', gallery: 'gallery', packages: 'packages' };
  const page = pages[location.hash.slice(1)];
  if (page) location.replace('/' + page);
})();

// ── FORM → WHATSAPP ──
function submitForm() {
  const fname = document.getElementById('fname').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const loc = document.getElementById('location').value.trim();
  const pkg = document.getElementById('package').value;
  const msg = document.getElementById('message').value.trim();
  if (!fname || !phone || !loc || !pkg) { alert('Please fill in all required fields.'); return; }
  const waMsg = [
    'Hello Wakanet! I would like to request internet installation.',
    '',
    `*Name:* ${fname}`,
    `*Phone:* ${phone}`,
    `*Location:* ${loc}`,
    `*Package:* ${pkg}`,
    msg ? `*Message:* ${msg}` : ''
  ].filter(Boolean).join('\n');
  document.getElementById('formContent').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
  setTimeout(() => window.open('https://wa.me/254799611864?text=' + encodeURIComponent(waMsg), '_blank'), 400);
}

// ── FAQ ──
function toggleFaq(btn) {
  const item = btn.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ── COVERAGE CHECKER ──
const coveredAreas = ['ngong','ngong town','kibiko','matasia','rimpa','oloolua','poo market','olkeri','surrounding','ngong hills','ngong forest','highlands','embulbul','ololua','zambia','kagawa','vet'];
function checkCoverage() {
  const val = document.getElementById('checkerInput').value.trim().toLowerCase();
  const el = document.getElementById('checkerResult');
  if (!val) return;
  const covered = coveredAreas.some(a => val.includes(a) || a.includes(val));
  el.className = 'checker-result ' + (covered ? 'yes' : 'no');
  el.textContent = covered
    ? `Great news! We cover ${document.getElementById('checkerInput').value}. Request installation today!`
    : `We don't currently serve that area, but we're expanding fast. Contact us and we'll let you know when we arrive!`;
}
document.getElementById('checkerInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') checkCoverage(); });

// ── COUNTER ANIMATION ──
function animateCounter(el) {
  if (el._animated) return;
  el._animated = true;
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  let current = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current.toLocaleString('en-US') + suffix;
    if (current >= target) clearInterval(timer);
  }, 24);
}

// ── PACKAGE RECOMMENDER ──
let recAnswers = {};
function startRec() {
  document.getElementById('recStart').style.display = 'none';
  document.getElementById('recQ1').classList.add('active');
}
function recA1(v) {
  recAnswers.users = v;
  document.getElementById('recQ1').classList.remove('active');
  document.getElementById('recQ2').classList.add('active');
}
function recA2(v) {
  recAnswers.usage = v;
  document.getElementById('recQ2').classList.remove('active');
  let plan, reason, pkg;
  const u = recAnswers.users, a = v;
  if (u === '1-2' && a === 'browsing') { plan = '20 Mbps – Ksh 1,500/mo'; reason = 'Perfect for light browsing, social media, and WhatsApp calls for 1–2 people.'; pkg = '20 Mbps – Ksh 1,500/mo'; }
  else if (u === '1-2' && a === 'streaming') { plan = '25 Mbps – Ksh 2,000/mo'; reason = 'Great for HD streaming and working from home for a small household.'; pkg = '25 Mbps – Ksh 2,000/mo'; }
  else if (u === '3-4' && a === 'browsing') { plan = '30 Mbps – Ksh 2,500/mo'; reason = 'Handles multiple devices browsing and video calls simultaneously.'; pkg = '30 Mbps – Ksh 2,500/mo'; }
  else if (u === '3-4' && a === 'streaming') { plan = '35 Mbps – Ksh 3,000/mo'; reason = 'Our most popular plan — handles streaming, work, and gaming for a medium household.'; pkg = '35 Mbps – Ksh 3,000/mo'; }
  else if (a === 'gaming' || u === '5+') { plan = '40–55 Mbps – From Ksh 3,500/mo'; reason = 'For large households or heavy usage — gaming, 4K, and multiple users at once.'; pkg = '40 Mbps – Ksh 3,500/mo'; }
  else { plan = '35 Mbps – Ksh 3,000/mo'; reason = 'A balanced plan that works well for most Ngong households.'; pkg = '35 Mbps – Ksh 3,000/mo'; }
  document.getElementById('recPlan').textContent = '✓ Recommended: ' + plan;
  document.getElementById('recReason').textContent = reason;
  document.getElementById('recCta').onclick = () => selectPackage(pkg);
  document.getElementById('recResult').classList.add('show');
}

// ── SPEED TEST (simulated) ──
let stRunning = false;
function runSpeedTest() {
  if (stRunning) return;
  stRunning = true;
  const ring = document.getElementById('stRing');
  const val = document.getElementById('stVal');
  const lbl = document.getElementById('stLbl');
  const btn = document.getElementById('stBtn');
  const results = document.getElementById('stResults');
  const tip = document.getElementById('stTip');
  ring.className = 'speedtest-ring running';
  val.textContent = '...'; lbl.textContent = 'Testing...';
  btn.disabled = true; results.style.display = 'none';
  tip.style.display = 'none';
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 8;
    val.textContent = Math.min(Math.floor(progress), 85);
    if (progress >= 90) {
      clearInterval(interval);
      const dl = Math.floor(Math.random() * 30 + 5);
      const ul = Math.floor(dl * 0.4);
      const ping = Math.floor(Math.random() * 40 + 15);
      val.textContent = dl; lbl.textContent = 'Mbps';
      ring.className = 'speedtest-ring done';
      document.getElementById('stDown').textContent = dl + ' Mbps';
      document.getElementById('stUp').textContent = ul + ' Mbps';
      document.getElementById('stPing').textContent = ping + ' ms';
      results.style.display = 'flex';
      btn.textContent = dl < 15 ? '⚡ Switch to Wakanet' : '✓ Test Again';
      btn.disabled = false; stRunning = false;
      tip.style.display = 'block';
      tip.innerHTML = dl < 15
        ? `Your speed is only <strong>${dl} Mbps</strong>. Wakanet offers up to <strong>55 Mbps</strong> from Ksh 1,500/mo. <a href="/contact">Get connected →</a>`
        : `Looking good! For the most accurate results, try <a href="https://fast.com" target="_blank">fast.com</a>`;
    }
  }, 80);
}

// ── SCROLL REVEAL + COUNTERS ──
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-target]').forEach(animateCounter);
      counterObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.counter-strip').forEach(el => counterObs.observe(el));
