(function () {
'use strict';
const LANG = window.LANG === 'en' ? 'en' : 'ro', EN = LANG === 'en';
// L('text în română', 'text in English') – alege după limba activă
const L = (ro, en) => EN && en != null ? en : ro;
const C = window.CONFIG, M = EN && window.MODULES_EN ? window.MODULES_EN : window.MODULES;
const POSTS = (EN && window.BLOG_POSTS_EN ? window.BLOG_POSTS_EN : window.BLOG_POSTS) || [];
const LOCALE = EN ? 'en-GB' : 'ro-RO';
const $ = s => document.querySelector(s);
const app = $('#app'), overlay = $('#overlay');

/* ---------------- icoane ---------------- */
const sv = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  spark: sv('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>'),
  chat: sv('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>'),
  pen: sv('<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'),
  briefcase: sv('<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3 13h18"/>'),
  alert: sv('<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4M12 17.5h.01"/>'),
  shield: sv('<path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
  scale: sv('<path d="M12 4v16M7 20h10M5 8h14M5 8l-3 6a3 3 0 0 0 6 0zM19 8l-3 6a3 3 0 0 0 6 0z"/>'),
  check: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  lock: sv('<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.2-6.5a1 1 0 0 0 0-1.8L9.5 4.6A1 1 0 0 0 8 5.5z"/></svg>',
  trophy: sv('<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5a3 3 0 0 0 3.5 4M16 6h3.5a3 3 0 0 1-3.5 4M12 13v4M8 21h8M9.5 17h5"/>'),
  x: sv('<path d="M6 6l12 12M18 6L6 18"/>'),
  bolt: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 2L4 14h7l-1 8 9.5-12h-7z"/></svg>',
  fire: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1 3.5 5 6 5 11a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 0 2 1 3 2 3 0-3-1.5-5.5.5-9z"/></svg>',
  thumb: sv('<path d="M7 11v9H4v-9zM7 11l4-8a2.5 2.5 0 0 1 2.5 2.5V9h5.5a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7"/>'),
  no: sv('<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>'),
  left: sv('<path d="M15 6l-6 6 6 6"/>'),
  down: sv('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'),
  sndOn: sv('<path d="M4 10v4h3l5 4V6L7 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>'),
  sndOff: sv('<path d="M4 10v4h3l5 4V6L7 10z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'),
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="18.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="19" fill="currentColor">f</text></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="17.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="14" fill="currentColor">in</text></svg>'
};

/* ---------------- stare ---------------- */
const KEY = 'evotrainhub.aipascupas.v1';
const defaults = () => ({ survey: false, email: false, done: {}, xp: 0, streak: 0, lastDay: null, gatePrompted: false, certName: '', avatar: null, walkFrom: null });
let S;
try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { S = defaults(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

const ALL = [];
M.forEach((m, mi) => m.lessons.forEach((l, li) => ALL.push(Object.assign({}, l, { m, mi, li, idx: ALL.length }))));
const byId = id => ALL.find(l => l.id === id);
const isUnlocked = l => l.idx === 0 || !!S.done[ALL[l.idx - 1].id];
const needsEmail = () => false;   // e-mailul e opțional; invitația apare o dată, după primul modul
const moduleDone = mi => M[mi].lessons.every(l => S.done[l.id]);
const allDone = () => ALL.every(l => S.done[l.id]);
const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------------- trimitere date ---------------- */
function send(payload) {
  if (!C.SHEETS_URL) { console.info('[AI Alfabet] SHEETS_URL nu e setat; nu trimit:', payload); return; }
  try {
    fetch(C.SHEETS_URL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) }).catch(() => {});
  } catch {}
}
// Trimitere cu confirmare: se rezolvă cu true doar dacă scriptul confirmă salvarea
function sendConfirmed(payload) {
  if (!C.SHEETS_URL) return Promise.resolve(false);
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 15000);
  return fetch(C.SHEETS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload), signal: ctrl.signal })
    .then(r => r.text()).then(txt => { try { return JSON.parse(txt).ok === true; } catch { return false; } })
    .catch(() => false).finally(() => clearTimeout(t));
}
// Clicuri pe legăturile către cursuri și training (data-t="cursuri:loc")
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-t]'); if (!a) return; const [n, v] = a.dataset.t.split(':'); track('click_' + n, n === 'start' ? (v || '') + '|' + (S.src || 'necunoscut') : v); });

/* ---------------- de unde a venit vizitatorul ----------------
   Ordinea: 1) parametrul din link (?src=facebook), 2) browserul intern al aplicației (Facebook, Instagram, LinkedIn),
   3) pagina de pe care a venit (referrer), 4) „direct” (link lipit, WhatsApp, e-mail, iconița instalată). */
function detectSource() {
  try {
    const q = new URLSearchParams(location.search);
    const p = (q.get('src') || q.get('utm_source') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 30);
    if (p) return ({ fb: 'facebook', li: 'linkedin', ig: 'instagram', wa: 'whatsapp' })[p] || p;
    const ua = navigator.userAgent || '';
    if (/FBAN|FBAV|FB_IAB|FB4A|FBIOS/i.test(ua)) return 'facebook';
    if (/Instagram/i.test(ua)) return 'instagram';
    if (/LinkedInApp/i.test(ua)) return 'linkedin';
    const r = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : '';
    if (!r || r === location.hostname || /github\.io$/.test(r)) return 'direct';
    if (/(^|\.)(facebook\.com|fb\.me|fb\.com|messenger\.com)$/.test(r)) return 'facebook';
    if (/(^|\.)(linkedin\.com|lnkd\.in)$/.test(r)) return 'linkedin';
    if (/(^|\.)instagram\.com$/.test(r)) return 'instagram';
    if (/(^|\.)google\./.test(r)) return 'google';
    if (/evotrainhub\.com$/.test(r)) return 'site-evotrainhub';
    return r.slice(0, 40);
  } catch { return 'necunoscut'; }
}
// Scoatem ?src= din bara de adresă, ca linkul copiat mai departe să nu poarte sursa greșită.
function cleanUrl() { try { if (location.search) history.replaceState(null, '', location.pathname + location.hash); } catch {} }

// statistici anonime: fără nume, fără e-mail, fără identificator
function track(name, value) { send({ type: 'event', name, value: value || '', source: 'ai-pas-cu-pas', lang: LANG }); }

/* ---------------- utilitare UI ---------------- */
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3200); }
/* ---------------- sunete și vibrații ---------------- */
let AC;
function tone(seq) {
  if (S.mute) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    let t = AC.currentTime + 0.01;
    seq.forEach(([f, d, type, v]) => {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = type || 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v || 0.11, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.03); t += d * 0.72;
    });
  } catch {}
}
const buzz = p => { if (S.mute) return; try { if (navigator.vibrate) navigator.vibrate(p); } catch {} };
// Sunetele sunt fișiere audio (assets/snd/*.mp3); dacă nu pot fi redate, rămâne varianta sintetizată.
const SND = {}; let sndReady = false;
['corect', 'gresit', 'pop', 'lectie', 'modul'].forEach(n => { try { const a = new Audio('assets/snd/' + n + '.mp3'); a.preload = 'auto'; SND[n] = a; } catch {} });
function play(name, fallback) {
  if (S.mute) return;
  const a = SND[name];
  if (!a) return tone(fallback);
  try { a.muted = false; a.currentTime = 0; a.volume = 1; const p = a.play(); if (p && p.catch) p.catch(() => tone(fallback)); } catch { tone(fallback); }
}
// Telefoanele permit sunetul abia după prima atingere: „dezlegăm” atunci fișierele și vocea.
function unlockAudio() {
  if (sndReady) return; sndReady = true;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
  Object.values(SND).forEach(a => { try { a.muted = true; const p = a.play(); if (p && p.then) p.then(() => { if (a.muted) { a.pause(); a.currentTime = 0; a.muted = false; } }).catch(() => { a.muted = false; }); } catch {} });
  try { if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } } catch {}
}
document.addEventListener('pointerdown', unlockAudio, { once: true, capture: true });
const SFX = {
  tap: () => tone([[540, .05, 'triangle', .04]]),
  ok: () => { play('corect', [[784, .14], [1175, .3]]); buzz(30); },
  bad: () => { play('gresit', [[277, .18, 'sine', .14], [208, .32, 'sine', .14]]); buzz([50, 60, 50]); },
  pop: () => { play('pop', [[700, .08]]); buzz(15); },
  done: mod => { play(mod ? 'modul' : 'lectie', [[523, .14], [659, .14], [784, .14], [1047, .45]]); buzz([40, 40, 40, 40, 120]); },
  walk: () => tone([[392, .08, 'sine', .05], [494, .1, 'sine', .05]])
};

/* ---------------- ghidul vorbește (vocea de sinteză a telefonului) ---------------- */
const TONE = { ana: [1.25, 1.05], mihai: [0.8, 1.05], ioana: [1.1, 1], radu: [0.7, .95], elena: [1, .9], andrei: [0.9, 1.1] };
let roVoice = null;
function findVoice() { try { const v = speechSynthesis.getVoices(); roVoice = v.find(x => /^ro/i.test(x.lang) && x.localService) || v.find(x => /^ro/i.test(x.lang)) || null; } catch {} }
if (window.speechSynthesis) { findVoice(); try { speechSynthesis.addEventListener('voiceschanged', findVoice); } catch {} }
function hush() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch {} }
function say(text, delay, who) {
  if (S.mute || C.GUIDE_SPEECH === false || !window.speechSynthesis || !text) return;
  if (!roVoice) findVoice();
  if (!roVoice) return;                       // fără voce românească pe dispozitiv, ghidul rămâne doar scris
  const id = TONE[who] ? who : TONE[S.avatar] ? S.avatar : 'ana';
  const go = () => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g, ' ')); u.lang = 'ro-RO'; u.voice = roVoice; u.pitch = TONE[id][0]; u.rate = TONE[id][1]; speechSynthesis.speak(u); } catch {} };
  if (delay) setTimeout(go, delay); else go();
}
const sndLabel = () => L('Sunete și vibrații: ', 'Sounds and vibration: ') + (S.mute ? L('oprite', 'off') : L('pornite', 'on'));
const sndBtn = () => `<button class="snd" data-snd aria-pressed="${!S.mute}" aria-label="${sndLabel()}" title="${L('Sunete și vibrații', 'Sounds and vibration')}">${S.mute ? I.sndOff : I.sndOn}</button>`;
document.addEventListener('click', e => {
  const t = e.target.closest && e.target.closest('[data-snd]');
  if (t) {
    S.mute = !S.mute; save();
    document.querySelectorAll('[data-snd]').forEach(b => { b.innerHTML = S.mute ? I.sndOff : I.sndOn; b.setAttribute('aria-pressed', !S.mute); b.setAttribute('aria-label', sndLabel()); });
    toast(S.mute ? L('Sunete și vibrații oprite.', 'Sounds and vibration off.') : L('Sunete și vibrații pornite.', 'Sounds and vibration on.')); if (S.mute) hush(); else SFX.ok();
    return;
  }
  if (e.target.closest && e.target.closest('#overlay .choice, #overlay .chip, #overlay .tile, #overlay .phrase, #overlay .fcard, .av-card')) SFX.tap();
});

