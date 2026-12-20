// Zenisha Nails Spa concept preview: language switch, today's hours, open/closed badge.
(function () {
  'use strict';

  var OPEN_HOUR = 10;  // 10am, every day
  var CLOSE_HOUR = 20; // 8pm, every day
  var lang = 'en';

  // Current day and hour in America/New_York, whatever the visitor's time zone.
  function nyNow() {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
    }).formatToParts(new Date());
    var get = function (t) { var p = parts.find(function (x) { return x.type === t; }); return p ? p.value : ''; };
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { day: days[get('weekday')], minutes: Number(get('hour')) * 60 + Number(get('minute')) };
  }

  function updateHours() {
    var now = nyNow();
    document.querySelectorAll('.hours-table tr[data-day]').forEach(function (row) {
      row.classList.toggle('is-today', Number(row.dataset.day) === now.day);
    });
    var badge = document.getElementById('open-badge');
    if (!badge) return;
    var open = now.minutes >= OPEN_HOUR * 60 && now.minutes < CLOSE_HOUR * 60;
    var text = {
      en: open ? 'Open now, until 8pm' : 'Closed now, opens at 10am',
      ru: open ? 'Открыто сейчас, до 20:00' : 'Сейчас закрыто, откроемся в 10:00'
    };
    badge.dataset.en = text.en;
    badge.dataset.ru = text.ru;
    badge.textContent = text[lang];
    badge.classList.toggle('is-open', open);
    badge.classList.toggle('is-closed', !open);
  }

  // English / Russian switch for the key labels. English is the default and the no-script text.
  function setLang(next) {
    lang = next;
    document.documentElement.lang = next;
    document.querySelectorAll('[data-ru]').forEach(function (el) {
      if (el.dataset.en === undefined) el.dataset.en = el.textContent;
      el.textContent = next === 'ru' ? el.dataset.ru : el.dataset.en;
    });
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === next));
    });
    try { localStorage.setItem('zenisha-lang', next); } catch (e) { /* storage off */ }
  }

  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });

  var saved = null;
  try { saved = localStorage.getItem('zenisha-lang'); } catch (e) { /* storage off */ }
  updateHours();
  if (saved === 'ru') setLang('ru');
  setInterval(updateHours, 60000);
})();
