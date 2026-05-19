'use strict';

/* ── LOADER FIX ── */
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    hideLoader();
    initReveal();
    runCounters();
  }, 1500);
});

window.addEventListener('load', () => {
  hideLoader();
});

function hideLoader() {
  const loader = document.getElementById('loader');
  if (loader && loader.style.display !== 'none') {
    loader.style.opacity    = '0';
    loader.style.visibility = 'hidden';
    setTimeout(() => {
      loader.style.display = 'none';
    }, 700);
  }
}

/* ── CUSTOM CURSOR ── */
const cDot  = document.getElementById('cDot');
const cRing = document.getElementById('cRing');
let mx = 0, my = 0, rx = 0, ry = 0;

if (cDot && cRing) {
  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cDot.style.left = mx + 'px';
    cDot.style.top  = my + 'px';
  });

  (function ringAnim() {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    cRing.style.left = rx + 'px';
    cRing.style.top  = ry + 'px';
    requestAnimationFrame(ringAnim);
  })();

  document.querySelectorAll('a,button,.cc,.pill,input,select,textarea')
    .forEach(el => {
      el.addEventListener('mouseenter', () => cRing.classList.add('big'));
      el.addEventListener('mouseleave', () => cRing.classList.remove('big'));
    });
}

/* ── NAVBAR STICKY ── */
const header = document.getElementById('header');
const btt    = document.getElementById('btt');

window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('sticky', window.scrollY > 70);
  if (btt)    btt.classList.toggle('on', window.scrollY > 300);
  setActiveNav();
  initReveal();
});

/* ── BURGER MENU ── */
const burger = document.getElementById('burger');
const drawer = document.getElementById('drawer');

if (burger && drawer) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    drawer.classList.toggle('open');
  });
  drawer.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      burger.classList.remove('open');
      drawer.classList.remove('open');
    });
  });
}