/* ---------------- vocea fiecărui ghid ---------------- */
const VOICE = {
  ana:    { hi: 'Am o mie de întrebări despre AI. Hai să le lămurim împreună!', map: 'Oare ce aflăm azi?',
            ok: ['Aha, deci așa e!', 'Corect! Ce interesant.', 'Exact asta mă întrebam!', 'Bravo, ai prins ideea!'],
            bad: ['Hm, și eu aș fi zis la fel.', 'Nu chiar. Hai să vedem de ce.', 'Bună încercare! Uite unde e șmecheria.'],
            done: 'Încă o întrebare lămurită. Mai am câteva!', mod: 'Am aflat atâtea! Abia aștept zona următoare.' },
  mihai:  { hi: 'Fără teorie inutilă. Îți arăt ce te ajută mâine la birou.', map: 'Cinci minute bine folosite. Începem?',
            ok: ['Corect. Mai departe!', 'Exact. Timp câștigat.', 'Bifat!', 'Rapid și bine.'],
            bad: ['Nu-i bai. Reținem și mergem mai departe.', 'Aproape. Uite varianta bună.', 'Greșeală utilă: acum știi.'],
            done: 'Gata lecția. Asta chiar se folosește.', mod: 'Zonă terminată, fără timp pierdut.' },
  ioana:  { hi: 'Luăm totul pe rând, clar și ordonat. Pasul 1: alege-mă.', map: 'Următorul punct de pe listă te așteaptă.',
            ok: ['Corect. Bifat pe listă.', 'Exact, punct cu punct.', 'Foarte ordonat gândit!', 'Corect!'],
            bad: ['Nu chiar. Hai să o luăm pe rând.', 'Aproape. Uite pasul care lipsea.', 'O notăm și revenim la ea.'],
            done: 'Încă o lecție bifată. Lista se scurtează.', mod: 'Zonă încheiată. Totul e pe listă, bifat.' },
  radu:   { hi: 'Nu cred nimic pe cuvânt, nici ce spune AI-ul. Verificăm împreună.', map: 'Să vedem dacă lecția următoare rezistă la verificare.',
            ok: ['Corect. Am verificat și eu.', 'Așa e, se confirmă.', 'Exact. Dovada e mai jos.', 'Bine gândit, nu te-ai lăsat păcălit.'],
            bad: ['Nu chiar. Bine că verificăm.', 'Aici te-a păcălit formularea.', 'Greșit, dar ai motiv să întrebi de ce.'],
            done: 'Lecție verificată de două ori. Rezistă.', mod: 'Am trecut zona fără să luăm nimic de bun fără dovezi.' },
  elena:  { hi: 'Am învățat multe la viața mea. AI-ul e doar următorul lucru. Mergem liniștit.', map: 'Fără grabă. Câte o lecție pe rând.',
            ok: ['Foarte bine!', 'Corect, exact așa.', 'Bravo, se vede că ai fost atent.', 'Așa e. Felicitări!'],
            bad: ['Nu-i nimic, așa se învață.', 'Nu chiar. Citește explicația pe îndelete.', 'Se întâmplă. Important e că acum știi.'],
            done: 'Încă un pas făcut. Bine lucrat!', mod: 'O zonă întreagă parcursă. Sunt mândră de tine.' },
  andrei: { hi: 'Încerc orice unealtă nouă. Hai să vedem ce poate și asta!', map: 'Ce descoperim azi?',
            ok: ['Da! Exact!', 'Corect! Mergem mai adânc.', 'Bravo, exploratorule!', 'Asta e! Mai departe.'],
            bad: ['Ups! Și eu am căzut în asta.', 'Nu chiar. Dar așa se explorează.', 'Greșit, dar acum știm drumul.'],
            done: 'Încă o descoperire! Ce urmează?', mod: 'Zonă explorată! Următoarea pare și mai interesantă.' }
};
const VOICE_EN = {
  ana:    { hi: 'I have a thousand questions about AI. Let\'s work them out together!', map: 'I wonder what we\'ll find out today?',
            ok: ['Aha, so that\'s how it works!', 'Correct! How interesting.', 'Exactly what I was wondering!', 'Well done, you got it!'],
            bad: ['Hmm, I\'d have said the same.', 'Not quite. Let\'s see why.', 'Good try! Here\'s the catch.'],
            done: 'One more question answered. Just a few to go!', mod: 'I\'ve learned so much! Can\'t wait for the next zone.' },
  mihai:  { hi: 'No pointless theory. I\'ll show you what helps you at work tomorrow.', map: 'Five minutes well spent. Shall we?',
            ok: ['Correct. Moving on!', 'Exactly. Time saved.', 'Ticked off!', 'Quick and right.'],
            bad: ['No worries. Note it and move on.', 'Close. Here\'s the right answer.', 'A useful mistake: now you know.'],
            done: 'Lesson done. You\'ll actually use this.', mod: 'Zone finished, no time wasted.' },
  ioana:  { hi: 'We\'ll take it one step at a time, clear and tidy. Step 1: pick me.', map: 'The next item on the list is waiting.',
            ok: ['Correct. Ticked off the list.', 'Exactly, point by point.', 'Very neatly reasoned!', 'Correct!'],
            bad: ['Not quite. Let\'s take it step by step.', 'Close. Here\'s the missing step.', 'We\'ll note it and come back to it.'],
            done: 'Another lesson ticked off. The list is getting shorter.', mod: 'Zone complete. Everything on the list, ticked.' },
  radu:   { hi: 'I don\'t take anything on trust, not even what AI says. Let\'s check together.', map: 'Let\'s see if the next lesson holds up.',
            ok: ['Correct. I checked too.', 'That\'s right, confirmed.', 'Exactly. The proof is below.', 'Well reasoned, you didn\'t get fooled.'],
            bad: ['Not quite. Good thing we\'re checking.', 'The wording tricked you here.', 'Wrong, but you have every reason to ask why.'],
            done: 'Lesson double-checked. It holds up.', mod: 'We crossed the zone without taking anything for granted.' },
  elena:  { hi: 'I\'ve learned a lot in my life. AI is just the next thing. We\'ll take it calmly.', map: 'No rush. One lesson at a time.',
            ok: ['Very good!', 'Correct, exactly right.', 'Well done, you were paying attention.', 'That\'s right. Congratulations!'],
            bad: ['Never mind, that\'s how we learn.', 'Not quite. Read the explanation slowly.', 'It happens. What matters is that you know now.'],
            done: 'One more step taken. Well done!', mod: 'A whole zone completed. I\'m proud of you.' },
  andrei: { hi: 'I try every new tool. Let\'s see what this one can do!', map: 'What shall we discover today?',
            ok: ['Yes! Exactly!', 'Correct! Let\'s go deeper.', 'Well done, explorer!', 'That\'s it! Onwards.'],
            bad: ['Oops! I fell for that one too.', 'Not quite. But that\'s how we explore.', 'Wrong, but now we know the way.'],
            done: 'Another discovery! What\'s next?', mod: 'Zone explored! The next one looks even better.' }
};
const voice = () => (EN ? VOICE_EN : VOICE)[myAvatar().id] || (EN ? VOICE_EN : VOICE).ana;
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------------- instalare ca aplicație (PWA) ---------------- */
const UA = navigator.userAgent || '';
const inApp = /FBAN|FBAV|FB_IAB|Instagram|LinkedInApp|Line\//i.test(UA);
const isIOS = /iPad|iPhone|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; });
window.addEventListener('appinstalled', () => { deferredInstall = null; track('click_instalare', 'instalata'); toast(L('Aplicația e pe ecranul tău. O găsești ca „AI Alfabet”.', 'The app is on your home screen, as “AI Alfabet”.')); document.querySelectorAll('[data-install]').forEach(b => b.remove()); });
const installBtn = cls => standalone() ? '' : `<button class="btn ghost ${cls || ''}" data-install>${I.down}${L('Instalează aplicația', 'Install the app')}</button>`;
const appUrl = () => C.APP_URL || location.href.split('#')[0];
function copyLink() {
  const url = appUrl(), ok = () => toast(L('Linkul a fost copiat.', 'Link copied.'));
  if (navigator.clipboard) navigator.clipboard.writeText(url).then(ok, () => prompt(L('Copiază linkul:', 'Copy the link:'), url)); else prompt(L('Copiază linkul:', 'Copy the link:'), url);
}
function installHelp() {
  const d = $('#ios'); let h;
  if (inApp) h = L(`<p>Acum ești în browserul din Facebook, Instagram sau LinkedIn. De aici aplicația nu se poate instala, iar progresul se poate pierde.</p>
    <ol class="steps-list"><li>Apasă pe <b>⋯</b> (sus, în colț).</li><li>Alege <b>„Deschide în browser”</b> (Chrome sau Safari).</li><li>Acolo apasă din nou <b>„Instalează aplicația”</b>.</li></ol>
    <p><button class="btn ghost small" type="button" id="iosCopy">Copiază linkul aplicației</button></p>`,
    `<p>You are in the Facebook, Instagram or LinkedIn browser. The app can't be installed from here, and your progress may be lost.</p>
    <ol class="steps-list"><li>Tap <b>⋯</b> (top corner).</li><li>Choose <b>“Open in browser”</b> (Chrome or Safari).</li><li>There, tap <b>“Install the app”</b> again.</li></ol>
    <p><button class="btn ghost small" type="button" id="iosCopy">Copy the app link</button></p>`);
  else if (isIOS) h = L(`<p>Pe iPhone și iPad, instalarea se face din Safari, în trei pași:</p>
    <ol class="steps-list"><li>Apasă butonul <b>Partajează</b> (pătratul cu săgeată în sus).</li><li>Derulează și alege <b>„Adaugă pe ecranul principal”</b>.</li><li>Apasă <b>„Adaugă”</b>. Iconița apare lângă celelalte aplicații.</li></ol>`,
    `<p>On iPhone and iPad, you install it from Safari in three steps:</p>
    <ol class="steps-list"><li>Tap the <b>Share</b> button (the square with an arrow pointing up).</li><li>Scroll and choose <b>“Add to Home Screen”</b>.</li><li>Tap <b>“Add”</b>. The icon appears next to your other apps.</li></ol>`);
  else h = L(`<p>Browserul tău nu a oferit instalarea automată. O poți face din meniu:</p>
    <ol class="steps-list"><li>Deschide meniul browserului (<b>⋮</b> sau <b>⋯</b>).</li><li>Alege <b>„Instalează aplicația”</b> sau <b>„Adaugă pe ecranul principal”</b>.</li><li>Confirmă. Iconița apare lângă celelalte aplicații.</li></ol>
    <p class="fine">Merge cel mai bine în Chrome, Edge sau Samsung Internet.</p>`,
    `<p>Your browser didn't offer automatic installation. You can do it from the menu:</p>
    <ol class="steps-list"><li>Open the browser menu (<b>⋮</b> or <b>⋯</b>).</li><li>Choose <b>“Install app”</b> or <b>“Add to Home screen”</b>.</li><li>Confirm. The icon appears next to your other apps.</li></ol>
    <p class="fine">Works best in Chrome, Edge or Samsung Internet.</p>`);
  $('#iosBody').innerHTML = h;
  const c = $('#iosCopy'); if (c) c.onclick = copyLink;
  $('#iosOk').onclick = () => d.close();
  if (d.showModal) d.showModal(); else d.setAttribute('open', '');
}
document.addEventListener('click', e => {
  if (!(e.target.closest && e.target.closest('[data-install]'))) return;
  track('click_instalare', inApp ? 'in-app' : deferredInstall ? 'automat' : isIOS ? 'ios' : 'manual');
  if (deferredInstall && !inApp) { const p = deferredInstall; deferredInstall = null; p.prompt(); if (p.userChoice) p.userChoice.catch(() => {}); return; }
  installHelp();
});
function initInApp() {
  const b = $('#inapp'); if (!b || !inApp || S.inappOff) return;
  b.hidden = false;
  b.innerHTML = `<div class="inapp-in"><p>${L('<b>Ești în browserul rețelei de socializare.</b> Ca progresul să rămână salvat, apasă <b>⋯</b> și alege „Deschide în browser”.', '<b>You are in a social media browser.</b> To keep your progress saved, tap <b>⋯</b> and choose “Open in browser”.')}</p>
    <button class="btn small" type="button" id="inCopy">${L('Copiază linkul', 'Copy link')}</button><button class="x" type="button" id="inX" aria-label="${L('Închide', 'Close')}">${I.x}</button></div>`;
  $('#inCopy').onclick = copyLink;
  $('#inX').onclick = () => { b.hidden = true; S.inappOff = true; save(); };
}
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// În browserele din Facebook/Instagram/LinkedIn, linkurile care cer fereastră nouă sunt adesea ignorate:
// acolo deschidem pagina în aceeași fereastră.
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[target="_blank"]');
  const touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  if (!a || !(inApp || touch || standalone()) || !/^https?:/i.test(a.href)) return;
  e.preventDefault(); setTimeout(() => { location.href = a.href; }, 120);
});

/* ---------------- autorul și butoanele „Urmărește” ---------------- */
const AU = C.AUTHOR || {}, BS = C.BRAND_SOCIAL || {};
const soc = (url, kind, label, loc) => url ? `<a class="soc ${kind}" href="${esc(url)}" target="_blank" rel="noopener" data-t="social:${kind}-${loc}"><i>${I[kind]}</i><span>${label}</span></a>` : '';
function authorBox(loc) {
  if (!AU.name) return '';
  const ini = AU.name.split(/\s+/).map(w => w[0]).join('').slice(0, 2);
  const links = soc(AU.facebook, 'facebook', L('Urmărește pe Facebook', 'Follow on Facebook'), loc) + soc(AU.linkedin, 'linkedin', L('Urmărește pe LinkedIn', 'Follow on LinkedIn'), loc);
  return `<aside class="author" aria-label="${L('Autorul aplicației', 'About the author')}">
    ${AU.photo ? `<img class="au-ph" src="${esc(AU.photo)}" alt="">` : `<span class="au-ph au-ini" aria-hidden="true">${esc(ini)}</span>`}
    <div class="au-t"><small>${L('Aplicație creată de', 'App created by')}</small><b>${esc(AU.name)}</b><span>${esc(L(AU.role || '', AU.role_en || AU.role || ''))}</span>
      <p>${L('Scriu despre AI pe înțelesul tuturor: instrumente noi, exemple din practică, reguli europene.', 'I write about AI in plain language: new tools, real-world examples, European rules.')}</p>
      ${links ? `<div class="socs">${links}</div>` : ''}</div></aside>`;
}
function initFooter() {
  const f = $('#footSocial'); if (!f) return;
  f.innerHTML = soc(BS.facebook, 'facebook', L('EvoTrainHub pe Facebook', 'EvoTrainHub on Facebook'), 'subsol') + soc(BS.linkedin, 'linkedin', L('EvoTrainHub pe LinkedIn', 'EvoTrainHub on LinkedIn'), 'subsol');
}

function updateStats() {
  $('#xp').textContent = S.xp;
  const alive = S.lastDay && (S.lastDay === today() || S.lastDay === (() => { const d = new Date(); d.setDate(d.getDate() - 1); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); })());
  $('#streak').textContent = alive ? S.streak : 0;
}
function setNav(r) {
  document.querySelectorAll('.nav a').forEach(a => a.setAttribute('aria-current', a.dataset.r === r ? 'page' : 'false'));
}
function confetti() {
  const box = document.createElement('div'); box.className = 'confetti';
  const cols = ['#22A55B', '#FFC23D', '#12B5A6', '#FF8A3D', '#E0457B', '#8BD346', '#1F8CC9'];
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('i');
    p.style.left = Math.random() * 100 + 'vw'; p.style.background = cols[i % cols.length];
    p.style.animationDelay = Math.random() * .5 + 's'; p.style.animationDuration = 1.2 + Math.random() * 1 + 's';
    box.appendChild(p);
  }
  document.body.appendChild(box); setTimeout(() => box.remove(), 2800);
}

