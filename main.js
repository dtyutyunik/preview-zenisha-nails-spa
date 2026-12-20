// Zenisha Nails Spa concept preview: language switch, today's hours, open/closed badge,
// the try-a-color nail painter, odometer numbers, gallery carousel depth, booking checkmark.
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
    document.querySelectorAll('[data-ru-label]').forEach(function (el) {
      var isTitle = el.tagName.toLowerCase() === 'svg';
      var target = isTitle ? el.querySelector('title') : el;
      var current = isTitle ? target.textContent : el.getAttribute('aria-label');
      if (el.dataset.enLabel === undefined) el.dataset.enLabel = current;
      var text = next === 'ru' ? el.dataset.ruLabel : el.dataset.enLabel;
      if (isTitle) target.textContent = text; else el.setAttribute('aria-label', text);
    });
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === next));
    });
    try { localStorage.setItem('zenisha-lang', next); } catch (e) { /* storage off */ }
  }

  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });


  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Set a live text in both languages and show the current one.
  function say(el, en, ru) {
    if (!el) return;
    el.dataset.en = en;
    el.dataset.ru = ru;
    el.textContent = lang === 'ru' ? ru : en;
  }

  function onceVisible(el, fn) {
    if (!el) return;
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); fn(); }
    }, { threshold: 0.4 });
    io.observe(el);
  }

  // Try a color: the fan strips are the swatches, the hand is an illustration.
  var hand = document.querySelector('.hand');
  if (hand) {
    var current = 'polish-1';
    var nameEl = document.getElementById('try-name');
    var paint = function (token, fromBare) {
      hand.style.setProperty('--paint-prev', fromBare ? 'var(--paint-none)' : 'var(--' + current + ')');
      hand.style.setProperty('--paint', 'var(--' + token + ')');
      current = token;
      hand.classList.remove('is-painting');
      void hand.getBoundingClientRect();
      hand.classList.add('is-painting');
    };
    document.querySelectorAll('.strip[data-paint]').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('.strip[data-paint]').forEach(function (o) {
          o.setAttribute('aria-pressed', String(o === b));
        });
        say(nameEl, b.dataset.nameEn, b.dataset.nameRu);
        paint(b.dataset.paint, false);
      });
    });
    document.querySelectorAll('.finish-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var finish = b.dataset.finish;
        document.querySelectorAll('.finish-btn').forEach(function (o) {
          o.setAttribute('aria-pressed', String(o === b));
        });
        hand.classList.toggle('is-matte', finish === 'matte');
        hand.querySelectorAll('.nail-paint').forEach(function (g) {
          if (finish === 'french') g.setAttribute('clip-path', 'url(#' + g.dataset.tip + ')');
          else g.removeAttribute('clip-path');
        });
        paint(current, true);
      });
    });
    if (!reduced) onceVisible(hand, function () { paint(current, true); });
  }

  // Number odometer on the rating and review count: digits roll in once.
  if (!reduced) {
    document.querySelectorAll('.odo[data-odo]').forEach(function (el) {
      var value = el.dataset.odo;
      el.setAttribute('aria-label', value);
      el.textContent = '';
      var strips = [];
      value.split('').forEach(function (ch, k) {
        if (!/\d/.test(ch)) {
          var s = document.createElement('span');
          s.setAttribute('aria-hidden', 'true');
          s.textContent = ch;
          el.appendChild(s);
          return;
        }
        var col = document.createElement('span');
        col.className = 'odo-col';
        col.setAttribute('aria-hidden', 'true');
        var strip = document.createElement('span');
        strip.className = 'odo-strip';
        strip.style.setProperty('--k', k);
        for (var d = 0; d < 10; d++) {
          var digit = document.createElement('span');
          digit.textContent = d;
          strip.appendChild(digit);
        }
        col.appendChild(strip);
        el.appendChild(col);
        strips.push({ strip: strip, d: Number(ch) });
      });
      el.setAttribute('role', 'img');
      onceVisible(el, function () {
        strips.forEach(function (x) { x.strip.style.transform = 'translateY(' + (-x.d * 10) + '%)'; });
      });
    });
  }

  // Carousel depth: the centered tile stays sharp, side tiles shrink and soften.
  var track = document.querySelector('.carousel-track');
  if (track) {
    var tiles = Array.prototype.slice.call(track.querySelectorAll('.tile'));
    var ticking = false;
    var depth = function () {
      ticking = false;
      var box = track.getBoundingClientRect();
      var mid = box.left + box.width / 2;
      tiles.forEach(function (t) {
        var r = t.getBoundingClientRect();
        var d = Math.min(Math.abs(r.left + r.width / 2 - mid) / r.width, 1);
        t.style.setProperty('--depth-scale', (1 - 0.12 * d).toFixed(3));
        t.style.setProperty('--depth-fade', (1 - 0.4 * d).toFixed(3));
        if (!reduced) t.style.setProperty('--depth-blur', (1.5 * d).toFixed(2) + 'px');
      });
    };
    track.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(depth); }
    }, { passive: true });
    window.addEventListener('resize', depth);
    // Open on the second tile so both sides show depth.
    if (tiles[1]) track.scrollLeft = tiles[1].offsetLeft - tiles[0].offsetLeft;
    depth();
    document.querySelectorAll('.carousel-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var step = tiles[0] ? tiles[0].getBoundingClientRect().width + 16 : 300;
        track.scrollBy({ left: Number(b.dataset.dir) * step, behavior: reduced ? 'auto' : 'smooth' });
      });
    });
  }

  // Booking button is a placeholder: show the checkmark draw instead of leaving the page.
  var book = document.querySelector('.btn-book');
  if (book) {
    var status = document.getElementById('book-status');
    var timer = null;
    book.addEventListener('click', function (e) {
      e.preventDefault();
      book.classList.remove('is-done');
      void book.offsetWidth;
      book.classList.add('is-done');
      say(status, 'Example only. Your booking app opens here.', 'Это пример. Здесь откроется онлайн-запись.');
      clearTimeout(timer);
      timer = setTimeout(function () { book.classList.remove('is-done'); say(status, '', ''); }, 3200);
    });
  }

  var saved = null;
  try { saved = localStorage.getItem('zenisha-lang'); } catch (e) { /* storage off */ }
  updateHours();
  if (saved === 'ru') setLang('ru');
  setInterval(updateHours, 60000);
})();
