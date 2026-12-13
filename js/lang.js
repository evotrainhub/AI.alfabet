/* =====================================================================
   LIMBA APLICAȚIEI (ro / en)
   Ordinea: 1) ?lang=en sau ?lang=ro în link, 2) alegerea salvată (butonul RO/EN),
   3) limba browserului: dacă printre limbile preferate nu e româna, pornim în engleză.
   ===================================================================== */
(function () {
  var K = 'evotrainhub.aialfabet.lang', lang = null;
  try {
    var p = (new URLSearchParams(location.search).get('lang') || '').toLowerCase();
    if (p === 'en' || p === 'ro') { lang = p; localStorage.setItem(K, p); }
  } catch (e) {}
  if (!lang) { try { var s = localStorage.getItem(K); if (s === 'en' || s === 'ro') lang = s; } catch (e) {} }
  if (!lang) {
    var langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'ro']);
    lang = langs.some(function (l) { return /^ro\b/i.test(l || ''); }) ? 'ro' : 'en';
    window.LANG_AUTO = true;
  }
  window.LANG = lang;
  window.LANG_KEY = K;
  document.documentElement.lang = lang;
})();