/* ---------------- router ---------------- */
function go(h) { if (location.hash === h) route(); else location.hash = h; }
window.addEventListener('hashchange', route);
function route() {
  const h = location.hash.replace(/^#\/?/, '');
  const [r, arg] = h.split('/');
  overlay.innerHTML = ''; document.body.style.overflow = '';
  document.title = C.APP_NAME + ' · EvoTrainHub';
  updateStats();
  if (r === 'chestionar') { setNav(''); return renderSurvey(); }
  if (r === 'ghid') { setNav('drum'); return renderGuidePicker(); }
  if (r === 'drum') { setNav('drum'); return renderMap(); }
  if (r === 'lectie') { setNav('drum'); return openLesson(arg); }
  if (r === 'blog') { setNav('blog'); return arg ? renderPost(arg) : renderBlog(); }
  if (r === 'despre') { setNav('despre'); return renderAbout(); }
  if (r === 'confidentialitate') { setNav(''); return renderPrivacy(); }
  if (r === 'certificat') { setNav('drum'); return renderCert(); }
  setNav(''); renderHome();
}

/* ---------------- pagina de start ---------------- */
function renderHome() {
  const started = !!S.avatar;
  const orbPos = [[50, -3], [93, 25], [93, 72], [50, 100], [7, 72], [7, 25]];
  app.innerHTML = `
  <section class="hero">
    <div>
      <h1>${L('Descoperă inteligența artificială, pas cu pas.', 'Discover artificial intelligence, step by step.')}</h1>
      <p>${L('O expediție gratuită în 7 etape prin jungla tehnologiei, pentru oricine vrea să folosească AI la muncă, corect și în siguranță. Fără termeni tehnici, cu un ghid care te însoțește la fiecare pas.', 'A free, 7-stage expedition through the technology jungle, for anyone who wants to use AI at work, correctly and safely. No technical jargon, and a guide by your side at every step.')}</p>
      <div class="cta">
        <a class="btn" href="${started ? '#/drum' : '#/ghid'}"${started ? '' : ' data-t="start:acasa"'}>${started ? L('Continuă drumul', 'Continue your journey') : L('Începe gratuit', 'Start for free')}</a>
        ${installBtn()}
      </div>
      <p class="hero-note">${L('Gratuit · fără cont · 5–7 minute pe lecție', 'Free · no account · 5–7 minutes per lesson')}</p>
    </div>
    <div class="hero-scene" aria-hidden="true">
      <img class="hs-bg" src="assets/hero.webp" alt="">
      <img class="hs-icon" src="assets/app-512.png" alt="">
      <div class="hs-crew">${window.AVATARS.map((a, i) => `<span class="crew-av idle" style="--d:${i}">${avatarSVG(a)}</span>`).join('')}</div>
      ${Array.from({ length: 8 }, (_, i) => `<i class="ff" style="--i:${i};left:${6 + (i * 37) % 88}%;top:${40 + (i * 23) % 40}%"></i>`).join('')}
    </div>
  </section>
  <p class="crew-note">${L('Șase ghizi te așteaptă. Alege-l pe cel care îți seamănă și pornește prin cele 7 zone.', 'Six guides are waiting. Pick the one most like you and set off through the 7 zones.')}</p>
  <div class="facts">
    <div class="fact"><b>${L('7 module', '7 modules')}</b><span>${L('de la „ce este AI” până la AI Act', 'from “what is AI” to the AI Act')}</span></div>
    <div class="fact"><b>${L('28 de lecții', '28 lessons')}</b><span>${L('de 5–7 minute, cu simulări și exerciții', 'of 5–7 minutes, with simulations and exercises')}</span></div>
    <div class="fact"><b>${L('Certificat', 'Certificate')}</b><span>${L('de parcurgere, la final', 'of completion, at the end')}</span></div>
  </div>
  <h2 class="sec">${L('Ce vei învăța', 'What you\'ll learn')}</h2>
  <div class="mods">
    ${M.map((m, i) => `<div class="mod-card" style="--mc:${m.color}"><span class="thumb">${zoneScene(i, m.color)}<i>${I[m.icon]}</i></span><div><small>${esc(m.zone || '')}</small><b>${i + 1}. ${esc(m.title)}</b><span>${esc(m.subtitle)}</span></div></div>`).join('')}
  </div>
  ${authorBox('acasa')}
  ${ctaBox('acasa')}
  <div class="share-row"><button class="btn ghost small" id="shareApp">${L('Trimite unui coleg', 'Send to a colleague')}</button></div>`;
  $('#shareApp').onclick = shareApp;
}
const COURSES_URL = C.COURSES_URL || C.SITE_URL, CONTACT_URL = C.CONTACT_URL || C.SITE_URL;
function ctaBox(loc) {
  return `<div class="cta-box"><h3>${L('Următorul pas', 'Your next step')}</h3>
  <p>${L('Aplicația acoperă noțiunile de bază. În cursurile EvoTrainHub lucrăm pe situații din activitatea ta, cu feedback direct de la formator. Pentru instituții și companii, construim programe adaptate domeniului și nivelului echipei.', 'This app covers the fundamentals. In EvoTrainHub courses we work on situations from your own job, with direct feedback from the trainer. For public institutions and companies, we design programmes tailored to your sector and your team\'s level.')}</p>
  <div class="btns"><a class="btn" href="${esc(COURSES_URL)}" target="_blank" rel="noopener" data-t="cursuri:${loc}">${L('Descoperă cursurile AI', 'Explore AI courses')}</a>
  <a class="btn ghost" href="${esc(CONTACT_URL)}" target="_blank" rel="noopener" data-t="training:${loc}">${L('Solicită un training pentru echipă', 'Request training for your team')}</a></div></div>`;
}
function shareApp() {
  const url = C.APP_URL || location.href.split('#')[0];
  const data = { title: C.APP_NAME, text: L('Un curs gratuit și scurt despre AI, pentru începători:', 'A short, free AI course for beginners:'), url };
  if (navigator.share) { navigator.share(data).catch(() => {}); return; }
  const ok = () => toast(L('Linkul a fost copiat. Îl poți lipi într-un mesaj.', 'Link copied. You can paste it into a message.'));
  if (navigator.clipboard) navigator.clipboard.writeText(url).then(ok, () => prompt(L('Copiază linkul:', 'Copy the link:'), url));
  else prompt(L('Copiază linkul:', 'Copy the link:'), url);
}

/* ---------------- chestionar (opțional, după prima lecție) ---------------- */
const SURVEY = [
  { k: 'sector', q: 'Unde lucrezi?', o: ['Sector public', 'Sector privat', 'ONG', 'Mediul academic', 'Sunt elev sau student', 'Altă situație'] },
  { k: 'domain', q: 'În ce domeniu activezi?', o: ['Administrație publică', 'Educație', 'Sănătate', 'Financiar-contabil', 'Juridic', 'Resurse umane', 'Vânzări și marketing', 'IT și tehnologie', 'Producție și industrie', 'Alt domeniu'] },
  { k: 'level', q: 'Cât de des folosești instrumente AI (ChatGPT, Copilot, Gemini etc.)?', o: ['Niciodată', 'Am încercat de câteva ori', 'Săptămânal', 'Zilnic'] },
  { k: 'goal', q: 'Ce te interesează cel mai mult?', o: ['Să economisesc timp la muncă', 'Să înțeleg riscurile', 'Să-mi ajut echipa sau elevii', 'Sunt curios, vreau să înțeleg'] }
];
const SURVEY_EN = [
  { q: 'Where do you work?', o: ['Public sector', 'Private sector', 'NGO', 'Academia', 'I\'m a pupil or student', 'Other'] },
  { q: 'What field do you work in?', o: ['Public administration', 'Education', 'Healthcare', 'Finance and accounting', 'Legal', 'Human resources', 'Sales and marketing', 'IT and technology', 'Manufacturing and industry', 'Other field'] },
  { q: 'How often do you use AI tools (ChatGPT, Copilot, Gemini, etc.)?', o: ['Never', 'I\'ve tried a few times', 'Weekly', 'Daily'] },
  { q: 'What interests you most?', o: ['Saving time at work', 'Understanding the risks', 'Helping my team or students', 'I\'m curious, I want to understand'] }
];
function renderSurvey() {
  if (S.survey || S.surveySkip) return go('#/drum');
  const ans = {}; let i = 0;
  const draw = () => {
    const s = SURVEY[i];
    app.innerHTML = `<section class="survey">
      <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="4" aria-valuenow="${i}"><div style="width:${i / SURVEY.length * 100}%"></div></div>
      <p class="step-count" style="margin-top:22px">${L(`Întrebarea ${i + 1} din ${SURVEY.length} · opțional`, `Question ${i + 1} of ${SURVEY.length} · optional`)}</p>
      <h2>${esc(EN ? SURVEY_EN[i].q : s.q)}</h2>
      ${i === 0 ? L('<p class="why">Ai terminat prima lecție! Ne ajuți cu 4 întrebări rapide, fără nume? Durează 20 de secunde și ne ajută să facem materiale potrivite pentru oameni ca tine.</p>', '<p class="why">You\'ve finished your first lesson! Could you help us with 4 quick, anonymous questions? It takes 20 seconds and helps us create materials that suit people like you.</p>') : L('<p class="why">Alege varianta cea mai apropiată.</p>', '<p class="why">Choose the closest option.</p>')}
      <div class="choices${s.o.length > 6 ? ' two' : ''}">
        ${s.o.map((o, j) => `<button class="choice${ans[s.k] === o ? ' sel' : ''}" data-v="${esc(o)}"><span class="k">${j + 1}</span>${esc(EN ? SURVEY_EN[i].o[j] : o)}</button>`).join('')}
      </div>
      <div style="display:flex;gap:16px;flex-wrap:wrap">${i > 0 ? `<button class="link" id="back">${L('Înapoi', 'Back')}</button>` : ''}<button class="link" id="skip">${L('Sari peste și continuă drumul', 'Skip and continue')}</button></div>
    </section>`;
    app.querySelectorAll('.choice').forEach(b => b.onclick = () => {
      ans[s.k] = b.dataset.v; b.classList.add('sel');
      setTimeout(() => {
        if (i < SURVEY.length - 1) { i++; draw(); }
        else {
          send(Object.assign({ type: 'survey', source: EN ? 'ai-pas-cu-pas-en' : 'ai-pas-cu-pas' }, ans));
          S.survey = true; save(); go('#/drum'); toast(L('Mulțumim! Continuăm drumul.', 'Thank you! Let\'s carry on.'));
        }
      }, 220);
    });
    const bk = $('#back'); if (bk) bk.onclick = () => { i--; draw(); };
    $('#skip').onclick = () => { S.surveySkip = true; save(); track('chestionar_omis', 'intrebarea' + (i + 1)); go('#/drum'); };
    window.scrollTo(0, 0);
  };
  draw();
}

/* ---------------- alegerea ghidului ---------------- */
const AV = window.AVATARS;
const myAvatar = () => AV.find(a => a.id === S.avatar) || AV[0];
const AV_TAG_EN = { ana: 'Curious, asks lots of questions', mihai: 'Practical, wants to save time', ioana: 'Organised, loves clear lists', radu: 'Sceptical, double-checks everything', elena: 'Experienced, a lifelong learner', andrei: 'An explorer, tries every new tool' };
const avTag = a => EN ? (AV_TAG_EN[a.id] || a.tag) : a.tag;
function renderGuidePicker() {
  let pick = S.avatar || null;
  app.innerHTML = `<section class="picker">
    <h1>${L('Alege-ți ghidul', 'Choose your guide')}</h1>
    <p>${L('Te va însoți prin junglă, de la o lecție la alta. Îl poți schimba oricând.', 'Your guide will walk with you through the jungle, from one lesson to the next. You can change guides at any time.')}</p>
    <div class="av-grid" role="radiogroup" aria-label="${L('Ghizi', 'Guides')}">
      ${AV.map(a => `<button class="av-card${pick === a.id ? ' sel' : ''}" role="radio" aria-checked="${pick === a.id}" data-id="${a.id}" style="--ac:${a.shirt}">
        <span class="av-fig idle">${avatarSVG(a)}</span><b>${esc(a.name)}</b><small>${esc(avTag(a))}</small></button>`).join('')}
    </div>
    <p class="av-quote" id="avQ" aria-live="polite">${pick ? `<b>${esc(myAvatar().name)}:</b> ${L('„', '“')}${esc(voice().hi)}${L('”', '”')}` : L('Atinge un ghid ca să afli cum vorbește.', 'Tap a guide to hear how they talk.')}</p>
    <button class="btn" id="avGo" ${pick ? '' : 'disabled'}>${L('Pornim la drum', 'Let\'s set off')}</button>
  </section>`;
  app.querySelectorAll('.av-card').forEach(b => b.onclick = () => {
    pick = b.dataset.id;
    app.querySelectorAll('.av-card').forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-checked', x === b); });
    $('#avGo').disabled = false;
    const a = AV.find(x => x.id === pick), V = (EN ? VOICE_EN : VOICE)[a.id]; $('#avQ').innerHTML = `<b>${esc(a.name)}:</b> ${L('„', '“')}${esc(V.hi)}”`;
    if (!EN) say(V.hi, 0, a.id);
  });
  $('#avGo').onclick = () => {
    const first = !S.avatar;
    S.avatar = pick; save();
    if (first) track('ghid_ales', pick);
    // cine abia începe intră direct în prima lecție
    go(Object.keys(S.done).length ? '#/drum' : '#/lectie/' + ALL[0].id);
  };
  window.scrollTo(0, 0);
}

/* ---------------- harta ---------------- */
const OFFS = [0, .7, 1, .7, 0, -.7, -1, -.7];
const CTREE = (c) => `<svg viewBox="0 0 120 190" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g stroke="${c}" stroke-opacity=".55" stroke-width="2.4">
    <path d="M60 186 V108" stroke-width="4"/><path d="M34 186 H86" stroke-opacity=".3"/>
    <path d="M60 140 H30 V98"/><path d="M60 122 H92 V84"/><path d="M60 108 V62"/>
    <path d="M30 98 L18 86 V62"/><path d="M30 98 H44 V72"/><path d="M92 84 H104 V54"/><path d="M92 84 L78 70 V50"/>
    <path d="M60 62 L48 50 V30"/><path d="M60 62 L72 50 V20"/>
  </g>
  <g stroke="#fff" stroke-width="2">
    <circle cx="18" cy="60" r="6" fill="${c}"/><circle cx="44" cy="70" r="5" fill="#8BD346"/><circle cx="104" cy="52" r="6" fill="${c}"/>
    <circle cx="78" cy="48" r="5" fill="#12B5A6"/><circle cx="48" cy="28" r="5" fill="#FFC23D"/><circle cx="72" cy="18" r="7" fill="${c}"/>
  </g>
  <g fill="${c}" fill-opacity=".45"><circle cx="60" cy="140" r="3"/><circle cx="60" cy="122" r="3"/><circle cx="30" cy="98" r="3"/><circle cx="92" cy="84" r="3"/><circle cx="60" cy="62" r="3"/></g>
</svg>`;

/* Decorul fiecărei zone: ilustrațiile din assets/zone-1.webp ... zone-7.webp */
function zoneScene(mi) { return `<img src="assets/zone-${mi + 1}.webp" alt="" loading="lazy" decoding="async">`; }

const LEAF = '<svg viewBox="0 0 100 140" aria-hidden="true"><path d="M50 138 C6 112 -6 56 50 4 C106 56 94 112 50 138Z" fill="currentColor"/><g fill="none" stroke="rgba(255,255,255,.35)" stroke-width="3" stroke-linecap="round"><path d="M50 130 V22"/><path d="M50 104 L24 84 M50 104 L76 84 M50 78 L22 56 M50 78 L78 56 M50 52 L32 36 M50 52 L68 36"/></g></svg>';
function renderMap() {
  if (!S.avatar) return go('#/ghid');
  const doneN = ALL.filter(l => S.done[l.id]).length;
  const cur = ALL.findIndex(l => !S.done[l.id]);
  const me = myAvatar();
  let html = `<div class="map-head"><div><h1>${L('Drumul tău prin jungla tehnologică', 'Your path through the technology jungle')}</h1><p>${doneN === 0 ? L(`${esc(me.name)} te așteaptă la prima lecție.`, `${esc(me.name)} is waiting for you at the first lesson.`) : doneN === ALL.length ? L('Ai străbătut toată jungla. Felicitări!', 'You\'ve crossed the whole jungle. Congratulations!') : `${L('„', '“')}${esc(voice().map)}”`}</p>
      <p class="save-note">${L('Progresul se salvează în acest browser. Ca să continui de unde ai rămas, revino de pe același dispozitiv și din același browser.', 'Your progress is saved in this browser. To pick up where you left off, come back on the same device and in the same browser.')}</p>
      <div class="map-tools"><button class="link small" id="chg">${L('Schimbă ghidul', 'Change guide')}</button>${sndBtn()}${installBtn('small')}</div></div>
    <div class="overall"><small>${L(`${doneN} din ${ALL.length} lecții`, `${doneN} of ${ALL.length} lessons`)}</small><div class="bar"><div style="width:${doneN / ALL.length * 100}%"></div></div></div></div>
    <div class="path" id="path"><svg class="trail" id="trail" aria-hidden="true"></svg>`;
  M.forEach((m, mi) => {
    const mDone = m.lessons.filter(l => S.done[l.id]).length;
    const firstIdx = ALL.findIndex(l => l.mi === mi);
    const unitLocked = !isUnlocked(ALL[firstIdx]);
    html += `<section class="unit biome b${mi}${unitLocked ? ' locked' : ''}" style="--mc:${m.color}" aria-label="${L('Modulul', 'Module')} ${mi + 1}: ${esc(m.title)}">
      <div class="biome-bg" aria-hidden="true"><span class="bb-img" style="background-image:url(assets/path-${mi + 1}.webp)"></span>${unitLocked ? '' : Array.from({ length: 6 }, (_, k) => `<i class="ff" style="--i:${k};left:${6 + (k * 41) % 88}%;top:${22 + (k * 29) % 70}%"></i>`).join('')}</div>
      <div class="deco deco-l">${CTREE(m.color)}</div><div class="deco deco-r">${CTREE(m.color)}</div>
      <div class="scene" aria-hidden="true">${zoneScene(mi, m.color)}</div>
      <div class="unit-banner"><i>${I[m.icon]}</i><div class="t"><small>${L('Modulul', 'Module')} ${mi + 1}: ${esc(m.zone || '')}</small><b>${esc(m.title)}</b></div><span class="p">${mDone}/${m.lessons.length}</span></div>
      <div class="nodes">`;
    m.lessons.forEach(l0 => {
      const l = byId(l0.id);
      const st = S.done[l.id] ? 'done' : l.idx === cur ? 'current' : isUnlocked(l) ? 'open' : 'locked';
      const icon = st === 'done' ? I.star : st === 'locked' ? I.lock : I.play;
      const k = OFFS[l.idx % OFFS.length];
      html += `<div class="node-wrap ${st}" style="--x:calc(${k} * min(100px, 21vw))">
        ${st === 'current' ? `<span class="start-tip">${doneN === 0 ? L('Începe aici', 'Start here') : L('Continuă', 'Continue')}</span>` : ''}
        <button class="node ${st}" data-id="${l.id}" aria-label="${L('Lecția', 'Lesson')} ${l.li + 1}: ${esc(l.title)}${st === 'done' ? L(', terminată', ', completed') : st === 'locked' ? L(', blocată', ', locked') : ''}">${icon}</button>
        <span class="node-label">${esc(l.title)}</span></div>`;
    });
    html += `</div></section>`;
  });
  const fin = allDone();
  html += `<div class="trophy"><button class="node ${fin ? 'gold' : 'locked'}" id="trophy" aria-label="${L('Certificat', 'Certificate')}${fin ? '' : L(', blocat', ', locked')}">${I.trophy}</button>
    <p class="node-label">${fin ? L('Descarcă certificatul', 'Download your certificate') : L('Certificatul te așteaptă la capătul junglei', 'Your certificate awaits at the end of the jungle')}</p></div>
    <div class="map-av idle" id="mapAv" aria-hidden="true">${avatarSVG(me)}</div></div>`;
  app.innerHTML = html;

  app.querySelectorAll('.node[data-id]').forEach(b => b.onclick = () => {
    const l = byId(b.dataset.id);
    if (!isUnlocked(l)) return toast(L('Termină întâi lecția anterioară.', 'Finish the previous lesson first.'));
    if (needsEmail(l)) return openGate(l.id);
    go('#/lectie/' + l.id);
  });
  $('#trophy').onclick = () => fin ? go('#/certificat') : toast(L('Termină toate lecțiile ca să deblochezi certificatul.', 'Finish all the lessons to unlock your certificate.'));
  $('#chg').onclick = () => go('#/ghid');

  const target = fin ? $('#trophy') : app.querySelector(`.node[data-id="${ALL[cur].id}"]`);
  const fromNode = S.walkFrom ? app.querySelector(`.node[data-id="${S.walkFrom}"]`) : null;
  S.walkFrom = null; save();
  requestAnimationFrame(() => {
    drawTrail(cur < 0 ? ALL.length : cur);
    placeAvatar(fromNode || target, false);
    if (fromNode && fromNode !== target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => placeAvatar(target, true), 450);
    } else if (doneN > 0) setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
  });
  if (moduleDone(0) && !S.email && !S.gatePrompted) { S.gatePrompted = true; save(); setTimeout(() => openGate(null), 2200); }
}
function nodeCenter(n, pr) { const r = n.getBoundingClientRect(); return { x: r.left - pr.left + r.width / 2, y: r.top - pr.top + r.height / 2, b: r.bottom - pr.top }; }
function drawTrail(curIdx) {
  const path = $('#path'), svg = $('#trail'); if (!path || !svg) return;
  const pr = path.getBoundingClientRect();
  const nodes = [...path.querySelectorAll('.node')];
  const pts = nodes.map(n => nodeCenter(n, pr));
  const seg = (arr) => arr.reduce((d, p, i) => i === 0 ? `M${p.x} ${p.y}` : (() => { const a = arr[i - 1], my = (a.y + p.y) / 2; return d + ` C${a.x} ${my} ${p.x} ${my} ${p.x} ${p.y}`; })(), '');
  svg.setAttribute('width', pr.width); svg.setAttribute('height', path.offsetHeight);
  svg.setAttribute('viewBox', `0 0 ${pr.width} ${path.offsetHeight}`);
  svg.innerHTML = `<path class="t-base" d="${seg(pts)}"/>${curIdx > 0 ? `<path class="t-done" d="${seg(pts.slice(0, curIdx + 1))}"/>` : ''}`;
}
let walkT;
function placeAvatar(node, animate) {
  const path = $('#path'), av = $('#mapAv'); if (!path || !av || !node) return;
  const pr = path.getBoundingClientRect(), c = nodeCenter(node, pr);
  const side = c.x > pr.width / 2 ? -1 : 1;
  const x = c.x + side * 66 - 27, y = c.b - 84;
  const prevX = parseFloat(av.dataset.x || x);
  av.dataset.x = x;
  if (!animate) { av.style.transition = 'none'; av.style.transform = `translate(${x}px,${y}px)`; av.offsetHeight; av.style.transition = ''; return; }
  av.classList.remove('idle'); av.classList.add('walking');
  av.classList.toggle('face-left', x < prevX);
  av.style.transform = `translate(${x}px,${y}px)`;
  clearTimeout(walkT);
  walkT = setTimeout(() => { av.classList.remove('walking'); av.classList.add('idle', 'cheer'); setTimeout(() => av.classList.remove('cheer'), 1300); }, 1700);
}
let rzT;
window.addEventListener('resize', () => {
  clearTimeout(rzT);
  rzT = setTimeout(() => {
    if (!$('#path')) return;
    const cur = ALL.findIndex(l => !S.done[l.id]);
    drawTrail(cur < 0 ? ALL.length : cur);
    placeAvatar(allDone() ? $('#trophy') : app.querySelector(`.node[data-id="${ALL[cur].id}"]`), false);
  }, 150);
});