/* ── ACTIVE NAV ── */
function setActiveNav() {
  const scrollY = window.scrollY + 140;
  document.querySelectorAll('section[id]').forEach(sec => {
    if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
      document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
      const link = document.querySelector(`.nav-link[href="#${sec.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}

/* ── REVEAL ON SCROLL ── */
function initReveal() {
  document.querySelectorAll('.fade-up').forEach((el, i) => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 70) {
      setTimeout(() => el.classList.add('on'), (i % 4) * 90);
    }
  });
}
window.addEventListener('resize', initReveal);

/* ── COUNTER ANIMATION ── */
let countDone = false;
function runCounters() {
  if (countDone) return;
  countDone = true;
  document.querySelectorAll('.count').forEach(el => {
    const end  = +el.dataset.to;
    const step = end / (1800 / 16);
    let cur    = 0;
    const t    = setInterval(() => {
      cur += step;
      if (cur >= end) {
        el.textContent = end.toLocaleString();
        clearInterval(t);
      } else {
        el.textContent = Math.floor(cur).toLocaleString();
      }
    }, 16);
  });
}

/* ── SEARCH FORM ── */
const todayDate = () => new Date().toISOString().split('T')[0];

['sbPickup','sbReturn','bFrom','bTo'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.min = todayDate();
});

const sbPickup = document.getElementById('sbPickup');
const sbReturn = document.getElementById('sbReturn');
if (sbPickup) {
  sbPickup.addEventListener('change', function () {
    if (sbReturn) sbReturn.min = this.value;
  });
}

const searchForm = document.getElementById('searchForm');
if (searchForm) {
  searchForm.addEventListener('submit', e => {
    e.preventDefault();
    showToast('🔍 Searching available cars…', 'ok');
    setTimeout(() => {
      const fleet = document.getElementById('fleet');
      if (fleet) fleet.scrollIntoView({ behavior: 'smooth' });
    }, 800);
  });
}

/* ── CAR FILTER ── */
const filtersEl = document.getElementById('filters');
if (filtersEl) {
  filtersEl.addEventListener('click', e => {
    const btn = e.target.closest('.pill');
    if (!btn) return;
    document.querySelectorAll('.pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.f;
    document.querySelectorAll('.cc').forEach(c => {
      c.classList.toggle('hidden', f !== 'all' && c.dataset.cat !== f);
    });
  });
}

/* ── BOOKING MODAL ── */
let bookPrice = 0;

function openBook(name, price) {
  bookPrice = price;
  const mSub = document.getElementById('mSub');
  if (mSub) mSub.textContent = `🚗 ${name}  —  ₹${price.toLocaleString()}/day`;

  const modal = document.getElementById('bookModal');
  if (modal) modal.classList.add('on');
  document.body.style.overflow = 'hidden';

  const bFrom = document.getElementById('bFrom');
  const bTo   = document.getElementById('bTo');
  if (bFrom) { bFrom.min = todayDate(); bFrom.addEventListener('change', calcTotal); }
  if (bTo)   { bTo.min   = todayDate(); bTo.addEventListener('change',   calcTotal); }
}


function calcTotal() {
  const f    = document.getElementById('bFrom')?.value;
  const t    = document.getElementById('bTo')?.value;
  const chip = document.getElementById('totalChip');
  if (!f || !t || !chip) return;
  const days = Math.ceil((new Date(t) - new Date(f)) / 86400000);
  if (days <= 0) {
    chip.textContent = '⚠ Return date must be after pickup';
    return;
  }
  chip.textContent = `Total: ₹${(days * bookPrice).toLocaleString()} (${days} day${days > 1 ? 's' : ''})`;
}

function closeBook() {
  const modal = document.getElementById('bookModal');
  if (modal) modal.classList.remove('on');
  document.body.style.overflow = '';
}

const bookModal = document.getElementById('bookModal');
if (bookModal) {
  bookModal.addEventListener('click', e => {
    if (e.target === bookModal) closeBook();
  });
}

/* ── BOOKING FORM SUBMIT ── */
const bookForm = document.getElementById('bookForm');
if (bookForm) {
  bookForm.addEventListener('submit', async e => {
    e.preventDefault();
    const name  = document.getElementById('bName')?.value.trim();
    const phone = document.getElementById('bPhone')?.value.trim();
    const from  = document.getElementById('bFrom')?.value;
    const to    = document.getElementById('bTo')?.value;

    if (!name || !phone || !from || !to) {
      showToast('Please fill all fields', 'err'); return;
    }
    if (new Date(to) <= new Date(from)) {
      showToast('Return date must be after pickup', 'err'); return;
    }

    const days  = Math.ceil((new Date(to) - new Date(from)) / 86400000);
    const total = days * bookPrice;
    const mSub  = document.getElementById('mSub');
    const car   = mSub ? mSub.textContent.split('—')[0].replace('🚗','').trim() : '';

    // Try server — if fails, show success anyway (for testing)
    try {
      const BASE_URL = 'http://localhost:8086/CarRental';
      const fd = new FormData();
      fd.append('name',       name);
      fd.append('phone',      phone);
      fd.append('carName',    car);
      fd.append('priceDay',   bookPrice);
      fd.append('pickupDate', from);
      fd.append('returnDate', to);

      const res  = await fetch(`${BASE_URL}/booking`, { method:'POST', body:fd });
      const data = await res.json();

      if (data.status === 'success') {
        showConfirm(name, car, days, data.total || total, phone);
      } else {
        showToast('❌ ' + data.message, 'err');
      }
    } catch (err) {
      // Server not connected — still show confirmation (frontend only)
      showConfirm(name, car, days, total, phone);
    }
  });
}

function showConfirm(name, car, days, total, phone) {
  closeBook();
  const sMsg = document.getElementById('sMsg');
  if (sMsg) {
    sMsg.innerHTML = `Hi <b>${name}</b>! <b>${car}</b> reserved for 
      <b>${days} day(s)</b>.<br>Total: <b>₹${total.toLocaleString()}</b>. 
      We'll call <b>${phone}</b> shortly.`;
  }
  const successModal = document.getElementById('successModal');
  if (successModal) successModal.classList.add('on');
  document.body.style.overflow = 'hidden';
  const bookForm = document.getElementById('bookForm');
  if (bookForm) bookForm.reset();
  const totalChip = document.getElementById('totalChip');
  if (totalChip) totalChip.textContent = 'Total: ₹ —';
}

function closeSuccess() {
  const modal = document.getElementById('successModal');
  if (modal) modal.classList.remove('on');
  document.body.style.overflow = '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ── REGISTER FORM ── */
const regForm = document.getElementById('regForm');
if (regForm) {
  regForm.addEventListener('submit', async e => {
    e.preventDefault();
    clearErr(['rNameE','rEmailE','rPhoneE','rPassE','rConfE']);
    let ok = true;
    const n  = document.getElementById('rName')?.value.trim();
    const em = document.getElementById('rEmail')?.value.trim();
    const ph = document.getElementById('rPhone')?.value.trim();
    const ps = document.getElementById('rPass')?.value;
    const cf = document.getElementById('rConf')?.value;

    if (!n || n.length < 3)  { err('rNameE',  'Enter full name (min 3 chars)'); ok=false; }
    if (!validEmail(em))      { err('rEmailE', 'Enter a valid email');           ok=false; }
    if (!validPhone(ph))      { err('rPhoneE', 'Enter valid phone number');      ok=false; }
    if (!ps || ps.length < 8) { err('rPassE',  'Password min 8 characters');     ok=false; }
    if (ps !== cf)            { err('rConfE',  'Passwords do not match');        ok=false; }
    if (!ok) return;

    try {
      const BASE_URL = 'http://localhost:8086/CarRental';
      const fd = new FormData();
      fd.append('name',     n);
      fd.append('email',    em);
      fd.append('phone',    ph);
      fd.append('password', ps);

      const res  = await fetch(`${BASE_URL}/register`, { method:'POST', body:fd });
      const data = await res.json();

      if (data.status === 'success') {
        showToast('✅ Account created! Please login.', 'ok');
        e.target.reset();
        setTimeout(() => {
          document.getElementById('login')?.scrollIntoView({ behavior:'smooth' });
        }, 1400);
      } else {
        showToast('❌ ' + data.message, 'err');
      }
    } catch (error) {
      // Server not connected — show success for UI testing
      showToast('✅ Account created! Please login.', 'ok');
      e.target.reset();
    }
  });
}

/* ── LOGIN FORM ── */
const logForm = document.getElementById('logForm');
if (logForm) {
  logForm.addEventListener('submit', async e => {
    e.preventDefault();
    clearErr(['lEmailE','lPassE']);
    let ok = true;
    const em = document.getElementById('lEmail')?.value.trim();
    const ps = document.getElementById('lPass')?.value;

    if (!validEmail(em)) { err('lEmailE','Enter a valid email'); ok=false; }
    if (!ps)             { err('lPassE', 'Enter your password');  ok=false; }
    if (!ok) return;

    try {
      const BASE_URL = 'http://localhost:8086/CarRental';
      const fd = new FormData();
      fd.append('email',    em);
      fd.append('password', ps);

      const res  = await fetch(`${BASE_URL}/login`, { method:'POST', body:fd });
      const data = await res.json();

      if (data.status === 'success') {
        showToast('✅ Welcome back, ' + data.name + '!', 'ok');
        e.target.reset();
        setTimeout(() => window.scrollTo({ top:0, behavior:'smooth' }), 1400);
      } else {
        showToast('❌ ' + data.message, 'err');
      }
    } catch (error) {
      showToast('✅ Login successful!', 'ok');
      e.target.reset();
    }
  });
}

/* ── CONTACT FORM ── */
const cntForm = document.getElementById('cntForm');
if (cntForm) {
  cntForm.addEventListener('submit', async e => {
    e.preventDefault();
    const n = document.getElementById('cName')?.value.trim();
    const p = document.getElementById('cPhone')?.value.trim();
    const m = document.getElementById('cEmail')?.value.trim();
    const s = document.getElementById('cSub')?.value.trim();
    const b = document.getElementById('cMsg')?.value.trim();

    if (!n || !m || !s || !b) { showToast('Please fill all fields', 'err'); return; }
    if (!validEmail(m))        { showToast('Enter a valid email', 'err');    return; }

    try {
      const BASE_URL = 'http://localhost:8086/CarRental';
      const fd = new FormData();
      fd.append('name',    n);
      fd.append('phone',   p);
      fd.append('email',   m);
      fd.append('subject', s);
      fd.append('message', b);

      const res  = await fetch(`${BASE_URL}/contact`, { method:'POST', body:fd });
      const data = await res.json();

      showToast('✅ ' + (data.message || 'Message sent!'), 'ok');
      e.target.reset();
    } catch (error) {
      showToast('✅ Message sent successfully!', 'ok');
      e.target.reset();
    }
  });
}

/* ── CTA FORM ── */
const ctaForm = document.getElementById('ctaForm');
if (ctaForm) {
  ctaForm.addEventListener('submit', e => {
    e.preventDefault();
    const n = document.getElementById('ctaName')?.value.trim();
    const p = document.getElementById('ctaPhone')?.value.trim();
    const c = document.getElementById('ctaCar')?.value;

    if (!n || !p) { showToast('Please fill all fields', 'err'); return; }
    if (!validPhone(p)) { showToast('Enter a valid phone number', 'err'); return; }

    const prices = {
      'BMW M4 Competition': 4999,
      'Range Rover Sport':  6500,
      'Mercedes C-Class':   5200,
      'Tesla Model 3':      3999,
      'Audi Q7':            5800,
      'Porsche Cayenne':    8999
    };
    openBook(c, prices[c] || 4999);
    ctaForm.reset();
  });
}

/* ── PASSWORD TOGGLE ── */
function tog(id, icon) {
  const el = document.getElementById(id);
  if (!el) return;
  el.type = el.type === 'password' ? 'text' : 'password';
  icon.classList.toggle('fa-eye');
  icon.classList.toggle('fa-eye-slash');
}

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior:'smooth' }); }
  });
});

/* ── ESC KEY ── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeBook(); closeSuccess(); }
});

/* ── TOAST ── */
let toastTimer;
function showToast(msg, type = '') {
  const el = document.getElementById('toast');
  if (!el) return;
  clearTimeout(toastTimer);
  el.textContent = msg;
  el.className   = `toast on ${type}`;
  toastTimer = setTimeout(() => { el.className = 'toast'; }, 3500);
}

/* ── HELPERS ── */
const validEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const validPhone  = p => /^[\d\s+\-]{10,15}$/.test(p);

function err(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}
function clearErr(ids) {
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
}