/* ---------------- poarta de e-mail ---------------- */
let pendingLesson = null;
function openGate(lessonId) {
  pendingLesson = lessonId;
  const d = $('#gate');
  $('#gEmail').value = ''; $('#gMkt').checked = false; $('#gErr').textContent = '';
  d.showModal(); setTimeout(() => $('#gEmail').focus(), 50);
}
function initGate() {
  $('#gLater').onclick = () => { $('#gate').close(); if (pendingLesson) go('#/lectie/' + pendingLesson); };
  $('#gPriv').onclick = () => $('#gate').close();
  $('#gForm').onsubmit = e => {
    e.preventDefault();
    const email = $('#gEmail').value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { $('#gErr').textContent = L('Verifică adresa de e-mail. Pare incompletă.', 'Please check the e-mail address. It looks incomplete.'); return; }
    const mkt = $('#gMkt').checked;
    const btn = $('#gForm').querySelector('button[type=submit]');
    btn.disabled = true; btn.textContent = L('Se trimite…', 'Sending…'); $('#gErr').textContent = '';
    sendConfirmed({ type: 'email', email, marketing: mkt, consentText: mkt ? $('#gMktTxt').textContent.trim() : '', source: EN ? 'ai-pas-cu-pas-en' : 'ai-pas-cu-pas', lang: LANG, hp: $('#gHp').value }).then(ok => {
      btn.disabled = false; btn.textContent = L('Trimite-mi linkul', 'Send me the link');
      if (!ok) { $('#gErr').textContent = L('Nu am putut înregistra adresa. Verifică conexiunea la internet și încearcă din nou.', 'We couldn\'t save your address. Check your internet connection and try again.'); return; }
      S.email = true; S.emailAddr = email; if (mkt) S.mkt = true; save(); $('#gate').close();
      toast(L('Gata! Îți trimitem linkul pe e-mail.', 'Done! We\'re sending you the link by e-mail.'));
      if (pendingLesson) go('#/lectie/' + pendingLesson); else route();
    });
  };
}

/* ---------------- vizualuri din ecranele „Descoperă” ---------------- */
function visualHTML(v) {
  if (!v) return '';
  if (v.type === 'reveal') {
    if (v.layout === 'rings') {
      const n = v.items.length;
      return `<div class="vis rings-wrap"><div class="rings">${v.items.map((it, i) => `<button class="ring" data-i="${i}" style="--i:${i};--n:${n}"><span>${esc(it.label)}</span></button>`).join('')}</div>
        <div class="reveal-out" aria-live="polite"><p class="muted">${L('Atinge un cerc.', 'Tap a circle.')}</p></div></div>`;
    }
    return `<div class="vis reveal ${v.layout || 'grid'}">${v.items.map((it, i) => {
      const m = /^(\d{1,2}:\d{2}) · (.*)$/.exec(it.label || '');
      return `<button class="tile" data-i="${i}">${it.icon ? `<span class="ic">${it.icon}</span>` : ''}${m ? `<span class="time">${m[1]}</span><span class="lb">${esc(m[2])}</span>` : `<span class="lb">${esc(it.label)}</span>`}</button>`;
    }).join('')}</div><div class="reveal-out" aria-live="polite"><p class="muted">${L('Atinge un element.', 'Tap an item.')}</p></div>`;
  }
  if (v.type === 'nextword') {
    return `<div class="vis nextword"><div class="nw-sent" aria-live="polite"><span class="nw-txt">${esc(v.start)}</span><span class="caret"></span></div>
      <p class="nw-q">${L('Ce cuvânt urmează? Alege una dintre variantele modelului:', 'What comes next? Pick one of the model\'s options:')}</p><div class="nw-opts"></div>${v.note ? `<small class="note">${esc(v.note)}</small>` : ''}</div>`;
  }
  if (v.type === 'tokens') {
    return `<div class="vis tokens"><label class="field"><span>${L('Scrie o frază și vezi cum o „taie” modelul', 'Type a sentence and see how the model “cuts” it up')}</span><input type="text" class="tk-in" maxlength="140" value="${esc(v.text)}"></label>
      <div class="tk-out" aria-live="polite"></div><p class="tk-count"></p>${v.note ? `<small class="note">${esc(v.note)}</small>` : ''}</div>`;
  }
  if (v.type === 'compare') {
    const col = (c, cls) => `<div class="cmp ${cls}"><div class="cmp-h"><span class="ic">${c.icon || ''}</span>${esc(c.title)}</div><ul>${c.lines.map((l, i) => `<li style="--d:${i}">${esc(l)}</li>`).join('')}</ul></div>`;
    return `<div class="vis compare">${col(v.left, 'l')}<div class="vs">vs</div>${col(v.right, 'r')}</div>`;
  }
  if (v.type === 'steps') {
    return `<div class="vis steps${v.cycle ? ' cycle' : ''}"><div class="st-row">${v.items.map((it, i) => `<div class="st" data-i="${i}"><span class="ic">${it.icon}</span><span class="lb">${esc(it.label)}</span></div>${i < v.items.length - 1 ? '<span class="arr">›</span>' : v.cycle ? '<span class="arr loop">↺</span>' : ''}`).join('')}</div>
      <div class="reveal-out" aria-live="polite"><p class="muted">${L('Apasă „Pasul următor”.', 'Tap “Next step”.')}</p></div><button class="btn small ghost" type="button" id="stNext">${L('Pasul următor', 'Next step')}</button></div>`;
  }
  if (v.type === 'slider') {
    return `<div class="vis slider"><label for="sl"><b>${esc(v.label)}</b></label>
      <input type="range" id="sl" min="0" max="${v.stops.length - 1}" step="1" value="0">
      <div class="sl-ticks">${v.stops.map(s => `<span>${esc(s.label)}</span>`).join('')}</div>
      <div class="meter"><div class="meter-f" id="slBar"></div><span id="slVal"></span></div>
      <p id="slCap" aria-live="polite"></p>${v.note ? `<small class="note">${esc(v.note)}</small>` : ''}</div>`;
  }
  if (v.type === 'toggle') {
    return `<div class="vis toggle">${v.q ? `<p><b>${esc(v.q)}</b></p>` : ''}<div class="seg" role="group">${v.options.map((o, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}">${esc(o.label)}</button>`).join('')}</div>
      <div class="tg-out" aria-live="polite"></div>${v.note ? `<small class="note">${esc(v.note)}</small>` : ''}</div>`;
  }
  return '';
}
function wireVisual(v, root) {
  if (!v) return;
  const out = root.querySelector('.reveal-out');
  if (v.type === 'reveal') {
    root.querySelectorAll(v.layout === 'rings' ? '.ring' : '.tile').forEach(b => b.onclick = () => {
      root.querySelectorAll('.ring,.tile').forEach(x => x.classList.remove('on'));
      b.classList.add('on', 'seen');
      const it = v.items[+b.dataset.i];
      out.innerHTML = `<p class="pop"><b>${it.icon ? it.icon + ' ' : ''}${esc(it.label.replace(/^(\d{1,2}:\d{2}) · /, '$1, '))}</b><br>${esc(it.text)}</p>`;
    });
  }
  if (v.type === 'steps') {
    let k = -1;
    root.querySelector('#stNext').onclick = () => {
      k = (k + 1) % v.items.length;
      root.querySelectorAll('.st').forEach((x, i) => { x.classList.toggle('on', i === k); if (i <= k) x.classList.add('seen'); });
      const it = v.items[k];
      out.innerHTML = `<p class="pop"><b>${it.icon} ${k + 1}. ${esc(it.label)}</b><br>${esc(it.text)}</p>`;
      root.querySelector('#stNext').textContent = k === v.items.length - 1 ? (v.cycle ? L('Încă o tură', 'Another round') : L('De la capăt', 'Start over')) : L('Pasul următor', 'Next step');
    };
  }
  if (v.type === 'nextword') {
    let k = 0; const txt = root.querySelector('.nw-txt'), box = root.querySelector('.nw-opts'), q = root.querySelector('.nw-q');
    const showOpts = () => {
      if (k >= v.steps.length) {
        txt.textContent += v.end || '';
        q.textContent = L('Fraza e gata. Așa construiește un chatbot orice răspuns, cuvânt cu cuvânt.', 'The sentence is done. This is how a chatbot builds every answer, word by word.');
        box.innerHTML = `<button type="button" class="btn small ghost nw-reset">${L('Încă o dată', 'Once more')}</button>`;
        box.querySelector('.nw-reset').onclick = () => { k = 0; txt.textContent = v.start; q.textContent = L('Ce cuvânt urmează? Alege una dintre variantele modelului:', 'What comes next? Pick one of the model\'s options:'); showOpts(); };
        return;
      }
      box.innerHTML = v.steps[k].map(o => `<button type="button" class="nw-opt" data-w="${esc(o.w)}"><span class="nw-bar" style="width:${o.p}%"></span><span class="nw-w">${esc(o.w)}</span><span class="nw-p">${o.p}%</span></button>`).join('');
      box.querySelectorAll('.nw-opt').forEach(b => b.onclick = () => { txt.textContent += ' ' + b.dataset.w; k++; showOpts(); });
    };
    showOpts();
  }
  if (v.type === 'tokens') {
    const inp = root.querySelector('.tk-in'), out = root.querySelector('.tk-out'), cnt = root.querySelector('.tk-count');
    const cut = str => {
      const parts = str.match(/\s*[^\s.,!?;:„”"()]+|\s*[.,!?;:„”"()]/g) || [];
      const toks = [];
      parts.forEach(p => {
        const lead = p.match(/^\s*/)[0], w = p.slice(lead.length);
        const size = /[ăâîșțşţĂÂÎȘȚ]/.test(w) ? 3 : 5;
        if (w.length <= size + 1) { toks.push(lead + w); return; }
        for (let i = 0; i < w.length; i += size) toks.push((i === 0 ? lead : '') + w.slice(i, i + size));
      });
      return toks;
    };
    const upd = () => {
      const t = cut(inp.value);
      out.innerHTML = t.map((x, i) => `<span class="tk c${i % 5}">${esc(x.replace(/ /g, '\u00a0'))}</span>`).join('');
      const words = (inp.value.match(/[^\s]+/g) || []).length;
      cnt.textContent = L(`${words} ${words === 1 ? 'cuvânt' : 'cuvinte'}, ${t.length} tokeni`, `${words} ${words === 1 ? 'word' : 'words'}, ${t.length} tokens`);
    };
    inp.oninput = upd; upd();
  }
  if (v.type === 'slider') {
    const sl = root.querySelector('#sl');
    const upd = () => { const s = v.stops[+sl.value]; root.querySelector('#slBar').style.width = s.bar + '%'; root.querySelector('#slBar').style.setProperty('--p', s.bar); root.querySelector('#slVal').textContent = (v.barLabel || L('Precizie', 'Accuracy')) + ': ' + s.bar + '%'; root.querySelector('#slCap').textContent = s.caption; };
    sl.oninput = upd; upd();
  }
  if (v.type === 'toggle') {
    const o = root.querySelector('.tg-out');
    let typer;
    const show = i => {
      const op = v.options[i];
      root.querySelectorAll('.seg button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
      clearInterval(typer);
      if (op.output) {
        o.innerHTML = `<div class="chat"><div class="msg me">${esc(op.input)}</div><div class="msg ai"><span id="typed"></span><span class="caret"></span></div></div>`;
        const el = o.querySelector('#typed'); let n = 0; const txt = op.output;
        const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) { el.textContent = txt; return; }
        typer = setInterval(() => { n += 2; el.textContent = txt.slice(0, n); if (n >= txt.length) clearInterval(typer); }, 22);
      } else {
        o.innerHTML = `<div class="meter big"><div class="meter-f" style="width:${op.bar}%;--p:${op.bar}"></div><span>${esc(op.barLabel || '')}: ${op.bar}%</span></div><p>${esc(op.caption)}</p>`;
      }
    };
    root.querySelectorAll('.seg button').forEach(b => b.onclick = () => show(+b.dataset.i));
    show(0);
  }
}

/* ---------------- lecția ---------------- */
const PHASE = t => t === 'info' ? 0 : t === 'recap' ? 2 : 1;
const KINDS = EN ? { mcq: 'Choose the answer', tf: 'Fact or myth?', order: 'Put in order', match: 'Match the pairs', spot: 'Find it in the text', sort: 'Sort', flip: 'Flip the cards' }
  : { mcq: 'Alege răspunsul', tf: 'Adevăr sau mit?', order: 'Pune în ordine', match: 'Potrivește perechile', spot: 'Găsește în text', sort: 'Sortează', flip: 'Întoarce cartonașele' };
function openLesson(id) {
  const Lz = byId(id);
  if (!Lz) return go('#/drum');
  if (!S.avatar) return go('#/ghid');
  if (!isUnlocked(Lz)) { go('#/drum'); return toast(EN ? 'Finish the previous lesson first.' : 'Termină întâi lecția anterioară.'); }
  if (needsEmail(Lz)) { go('#/drum'); return setTimeout(() => openGate(Lz.id), 50); }
  if (!S.opened) S.opened = {};
  if (!S.opened[Lz.id] && !S.done[Lz.id]) { S.opened[Lz.id] = true; save(); track('lectie_inceputa', Lz.id); }
  if (!app.querySelector('.path')) renderMap();
  document.body.style.overflow = 'hidden'; $('#toast').classList.remove('show');
  const me = myAvatar();
  const hasRecap = Lz.steps.some(s => s.t === 'recap');

  const queue = Lz.steps.map(s => ({ s, tries: 0 }));
  let pos = 0, mistakes = 0, firstTry = 0, graded = 0;
  let sel = null, checked = false, orderAns = [], matchLeft = null, matchDone = 0, matchErr = false, spotSel = new Set(), flipped = new Set();

  overlay.innerHTML = `<div class="lesson" role="dialog" aria-modal="true" aria-label="${esc(Lz.title)}" style="--mc:${Lz.m.color};--zi:url(assets/zone-${Lz.mi + 1}.webp)">
    <div class="l-top"><button class="x" id="lx" aria-label="${L('Închide lecția', 'Close lesson')}">${I.x}</button><div class="bar"><div id="lbar" style="width:0"></div></div>${sndBtn()}</div>
    <div class="phases" id="phases">${(EN ? ['Discover', 'Practise', 'In short'] : ['Descoperă', 'Exersează', 'Pe scurt']).map((p, i) => (i === 2 && !hasRecap) ? '' : `<span data-p="${i}">${p}</span>`).join('')}</div>
    <div class="l-body" id="lbody"></div>
    <div class="l-foot" id="lfoot"></div></div>`;
  $('#lx').onclick = () => { if (pos === 0 || confirm(L('Ieși din lecție? Vei relua lecția de la început.', 'Leave the lesson? You\'ll start it again from the beginning.'))) go('#/drum'); };
  const body = $('#lbody'), foot = $('#lfoot');

  function footer(state, fb, label) {
    foot.className = 'l-foot' + (state === 'good' ? ' good' : state === 'bad' ? ' bad' : '');
    const left = fb ? `<div class="fb" role="status"><b>${state === 'good' ? I.check : I.x}${esc(fb.title)}</b>${fb.text ? `<p>${fb.text}</p>` : ''}</div>` : `<div class="fb">${label && label.hint ? `<p>${label.hint}</p>` : ''}</div>`;
    const txt = state === 'check' ? L('Verifică', 'Check') : (label && label.text) || L('Continuă', 'Continue');
    const cls = state === 'good' ? 'ok' : state === 'bad' ? 'bad' : '';
    foot.innerHTML = `<div class="in">${left}<button class="btn ${cls}" id="lgo">${txt}</button></div>`;
    $('#lgo').disabled = state === 'check' ? !canCheck() : (state === 'wait');
    $('#lgo').onclick = state === 'check' ? check : next;
    const one = state === 'check' && queue[pos] && (queue[pos].s.t === 'mcq' || queue[pos].s.t === 'tf');
    $('#lgo').hidden = one;
    if (one) foot.querySelector('.fb').innerHTML = `<p class="tap-hint">${L('Atinge răspunsul tău.', 'Tap your answer.')}</p>`;
  }
  function canCheck() {
    const st = queue[pos].s;
    if (st.t === 'mcq' || st.t === 'tf') return sel !== null;
    if (st.t === 'order') return orderAns.length === st.items.length;
    if (st.t === 'spot') return spotSel.size > 0;
    return true;
  }
  function refreshBtn() { const b = $('#lgo'); if (b && !checked && foot.dataset.mode === 'check') b.disabled = !canCheck(); }

  function draw() {
    const st = queue[pos].s;
    sel = null; checked = false; orderAns = []; matchLeft = null; matchDone = 0; matchErr = false; spotSel = new Set(); flipped = new Set();
    $('#lbar').style.width = (pos / queue.length * 100) + '%';
    const ph = PHASE(st.t);
    $('#phases').querySelectorAll('span').forEach(s => { const p = +s.dataset.p; s.className = p < ph ? 'past' : p === ph ? 'now' : ''; });
    let h = `<div class="l-in">`;
    if (st.t !== 'info' && st.t !== 'recap') h += `<p class="kind">${KINDS[st.t]}${queue[pos].tries ? `<span class="again">${L('A doua încercare', 'Second try')}</span>` : ''}</p>`;
    if (st.t === 'info') {
      if (st.guide && !EN) say(st.guide, 250);
      if (st.guide) h += `<div class="guide"><span class="g-av">${avatarSVG(me, { head: true })}</span><p><b>${esc(me.name)}:</b> ${esc(st.guide)}</p></div>`;
      h += `<h2>${esc(st.title)}</h2><div class="info-card">${st.body}</div>${visualHTML(st.visual)}`;
    } else if (st.t === 'recap') {
      h += `<div class="recap"><span class="r-av idle">${avatarSVG(me)}</span><div><h2>${L('Pe scurt', 'In short')}</h2><ul>${st.points.map((p, i) => `<li style="--d:${i}">${I.check}<span>${esc(p)}</span></li>`).join('')}</ul></div></div>`;
    } else if (st.t === 'mcq') {
      h += `<h2>${esc(st.q)}</h2>`;
      if (st.context) h += `<div class="ctx"><small>${esc(st.context.label)}</small><p>${esc(st.context.text)}</p></div>`;
      h += `<div class="choices">${st.options.map((o, i) => `<button class="choice" data-i="${i}"><span class="k">${i + 1}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
    } else if (st.t === 'tf') {
      h += `<h2>${esc(st.q)}</h2><div class="tf"><button class="choice" data-i="1">${I.thumb}${L('Adevărat', 'Fact')}</button><button class="choice" data-i="0">${I.no}${L('Mit', 'Myth')}</button></div>`;
    } else if (st.t === 'order') {
      const items = shuffle(st.items.map((t, i) => ({ t, i })));
      h += `<h2>${esc(st.q)}</h2><div class="answer-line" id="oline"></div><div class="bank">${items.map(o => `<button class="chip" data-i="${o.i}">${esc(o.t)}</button>`).join('')}</div>`;
    } else if (st.t === 'match') {
      const L1 = shuffle(st.pairs.map((p, i) => ({ t: p[0], i }))), R1 = shuffle(st.pairs.map((p, i) => ({ t: p[1], i })));
      h += `<h2>${esc(st.q)}</h2><div class="match"><div class="col">${L1.map(o => `<button class="chip" data-side="l" data-i="${o.i}">${esc(o.t)}</button>`).join('')}</div>
        <div class="col">${R1.map(o => `<button class="chip" data-side="r" data-i="${o.i}">${esc(o.t)}</button>`).join('')}</div></div>`;
    } else if (st.t === 'spot') {
      let k = 0;
      h += `<h2>${esc(st.q)}</h2><p class="story">${st.segments.map(sg => typeof sg === 'string' ? esc(sg) : `<button class="phrase" data-k="${k++}">${esc(sg.p)}</button>`).join('')}</p>`;
    } else if (st.t === 'sort') {
      h += `<h2>${esc(st.q)}</h2><div class="sort"><div class="sort-card" id="sCard" aria-live="polite"></div><p class="sort-count" id="sCount"></p>
        <div class="buckets${st.buckets.length > 2 ? ' four' : ''}">${st.buckets.map((b, i) => `<button class="bucket" data-b="${i}"><span>${esc(b)}</span><span class="cnt" id="bc${i}">0</span></button>`).join('')}</div></div>`;
    } else if (st.t === 'flip') {
      h += `<h2>${esc(st.q)}</h2><div class="flips">${st.cards.map((c, i) => `<button class="flip" data-i="${i}" aria-label="${esc(c.front)}. ${L('Atinge ca să întorci.', 'Tap to flip.')}"><span class="fi"><span class="ff">${esc(c.front)}</span><span class="fb2 ${c.tag === 'Mit' || c.tag === 'Myth' ? 'myth' : 'fact'}"><b>${esc(c.tag)}</b>${esc(c.back)}</span></span></button>`).join('')}</div>`;
    }
    body.innerHTML = h + '</div>'; body.scrollTop = 0;

    if (st.t === 'info') { foot.dataset.mode = 'info'; footer('info'); wireVisual(st.visual, body); return; }
    if (st.t === 'recap') { foot.dataset.mode = 'info'; footer('info', null, { text: L('Termină lecția', 'Finish the lesson') }); return; }
    if (st.t === 'flip') {
      foot.dataset.mode = 'wait'; footer('wait', null, { hint: L('Atinge fiecare cartonaș ca să vezi răspunsul.', 'Tap each card to see the answer.') });
      body.querySelectorAll('.flip').forEach(b => b.onclick = () => {
        b.classList.add('on'); flipped.add(b.dataset.i);
        if (flipped.size === st.cards.length) { foot.dataset.mode = 'info'; footer('good', { title: L('Le-ai întors pe toate!', 'You\'ve flipped them all!'), text: '' }); }
      });
      return;
    }
    if (st.t === 'match') {
      foot.dataset.mode = 'wait'; footer('wait', null, { hint: L('Atinge un element din stânga, apoi perechea lui din dreapta.', 'Tap an item on the left, then its match on the right.') });
      body.querySelectorAll('.match .chip').forEach(b => b.onclick = () => {
        if (b.dataset.side === 'l') { body.querySelectorAll('[data-side="l"]').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); matchLeft = b; return; }
        if (!matchLeft) { b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 350); return; }
        if (matchLeft.dataset.i === b.dataset.i) {
          matchLeft.classList.remove('sel'); matchLeft.classList.add('good'); b.classList.add('good'); matchLeft = null; matchDone++; SFX.pop();
          if (matchDone === st.pairs.length) {
            checked = true; graded++; if (!matchErr && !queue[pos].tries) firstTry++;
            foot.dataset.mode = 'info'; footer('good', { title: matchErr ? L('Gata, toate perechile!', 'Done, all pairs matched!') : L('Perfect!', 'Perfect!'), text: esc(st.explain || '') });
          }
        } else {
          matchErr = true; mistakes++; SFX.bad();
          const a = matchLeft; [a, b].forEach(x => x.classList.add('wrong'));
          setTimeout(() => [a, b].forEach(x => x.classList.remove('wrong')), 400);
        }
      });
      return;
    }
    if (st.t === 'sort') {
      foot.dataset.mode = 'wait'; footer('wait', null, { hint: L('Alege categoria pentru fiecare cartonaș.', 'Choose the category for each card.') });
      const items = shuffle(st.items); let k = 0, errs = 0; const cnt = st.buckets.map(() => 0);
      const showCard = () => {
        $('#sCard').className = 'sort-card pop'; $('#sCard').textContent = items[k].text;
        $('#sCount').textContent = L(`${k + 1} din ${items.length}`, `${k + 1} of ${items.length}`);
      };
      showCard();
      body.querySelectorAll('.bucket').forEach(b => b.onclick = () => {
        if (k >= items.length || b.disabled) return;
        const it = items[k], ok = +b.dataset.b === it.b;
        const card = $('#sCard');
        if (ok) { cnt[it.b]++; $('#bc' + it.b).textContent = cnt[it.b]; card.className = 'sort-card good'; SFX.pop(); }
        else { errs++; mistakes++; SFX.bad(); cnt[it.b]++; $('#bc' + it.b).textContent = cnt[it.b]; card.className = 'sort-card wrong'; card.innerHTML = `${esc(it.text)}<small>${L('Locul corect', 'Correct place')}: ${esc(st.buckets[it.b])}</small>`; }
        body.querySelectorAll('.bucket').forEach(x => x.disabled = true);
        setTimeout(() => {
          body.querySelectorAll('.bucket').forEach(x => x.disabled = false);
          k++;
          if (k < items.length) showCard();
          else {
            checked = true; graded++; if (!errs && !queue[pos].tries) firstTry++;
            card.className = 'sort-card done'; card.textContent = errs ? L(`Gata! ${items.length - errs} din ${items.length} din prima.`, `Done! ${items.length - errs} of ${items.length} right first time.`) : L('Toate la locul lor!', 'All in the right place!');
            $('#sCount').textContent = '';
            foot.dataset.mode = 'info'; footer(errs ? 'bad' : 'good', { title: errs ? L('Aproape!', 'Almost!') : L('Perfect!', 'Perfect!'), text: esc(st.explain || '') });
          }
        }, ok ? 550 : 1500);
      });
      return;
    }
    foot.dataset.mode = 'check'; footer('check');
    if (st.t === 'mcq' || st.t === 'tf') {
      body.querySelectorAll('.choice').forEach(b => b.onclick = () => {
        if (checked) return;
        body.querySelectorAll('.choice').forEach(x => x.classList.remove('sel'));
        b.classList.add('sel'); sel = +b.dataset.i; check();
      });
    }
    if (st.t === 'spot') {
      body.querySelectorAll('.phrase').forEach(b => b.onclick = () => {
        if (checked) return;
        const k = b.dataset.k; if (spotSel.has(k)) { spotSel.delete(k); b.classList.remove('sel'); } else { spotSel.add(k); b.classList.add('sel'); }
        refreshBtn();
      });
    }
    if (st.t === 'order') {
      const line = $('#oline');
      body.querySelectorAll('.bank .chip').forEach(b => b.onclick = () => {
        if (checked) return;
        b.classList.add('used'); orderAns.push(+b.dataset.i);
        const c = document.createElement('button'); c.className = 'chip'; c.dataset.i = b.dataset.i;
        c.innerHTML = `<span class="n">${orderAns.length}</span>${esc(st.items[+b.dataset.i])}`;
        c.onclick = () => {
          if (checked) return;
          orderAns = orderAns.filter(x => x !== +c.dataset.i); c.remove(); b.classList.remove('used');
          line.querySelectorAll('.chip').forEach((x, k) => x.querySelector('.n').textContent = k + 1); refreshBtn();
        };
        line.appendChild(c); refreshBtn();
      });
    }
  }

  function check() {
    const st = queue[pos].s; if (checked || !canCheck()) return;
    checked = true; graded++; foot.dataset.mode = 'info';
    let ok, correctText = '', custom = '';
    if (st.t === 'mcq') { ok = sel === st.answer; correctText = st.options[st.answer]; if (st.feedback) custom = st.feedback[sel]; }
    if (st.t === 'tf') { ok = (sel === 1) === st.answer; correctText = st.answer ? L('Adevărat', 'Fact') : L('Mit', 'Myth'); }
    if (st.t === 'order') { ok = orderAns.every((v, k) => v === k); correctText = st.items.map((t, k) => (k + 1) + '. ' + esc(t)).join('<br>'); }
    if (st.t === 'spot') {
      const hits = new Set(); let k = 0; st.segments.forEach(sg => { if (typeof sg !== 'string') { if (sg.hit) hits.add(String(k)); k++; } });
      ok = hits.size === spotSel.size && [...hits].every(x => spotSel.has(x));
      body.querySelectorAll('.phrase').forEach(b => { const k = b.dataset.k; if (hits.has(k)) b.classList.add(spotSel.has(k) ? 'good' : 'missed'); else if (spotSel.has(k)) b.classList.add('wrong'); });
    }
    if (st.t === 'mcq' || st.t === 'tf') {
      body.querySelectorAll('.choice').forEach(b => {
        const i = +b.dataset.i;
        const isRight = st.t === 'mcq' ? i === st.answer : (i === 1) === st.answer;
        if (isRight) b.classList.add('good'); else if (b.classList.contains('sel')) b.classList.add('wrong');
      });
    }
    if (ok) {
      if (!queue[pos].tries) firstTry++;
      SFX.ok(); const okT = pick(voice().ok); if (!EN) say(okT, 550);
      footer('good', { title: okT, text: [custom, st.explain].filter(Boolean).map(t => esc(t)).join('<br><br>') });
    } else {
      mistakes++; SFX.bad();
      const again = queue[pos].tries < 2;
      if (again) queue.push({ s: st, tries: queue[pos].tries + 1 });
      let ans = '';
      if (st.t === 'order') ans = `<strong style="display:block;margin-top:4px">${L('Ordinea corectă:', 'Correct order:')}</strong>${correctText}`;
      else if (st.t === 'spot') ans = L('Cele marcate cu verde punctat îți scăpaseră.', 'The ones marked with a dotted green line were the ones you missed.');
      else ans = `${L('Răspuns corect', 'Correct answer')}: <strong>${esc(correctText)}</strong>`;
      const badT = pick(voice().bad); if (!EN) say(badT, 650);
      footer('bad', { title: badT, text: (custom ? esc(custom) + '<br>' : '') + ans + (st.explain ? '<br><br>' + esc(st.explain) : '') + (again ? `<br><i>${L('Revenim la întrebare la final.', 'We\'ll come back to this question at the end.')}</i>` : '') });
    }
  }

  function next() { hush(); pos++; if (pos >= queue.length) return finish(); draw(); }

  function finish() {
    const already = !!S.done[Lz.id];
    const perfect = mistakes === 0;
    const gain = already ? 5 : 10 + (perfect ? 5 : 0);
    S.xp += gain;
    if (S.lastDay !== today()) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      const yk = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate();
      S.streak = S.lastDay === yk ? S.streak + 1 : 1; S.lastDay = today();
    }
    if (!already) S.walkFrom = Lz.id;
    S.done[Lz.id] = true; save(); updateStats();
    if (!already) track('lectie_terminata', Lz.id);
    const modFinished = !already && moduleDone(Lz.mi);
    if (modFinished) track('modul_terminat', Lz.m.id);
    // chestionarul opțional apare o singură dată, după prima lecție
    const askSurvey = !already && Lz.idx === 0 && !S.survey && !S.surveySkip;
    const acc = graded ? Math.round(firstTry / graded * 100) : 100;
    $('#lbar').style.width = '100%';
    $('#phases').querySelectorAll('span').forEach(s => s.className = 'past');
    body.innerHTML = `<div class="l-in done-screen">
      <div class="done-av cheer">${avatarSVG(me)}</div>
      <h2>${modFinished ? L(`Ai terminat modulul ${Lz.mi + 1}!`, `You've finished module ${Lz.mi + 1}!`) : L('Lecție terminată!', 'Lesson complete!')}</h2>
      ${modFinished ? `<div class="badge" style="--mc:${Lz.m.color}"><div class="scene">${zoneScene(Lz.mi, Lz.m.color)}</div><b>${esc(Lz.m.zone || Lz.m.title)}</b><small>${L(`Zonă străbătută · insigna ${Lz.mi + 1} din ${M.length}`, `Zone crossed · badge ${Lz.mi + 1} of ${M.length}`)}</small></div>` : ''}
      <p class="say"><b>${esc(me.name)}:</b> ${L('„', '“')}${esc(modFinished ? voice().mod : voice().done)}”</p>
      <div class="scores"><div class="score"><small>${L('XP câștigat', 'XP earned')}</small><b class="xp-c">+${gain}</b></div>
      <div class="score"><small>${L('Din prima încercare', 'Right first time')}</small><b class="ok-c">${acc}%</b></div></div>
      ${allDone() && !already ? `<p><b>${L('Ai parcurs toată jungla. Certificatul tău e gata!', 'You\'ve crossed the whole jungle. Your certificate is ready!')}</b></p>` : ''}
      ${modFinished && Lz.mi === 2 ? `<div class="mini-cta"><p>${L('Vrei să exersezi prompturile pe situații din munca ta, cu feedback de la un formator?', 'Want to practise prompting on situations from your own work, with feedback from a trainer?')}</p><a class="btn small" href="${esc(COURSES_URL)}" target="_blank" rel="noopener" data-t="cursuri:modul3">${L('Vezi cursurile practice', 'See the hands-on courses')}</a></div>` : ''}
    </div>`;
    foot.className = 'l-foot'; foot.innerHTML = `<div class="in"><div class="fb"></div><button class="btn" id="lgo">${L('Continuă', 'Continue')}</button></div>`;
    $('#lgo').onclick = () => go(askSurvey ? '#/chestionar' : (allDone() && !already ? '#/certificat' : '#/drum'));
    $('#lgo').focus();
    confetti(); SFX.done(modFinished); if (!EN) say(modFinished ? voice().mod : voice().done, modFinished ? 2600 : 1700);
  }

  overlay.onkeydown = e => {
    if (e.key === 'Enter' && !(e.target && e.target.tagName === 'BUTTON' && e.target.id !== 'lgo')) { const b = $('#lgo'); if (b && !b.disabled) { e.preventDefault(); b.click(); } }
    const st = queue[pos] && queue[pos].s;
    if (!checked && st && (st.t === 'mcq' || st.t === 'tf') && /^[1-4]$/.test(e.key)) {
      const bs = body.querySelectorAll('.choice'); const b = bs[+e.key - 1]; if (b) b.click();
    }
  };
  draw();
  setTimeout(() => $('#lx').focus(), 30);
}

/* ---------------- blog ---------------- */
function md(src) {
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>')
    .replace(/\[(.+?)\]\((https?:[^)\s]+|#[^)\s]*)\)/g, (m, t, u) => `<a href="${u}"${u[0] === '#' ? '' : ' target="_blank" rel="noopener"'}>${t}</a>`);
  return src.trim().split(/\n\s*\n/).map(b => {
    b = b.trim();
    if (b.startsWith('## ')) return `<h2>${inline(b.slice(3))}</h2>`;
    const lines = b.split('\n');
    if (lines.every(l => /^\s*-\s+/.test(l))) return `<ul>${lines.map(l => `<li>${inline(l.replace(/^\s*-\s+/, ''))}</li>`).join('')}</ul>`;
    return `<p>${inline(lines.join(' '))}</p>`;
  }).join('');
}
const fmtDate = d => new Date(d + 'T12:00:00').toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' });
function renderBlog() {
  const posts = POSTS.slice().sort((a, b) => b.date.localeCompare(a.date));
  app.innerHTML = `<div class="page"><div class="map-head"><div><h1>Blog</h1><p>${L('Idei scurte și practice despre AI, pentru oameni care nu sunt tehnicieni.', 'Short, practical ideas about AI for non-technical people.')}</p></div></div>
    <div class="posts">${posts.map(p => `<a class="post-card" href="#/blog/${esc(p.slug)}"><span class="tag">${esc(p.tag || 'AI')}</span><span class="meta">${fmtDate(p.date)}</span>
      <h3>${esc(p.title)}</h3><p>${esc(p.excerpt || '')}</p></a>`).join('') || `<p>${L('Primele articole apar în curând.', 'The first articles are coming soon.')}</p>`}</div></div>`;
  window.scrollTo(0, 0);
}
function renderPost(slug) {
  const p = POSTS.find(x => x.slug === slug);
  if (!p) return go('#/blog');
  document.title = p.title + ' · EvoTrainHub';
  app.innerHTML = `<article class="page"><a class="back" href="#/blog">${I.left.replace('<svg', '<svg width="18" height="18"')} ${L('Toate articolele', 'All articles')}</a>
    <div class="prose"><p class="meta" style="margin-top:18px"><span class="tag">${esc(p.tag || 'AI')}</span>${fmtDate(p.date)}</p><h1>${esc(p.title)}</h1>${md(p.body)}</div>
    ${S.avatar ? '' : `<p><a class="btn" href="#/ghid" data-t="start:blog">${L(`Încearcă gratuit „${esc(C.APP_NAME)}”`, `Try “${esc(C.APP_NAME)}” for free`)}</a></p>`}
    ${ctaBox('blog')}</article>`;
  window.scrollTo(0, 0);
}

/* ---------------- despre + confidențialitate ---------------- */
function renderAbout() {
  app.innerHTML = EN ? `<div class="page prose"><h1>About “${esc(C.APP_NAME)}”</h1>
    <p>This app was created by <b>EvoTrainHub</b>, a team that runs training programmes in artificial intelligence and compliance for public institutions and companies.</p>
    <p>We built it free of charge for people who are just starting to use AI. We explain, without jargon, what AI is, how to work with it, where it makes mistakes and how to protect your data. The last module gives a short overview of the European rules in the AI Act.</p>
    <h2>For organisations</h2>
    <p>Article 4 of the EU AI Act requires organisations that use AI to take measures to ensure a sufficient level of AI literacy among their staff. We can adapt this learning path, or a complete programme, to your sector.</p>
    <p>Write to us at <a href="mailto:${esc(C.CONTACT_EMAIL)}">${esc(C.CONTACT_EMAIL)}</a>.</p>
    ${authorBox('despre')}
    <h2>Put the app on your phone</h2>
    <p>You can install it like any other app, without an app store. It works offline too, and your progress stays on your device.</p>
    <p>${installBtn() || '<i>The app is already installed on this device.</i>'}</p>
    ${ctaBox('despre')}</div>`
  : `<div class="page prose"><h1>Despre „${esc(C.APP_NAME)}”</h1>
    <p>Aplicația e creată de <b>EvoTrainHub</b>, o echipă care organizează programe de formare în inteligență artificială și conformitate pentru instituții publice și companii.</p>
    <p>Am construit-o gratuit, pentru oamenii care încep acum să folosească AI. Explicăm fără jargon ce este AI-ul, cum lucrezi cu el, unde greșește și cum îți protejezi datele. Ultimul modul explică pe scurt regulile europene din AI Act.</p>
    <h2>Pentru organizații</h2>
    <p>Articolul 4 din AI Act cere organizațiilor care folosesc AI să ia măsuri care să sprijine alfabetizarea în domeniul AI a personalului. Putem adapta acest traseu, sau un program complet, domeniului vostru.</p>
    <p>Scrie-ne la <a href="mailto:${esc(C.CONTACT_EMAIL)}">${esc(C.CONTACT_EMAIL)}</a>.</p>
    ${authorBox('despre')}
    <h2>Pune aplicația pe telefon</h2>
    <p>O poți instala ca pe orice aplicație, fără magazin de aplicații. Merge și fără internet, iar progresul rămâne pe dispozitivul tău.</p>
    <p>${installBtn() || '<i>Aplicația e deja instalată pe acest dispozitiv.</i>'}</p>
    ${ctaBox('despre')}</div>`;
  window.scrollTo(0, 0);
}
function renderPrivacy() {
  app.innerHTML = EN ? `<div class="page prose"><h1>Privacy</h1>
    <p><b>Data controller:</b> ${esc(C.OPERATOR)}. Contact: <a href="mailto:${esc(C.CONTACT_EMAIL)}">${esc(C.CONTACT_EMAIL)}</a>.</p>
    <h2>What data we collect and why</h2>
    <ul>
      <li><b>The optional questionnaire</b> after the first lesson (your sector, field, how often you use AI, what interests you) is anonymous. We don't ask for your name and we don't link your answers to your e-mail address. We use them only for statistics, to create more relevant materials. You can skip it.</li>
      <li><b>Your e-mail address</b> is optional. If you leave it after the first module, we use it to send you a single welcome e-mail with the app link. All modules remain available without it.</li>
      <li><b>Announcements about courses and AI news</b> are sent only if you tick that option separately, or choose to receive news at the end. The tick box isn't required to use the app. You can unsubscribe at any time, from any message or by writing to us.</li>
      <li><b>Your progress</b> (completed lessons, points) stays only in your browser. We don't receive it. We also keep your e-mail address there, so you don't have to type it again.</li>
      <li><b>Anonymous statistics:</b> without any name, e-mail or identifier, we count how many people open the app for the first time, how many start and finish each lesson and module, how many reach the certificate, which language they use and how often the course links are opened. We don't use cookies or external analytics services.</li>
      <li><b>The name on the certificate</b> is used only in your browser to generate the image. We don't receive it.</li>
    </ul>
    <h2>Legal basis and retention</h2>
    <p>For the welcome e-mail: performance of the service you requested. For announcements: your consent, which you can withdraw at any time. We keep your address ${esc(C.RETENTION_EN || 'until you withdraw your consent, or for at most 3 years after your last interaction')}.</p>
    <h2>Where the data is stored</h2>
    <p>Answers and addresses are stored in a Google document (Google Workspace) with restricted access. We don't sell your data or share it with other companies.</p>
    <h2>Your rights</h2>
    <p>Under the GDPR, you have the right to access, rectify or erase your data, to restrict processing, to data portability and to object to processing. Write to us at the address above. You can also lodge a complaint with the Romanian data protection authority (ANSPDCP) or with the authority in your own EU country.</p>
    <p class="fine">To delete your progress from this device: <button class="link" id="reset">delete local progress</button></p></div>`
  : `<div class="page prose"><h1>Confidențialitate</h1>
    <p><b>Operator:</b> ${esc(C.OPERATOR)}. Contact: <a href="mailto:${esc(C.CONTACT_EMAIL)}">${esc(C.CONTACT_EMAIL)}</a>.</p>
    <h2>Ce date colectăm și de ce</h2>
    <ul>
      <li><b>Chestionarul opțional</b> de după prima lecție (sectorul, domeniul, cât folosești AI, ce te interesează) e anonim. Nu cerem nume și nu legăm răspunsurile de adresa de e-mail. Le folosim doar statistic, ca să facem materiale mai potrivite. Poți sări peste el.</li>
      <li><b>Adresa de e-mail</b> e opțională. Dacă o lași după primul modul, o folosim ca să-ți trimitem un singur e-mail de bun venit, cu linkul aplicației. Toate modulele rămân accesibile și fără ea.</li>
      <li><b>Anunțurile despre cursuri și noutățile din domeniul AI</b> ți le trimitem doar dacă ai bifat separat această opțiune sau ai ales, la final, să primești noutăți. Bifa nu e obligatorie pentru a folosi aplicația. Te poți dezabona oricând, din orice mesaj sau scriindu-ne.</li>
      <li><b>Progresul tău</b> (lecțiile terminate, punctele) rămâne doar în browserul tău. Nu îl primim. Tot acolo păstrăm și adresa ta de e-mail, ca să nu fie nevoie să o scrii din nou.</li>
      <li><b>Statistici anonime:</b> aflăm, fără niciun nume, e-mail sau identificator, câte persoane deschid aplicația pentru prima dată, câte încep și termină fiecare lecție și modul, câte ajung la certificat și de câte ori sunt deschise legăturile către cursuri. Nu folosim cookie-uri sau servicii de analiză externe.</li>
      <li><b>Numele de pe certificat</b> e folosit doar în browserul tău, ca să genereze imaginea. Nu îl primim.</li>
    </ul>
    <h2>Temeiul legal și durata</h2>
    <p>Pentru e-mailul de bun venit: executarea serviciului pe care l-ai cerut. Pentru anunțuri: consimțământul tău, pe care îl poți retrage oricând. Păstrăm adresa ${esc(C.RETENTION)}.</p>
    <h2>Unde sunt stocate</h2>
    <p>Răspunsurile și adresele sunt stocate într-un document Google (Google Workspace), cu acces restrâns. Nu vindem și nu dăm datele altor firme.</p>
    <h2>Drepturile tale</h2>
    <p>Ai dreptul să ceri acces la date, rectificarea sau ștergerea lor, restricționarea prelucrării, portabilitatea și să te opui prelucrării. Scrie-ne la adresa de mai sus. Poți depune și plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP).</p>
    <p class="fine">Dacă vrei să ștergi progresul de pe acest dispozitiv: <button class="link" id="reset">șterge progresul local</button></p></div>`;
  $('#reset').onclick = () => { if (confirm(L('Ștergi progresul de pe acest dispozitiv? Nu poate fi recuperat.', 'Delete your progress from this device? It can\'t be recovered.'))) { localStorage.removeItem(KEY); S = defaults(); S.counted = true; save(); updateStats(); toast(L('Progres șters.', 'Progress deleted.')); go('#/'); } };
  window.scrollTo(0, 0);
}

/* ---------------- certificat ---------------- */
function renderCert() {
  if (!allDone()) {
    const left = ALL.filter(l => !S.done[l.id]).length;
    app.innerHTML = `<div class="page cert-wrap"><h1 class="sec" style="font-size:28px">${L('Certificatul tău', 'Your certificate')}</h1><p>${L(`Mai ai ${left} ${left === 1 ? 'lecție' : 'lecții'} până la certificat.`, `${left} ${left === 1 ? 'lesson' : 'lessons'} to go until your certificate.`)}</p><a class="btn" href="#/drum">${L('Înapoi la drum', 'Back to the path')}</a></div>`;
    return;
  }
  if (!S.certNo) {
    const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    S.certNo = 'AIP-' + new Date().getFullYear() + '-' + Array.from({ length: 5 }, () => abc[Math.floor(Math.random() * abc.length)]).join('');
    S.certDate = new Date().toISOString().slice(0, 10); save();
    track('certificat');
  }
  const signer = C.CERT_SIGNER_NAME || 'Ruxandra Boghian';
  const signerTitle = L(C.CERT_SIGNER_TITLE || 'Conf. univ. dr. habil. Ruxandra Boghian', C.CERT_SIGNER_TITLE_EN || 'Assoc. Prof. Ruxandra Boghian, PhD, Habil.');
  const signerRole = L(C.CERT_SIGNER_ROLE || 'Fondator EvoTrainHub', C.CERT_SIGNER_ROLE_EN || 'Founder, EvoTrainHub');
  const showNl = !S.mkt && !S.nlDone;
  app.innerHTML = `<div class="cert-wrap"><h1 class="sec" style="font-size:28px;margin-top:10px">${L('Certificatul tău de parcurgere', 'Your certificate of completion')}</h1>
    <p class="cert-note">${L(`Certificatul atestă parcurgerea programului introductiv „${esc(C.APP_NAME)}”. Nu este un certificat de calificare profesională.`, `This certificate confirms completion of the introductory programme “${esc(C.APP_NAME)}”. It is not a professional qualification.`)}</p>
    <p style="color:var(--muted);margin:0">${L('Scrie numele exact cum vrei să apară. Numele rămâne pe dispozitivul tău, nu îl primim.', 'Type your name exactly as you want it to appear. It stays on your device; we don\'t receive it.')}</p>
    <label class="field"><span>${L('Nume și prenume', 'Full name')}</span><input id="cName" maxlength="60" autocomplete="name" value="${esc(S.certName || '')}"></label>
    <canvas id="cv" width="1600" height="1130" aria-label="${L('Previzualizare certificat', 'Certificate preview')}"></canvas>
    <div style="display:flex;gap:12px;flex-wrap:wrap"><button class="btn" id="dl">${L('Descarcă certificatul (PNG)', 'Download certificate (PNG)')}</button><a class="btn ghost" href="#/drum">${L('Înapoi la drum', 'Back to the path')}</a><button class="btn ghost" id="shareApp">${L('Trimite unui coleg', 'Send to a colleague')}</button></div>
    ${showNl ? `<section class="nl-card" id="nl">
      <h3>${L('Rămâi la curent cu noutățile din AI', 'Stay up to date with AI news')}</h3>
      <p>${L('Vrei să primești de la EvoTrainHub, pe e-mail, noutăți despre cursurile noastre și despre schimbările importante din domeniul inteligenței artificiale? Te poți dezabona oricând, din orice mesaj.', 'Would you like to receive e-mails from EvoTrainHub about our courses and important developments in artificial intelligence? You can unsubscribe at any time, from any message.')}</p>
      <label class="field"><span>${L('Adresa de e-mail', 'E-mail address')}</span><input type="email" id="nlEmail" autocomplete="email" inputmode="email" value="${esc(S.emailAddr || '')}"></label>
      <input type="text" id="nlHp" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p class="fine" id="nlTxt">${L('Apăsând „Da, vreau noutățile”, ești de acord să primești de la EvoTrainHub e-mailuri despre cursuri și noutăți din domeniul AI. Detalii în <a href="#/confidentialitate">politica de confidențialitate</a>.', 'By clicking “Yes, send me news”, you agree to receive e-mails from EvoTrainHub about courses and AI news. Details in our <a href="#/confidentialitate">privacy policy</a>.')}</p>
      <p class="err" id="nlErr" role="alert"></p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center"><button class="btn" id="nlYes">${L('Da, vreau noutățile', 'Yes, send me news')}</button><button class="link" id="nlNo">${L('Nu, mulțumesc', 'No, thanks')}</button></div>
    </section>` : ''}
    ${authorBox('certificat')}
    ${ctaBox('certificat')}</div>`;
  const cv = $('#cv'), ctx = cv.getContext('2d'), logo = new Image(), sig = new Image();
  const SIG_SRC = C.CERT_SIGNATURE_IMAGE || 'assets/semnatura.png';
  let logoOk = true, sigOk = !!SIG_SRC;
  logo.src = 'assets/logo.png';
  if (sigOk) sig.src = SIG_SRC;
  const F = 'Lexend, system-ui, sans-serif', SCRIPT = '"Great Vibes", "Segoe Script", cursive';
  const draw = () => {
    const name = $('#cName').value.trim() || L('Numele tău', 'Your name');
    const W = 1600, H = 1130;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#E1F4E8'; ctx.fillRect(0, 0, W, 14); ctx.fillRect(0, H - 14, W, 14);
    ctx.strokeStyle = '#0E6B4F'; ctx.lineWidth = 3; ctx.strokeRect(50, 50, W - 100, H - 100);
    ctx.strokeStyle = '#22A55B'; ctx.lineWidth = 1.5; ctx.strokeRect(64, 64, W - 128, H - 128);
    if (logoOk && logo.complete && logo.naturalWidth) ctx.drawImage(logo, W / 2 - 75, 100, 150, 150);
    ctx.textAlign = 'center'; ctx.fillStyle = '#0E6B4F';
    ctx.font = `600 62px ${F}`; ctx.fillText(L('Certificat de parcurgere', 'Certificate of Completion'), W / 2, 330);
    ctx.fillStyle = '#5A7568'; ctx.font = `400 30px ${F}`; ctx.fillText(L('Se acordă', 'Awarded to'), W / 2, 410);
    let size = 84; ctx.font = `600 ${size}px ${F}`;
    while (ctx.measureText(name).width > W - 320 && size > 40) { size -= 4; ctx.font = `600 ${size}px ${F}`; }
    ctx.fillStyle = '#12332A'; ctx.fillText(name, W / 2, 510);
    ctx.strokeStyle = '#FFC23D'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(W / 2 - 260, 545); ctx.lineTo(W / 2 + 260, 545); ctx.stroke();
    ctx.fillStyle = '#12332A'; ctx.font = `400 32px ${F}`;
    ctx.fillText(L(`pentru parcurgerea programului introductiv „${C.APP_NAME}”`, `for completing the introductory programme “${C.APP_NAME}”`), W / 2, 620);
    ctx.fillStyle = '#5A7568'; ctx.font = `400 25px ${F}`;
    ctx.fillText(L('7 module și 28 de lecții de alfabetizare în domeniul inteligenței artificiale:', '7 modules and 28 lessons in artificial intelligence literacy:'), W / 2, 675);
    ctx.fillText(L('noțiuni de bază, formularea prompturilor, utilizare la birou, verificarea informațiilor,', 'core concepts, writing prompts, using AI at work, fact-checking,'), W / 2, 712);
    ctx.fillText(L('protecția datelor și Regulamentul (UE) 2024/1689 (AI Act).', 'data protection and Regulation (EU) 2024/1689 (the AI Act).'), W / 2, 749);
    // stânga: data și numărul
    const date = new Date(S.certDate + 'T12:00:00').toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' });
    ctx.textAlign = 'left'; ctx.fillStyle = '#12332A'; ctx.font = `600 26px ${F}`; ctx.fillText(date, 170, 940);
    ctx.strokeStyle = '#9DB5A8'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(170, 958); ctx.lineTo(560, 958); ctx.stroke();
    ctx.fillStyle = '#5A7568'; ctx.font = `400 21px ${F}`; ctx.fillText(L('Data finalizării', 'Date of completion'), 170, 990);
    ctx.fillText(L('Nr. ', 'No. ') + S.certNo, 170, 1022);
    // dreapta: semnătura
    const R = W - 170, sx = R - 390;
    if (sigOk && sig.complete && sig.naturalWidth) {
      let w = 430, h = w * sig.naturalHeight / sig.naturalWidth;
      if (h > 125) { h = 125; w = h * sig.naturalWidth / sig.naturalHeight; }
      ctx.drawImage(sig, R - 195 - w / 2, 952 - h, w, h);
    } else {
      ctx.textAlign = 'center'; ctx.fillStyle = '#0E3F5C'; ctx.font = `400 64px ${SCRIPT}`; ctx.fillText(signer, R - 195, 935);
    }
    ctx.strokeStyle = '#9DB5A8'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(sx, 958); ctx.lineTo(R, 958); ctx.stroke();
    ctx.textAlign = 'right'; ctx.fillStyle = '#12332A'; ctx.font = `600 23px ${F}`; ctx.fillText(signerTitle, R, 990);
    ctx.fillStyle = '#5A7568'; ctx.font = `400 21px ${F}`; ctx.fillText(signerRole, R, 1022);
  };
  logo.onload = draw; logo.onerror = () => { logoOk = false; draw(); };
  if (sigOk) { sig.onload = draw; sig.onerror = () => { sigOk = false; draw(); }; }
  const fontsReady = document.fonts ? Promise.all([document.fonts.load(`400 64px "Great Vibes"`), document.fonts.load(`600 26px Lexend`)]).catch(() => {}).then(() => document.fonts.ready) : Promise.resolve();
  draw(); fontsReady.then(draw);
  $('#shareApp').onclick = shareApp;
  $('#cName').oninput = () => { S.certName = $('#cName').value; save(); draw(); };
  $('#dl').onclick = () => {
    if (!$('#cName').value.trim()) { toast(L('Scrie întâi numele.', 'Type your name first.')); $('#cName').focus(); return; }
    const done = blob => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = L('certificat-parcurgere-ai-alfabet.png', 'ai-alfabet-certificate-of-completion.png'); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
    try { cv.toBlob(b => b ? done(b) : fail()); } catch { fail(); }
    function fail() { logoOk = false; sigOk = false; draw(); try { cv.toBlob(b => b && done(b)); } catch { toast(L('Descărcarea nu a mers. Încearcă din alt browser.', 'The download didn\'t work. Try another browser.')); } }
  };
  if (showNl) {
    $('#nlNo').onclick = () => { S.nlDone = true; save(); $('#nl').remove(); };
    $('#nlYes').onclick = () => {
      const email = $('#nlEmail').value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { $('#nlErr').textContent = L('Verifică adresa de e-mail. Pare incompletă.', 'Please check the e-mail address. It looks incomplete.'); return; }
      const btn = $('#nlYes'); btn.disabled = true; btn.textContent = L('Se trimite…', 'Sending…'); $('#nlErr').textContent = '';
      sendConfirmed({ type: 'email', email, marketing: true, consentText: $('#nlTxt').textContent.trim(), source: EN ? 'certificat-newsletter-en' : 'certificat-newsletter', lang: LANG, hp: $('#nlHp').value }).then(ok => {
        if (!ok) { btn.disabled = false; btn.textContent = L('Da, vreau noutățile', 'Yes, send me news'); $('#nlErr').textContent = L('Nu am putut înregistra adresa. Verifică conexiunea la internet și încearcă din nou.', 'We couldn\'t save your address. Check your internet connection and try again.'); return; }
        S.mkt = true; S.nlDone = true; S.emailAddr = email; save();
        $('#nl').innerHTML = L('<h3>Mulțumim!</h3><p>Te-ai abonat la noutățile EvoTrainHub. Te poți dezabona oricând, din orice mesaj primit.</p>', '<h3>Thank you!</h3><p>You\'ve subscribed to EvoTrainHub news. You can unsubscribe at any time, from any message.</p>');
      });
    };
  }
  try { if (!sessionStorage.getItem('certConfetti')) { sessionStorage.setItem('certConfetti', '1'); confetti(); } } catch {}
}

/* ---------------- limba: textele statice din index.html și butonul RO/EN ---------------- */
function initLang() {
  const set = (sel, txt, attr) => { const e = $(sel); if (!e) return; if (attr) e.setAttribute(attr, txt); else e.innerHTML = txt; };
  if (EN) {
    set('.brand small', 'by EvoTrainHub');
    set('.nav', 'Navigation', 'aria-label');
    set('.nav a[data-r="drum"]', 'My path'); set('.nav a[data-r="despre"]', 'About'); set('.nav .nav-ext', 'AI courses');
    set('.stat.xp', 'XP points', 'title'); set('.stat.xp .sr', ' points'); set('.stat.fire', 'Days in a row', 'title'); set('.stat.fire .sr', ' days in a row');
    set('footer a[href="#/confidentialitate"]', 'Privacy'); set('footer a[data-t="cursuri:subsol"]', 'AI courses');
    set('#gTitle', 'You\'ve finished the first module!');
    set('#gForm > p:first-of-type', 'Would you like the app link by e-mail, so it\'s easy to find when you come back? Leave your address and we\'ll send you a single welcome message. It\'s optional: you can carry on without it.');
    set('#gForm .field span', 'E-mail address');
    set('#gMktTxt', 'Yes, I\'d like to receive announcements from EvoTrainHub about new AI courses and materials. I can unsubscribe at any time.');
    set('#gForm .fine', 'The announcements box is optional. Without it, you only receive the welcome e-mail. Details in our <a id="gPriv" href="#/confidentialitate">privacy policy</a>.');
    set('#gForm button[type=submit]', 'Send me the link'); set('#gLater', 'Continue without e-mail');
    set('#iosT', 'Put the app on your phone\'s home screen'); set('#iosOk', 'Got it');
  }
  const top = $('.top-in'); if (!top) return;
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'lang-btn'; b.id = 'langBtn';
  b.textContent = EN ? 'RO' : 'EN';
  b.setAttribute('aria-label', EN ? 'Schimbă limba în română' : 'Switch language to English');
  b.title = b.getAttribute('aria-label');
  b.onclick = () => {
    const to = EN ? 'ro' : 'en';
    try { localStorage.setItem(window.LANG_KEY || 'evotrainhub.aialfabet.lang', to); } catch {}
    track('limba', to);
    setTimeout(() => location.reload(), 120);
  };
  top.insertBefore(b, top.querySelector('.stat'));
}

/* ---------------- pornire ---------------- */
initLang();
initGate();
if (!S.counted) { S.counted = true; S.src = detectSource(); save(); track('prima_vizita', S.src); if (EN) track('limba', 'en-prima-vizita'); }
cleanUrl();
initInApp(); initFooter();
route();
})();
