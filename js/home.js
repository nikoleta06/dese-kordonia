/* Αρχική (index.html / index-en.html): η κάρτα καιρού και η σειρά των αγώνων.
   Χρειάζεται το js/weather-model.js (φορτώνεται πριν). Χωρίς JavaScript ή αν δεν απαντήσει
   το Open-Meteo, η κάρτα καιρού μένει όπως είναι: μια κάρτα που οδηγεί στο εργαλείο. */
(function () {
  'use strict';

  const EN = document.documentElement.lang === 'en';
  const $ = (id) => document.getElementById(id);

  /* ---------- Αγώνες: με σειρά επόμενης διοργάνωσης (το CSS δείχνει 3) ----------
     Όπου η ημερομηνία δεν έχει περάσει: «8 Νοε» και «σε 17 μέρες» στη θέση του μήνα.
     Όπου δεν έχει ανακοινωθεί: «Ιαν 2027» και «χωρίς ημερομηνία ακόμα». */
  const races = $('homeRaces');
  const RD = window.DKRaceDates;
  if (races && RD) {
    const lang = EN ? 'en' : 'el';
    const now = RD.today();
    RD.sort(races, 'li').forEach((li) => {
      const i = RD.info(li, now);
      const month = li.querySelector('.b-race-month');
      month.textContent = i.upcoming ? RD.dateText(i, lang, 'short') : RD.monthText(i, lang, 'short');
      const left = i.upcoming ? RD.countdown(i, lang) : (EN ? 'date TBA' : 'χωρίς ημερομηνία ακόμα');
      if (left) {
        const small = document.createElement('small');
        small.className = 'b-race-countdown';
        small.textContent = left;
        month.append(small);
      }
    });
  }

  /* ---------- Καιρός ---------- */
  const card = $('homeWeather');
  const M = window.DKWeatherModel;
  if (!card || !M) return;

  const T = EN ? {
    now: 'now',
    today: 'Today',
    tomorrow: 'Tomorrow',
    noChange: 'no change needed',
    upTo1: 'up to 1% slower',
    about: (n) => 'about ' + n + '% slower',
    perKm: '/km',
    otherCity: 'Another place…',
    levels: { good: 'Ideal conditions', fair: 'Slightly warm', hard: 'Warm and humid', bad: 'Very hot', extreme: 'Dangerous heat' },
    texts: {
      good: 'A good day for a hard session.',
      fair: 'Heat costs a little. Start a bit more conservatively.',
      hard: 'Run by effort, not by pace, and take water.',
      bad: 'Keep it easy, or run early in the morning.',
      extreme: 'Not a day for running hard.'
    }
  } : {
    now: 'τώρα',
    today: 'Σήμερα',
    tomorrow: 'Αύριο',
    noChange: 'χωρίς αλλαγή',
    upTo1: 'έως 1% πιο αργά',
    about: (n) => 'περίπου ' + n + '% πιο αργά',
    perKm: '/χλμ.',
    otherCity: 'Άλλο μέρος…',
    levels: { good: 'Ιδανικές συνθήκες', fair: 'Λίγη ζέστη', hard: 'Ζέστη και υγρασία', bad: 'Πολύ ζέστη', extreme: 'Επικίνδυνη ζέστη' },
    texts: {
      good: 'Καλή μέρα για δυνατή προπόνηση.',
      fair: 'Η ζέστη κοστίζει λίγο. Ξεκίνα πιο συντηρητικά.',
      hard: 'Τρέξε με την αίσθηση, όχι με τον ρυθμό, και πάρε νερό.',
      bad: 'Κράτα το χαλαρό ή τρέξε νωρίς το πρωί.',
      extreme: 'Δεν είναι μέρα για δυνατό τρέξιμο.'
    }
  };

  // Οι μεγάλες πόλεις της λίστας μέσα στην κάρτα. Για οποιοδήποτε άλλο μέρος, «Άλλο μέρος…»
  // ανοίγει το εργαλείο, που ψάχνει σε όλο τον κόσμο.
  const CITIES = [
    ['Αθήνα', 'Athens', 37.98, 23.73],
    ['Θεσσαλονίκη', 'Thessaloniki', 40.64, 22.94],
    ['Πάτρα', 'Patras', 38.25, 21.73],
    ['Ηράκλειο', 'Heraklion', 35.34, 25.13],
    ['Χανιά', 'Chania', 35.51, 24.02],
    ['Λάρισα', 'Larissa', 39.64, 22.42],
    ['Βόλος', 'Volos', 39.36, 22.94],
    ['Ιωάννινα', 'Ioannina', 39.66, 20.85],
    ['Καλαμάτα', 'Kalamata', 37.04, 22.11],
    ['Ρόδος', 'Rhodes', 36.43, 28.22],
    ['Καβάλα', 'Kavala', 40.94, 24.41],
    ['Αλεξανδρούπολη', 'Alexandroupoli', 40.85, 25.87]
  ].map((c) => ({ name: EN ? c[1] : c[0], lat: c[2], lon: c[3] }));
  const OTHER = 'other';
  const toolHref = card.querySelector('.b-more').getAttribute('href');

  // Η πόλη και ο ρυθμός που έβαλε ο επισκέπτης στο εργαλείο (ίδιο κλειδί localStorage).
  // Η πόλη που διαλέγει εδώ γράφεται στο ίδιο σημείο, οπότε το εργαλείο ανοίγει με αυτήν.
  const STORE_KEY = 'weatherPace';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { /* ιδιωτική περιήγηση κ.λπ. */ }
  const hasPlace = saved.place && typeof saved.place.lat === 'number' && typeof saved.place.lon === 'number';
  let place = hasPlace ? saved.place : CITIES[0];

  const fmtPace = (sec) => {
    sec = Math.round(sec);
    return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
  };
  // Πρακτική εκτίμηση: χωρίς δεκαδικά που μοιάζουν με ακριβή μέτρηση (δες weather-model.js)
  const pctText = (est) => (est.upTo1 ? T.upTo1 : T.about(est.pct));

  const samePlace = (a, b) => Math.abs(a.lat - b.lat) < 0.05 && Math.abs(a.lon - b.lon) < 0.05;

  // Η λίστα: οι πόλεις, και πρώτο το μέρος του εργαλείου αν δεν είναι ανάμεσά τους
  const select = $('hwCity');
  function fillSelect() {
    const list = CITIES.some((c) => samePlace(c, place)) ? CITIES : [place].concat(CITIES);
    select.replaceChildren();
    list.forEach((c, i) => {
      const opt = new Option(c.name, String(i), false, samePlace(c, place));
      opt.dataset.lat = c.lat;
      opt.dataset.lon = c.lon;
      select.add(opt);
    });
    select.add(new Option(T.otherCity, OTHER));
  }
  fillSelect();
  $('hwCityBox').hidden = false;

  select.addEventListener('change', () => {
    const opt = select.selectedOptions[0];
    if (opt.value === OTHER) {
      location.href = toolHref;
      return;
    }
    place = { name: opt.textContent, lat: +opt.dataset.lat, lon: +opt.dataset.lon };
    try {
      const all = JSON.parse(localStorage.getItem(STORE_KEY)) || {};
      all.place = place;
      localStorage.setItem(STORE_KEY, JSON.stringify(all));
    } catch (e) { /* ιδιωτική περιήγηση κ.λπ. */ }
    load();
  });

  // Κάθε αλλαγή πόλης ξεκινά νέα αίτηση· αν απαντήσει πρώτα μια παλιότερη, αγνοείται
  let run = 0;
  function load() {
    const myRun = ++run;
    fetch('https://api.open-meteo.com/v1/forecast?latitude=' + place.lat + '&longitude=' + place.lon +
      '&hourly=temperature_2m,dew_point_2m&timezone=auto&forecast_days=2')
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => { if (myRun === run) render(data); })
      .catch(() => { /* μένει η απλή κάρτα, ή τα στοιχεία της προηγούμενης πόλης */ });
  }
  load();

  function render(data) {
    const h = data.hourly;
    // Οι ώρες είναι τοπικές για την πόλη (timezone=auto)· το «τώρα» επίσης στην ώρα της πόλης
    const nowKey = new Date(Date.now() + data.utc_offset_seconds * 1000).toISOString().slice(0, 13);
    const hours = h.time.map((time, i) => ({
      key: time.slice(0, 13),
      date: time.slice(0, 10),
      hour: +time.slice(11, 13),
      t: h.temperature_2m[i],
      d: h.dew_point_2m[i]
    })).filter((x) => x.t != null && x.d != null);

    const now = hours.find((x) => x.key >= nowKey);
    if (!now) return;
    const sum = M.heatSum(now.t, now.d);
    const level = M.levelOf(sum);
    const pct = M.slowdownPct(sum);
    const est = M.estimate(pct);

    // Η πιο δροσερή ώρα (05:00–22:00) που απομένει σήμερα, αλλιώς αύριο
    const daytime = (x) => x.hour >= 5 && x.hour <= 22;
    const today = nowKey.slice(0, 10);
    let when = T.today;
    let pool = hours.filter((x) => x.date === today && daytime(x) && x.key >= nowKey);
    if (!pool.length) {
      when = T.tomorrow;
      pool = hours.filter((x) => x.date > today && daytime(x));
    }
    const best = pool.reduce((a, b) => (M.heatSum(b.t, b.d) < M.heatSum(a.t, a.d) ? b : a));

    const altitude = M.isHighUp(place, data.elevation)
      ? ', ' + Math.round(data.elevation).toLocaleString(EN ? 'en-GB' : 'el-GR') + (EN ? ' m' : ' μ.') : '';
    $('hwTitle').textContent = place.name + altitude + ' · ' + T.now + ' ' + Math.round(now.t) + '°C';
    $('hwText').textContent = T.texts[level];
    const badge = $('hwLevel');
    badge.className = 'wp-level lv-' + level;
    badge.textContent = T.levels[level];
    $('hwPace').textContent = est.none
      ? T.noChange
      : saved.pace && !est.upTo1
        ? fmtPace(saved.pace) + ' → ~' + fmtPace(saved.pace + Math.max(5, M.round5(saved.pace * pct / 100))) + ' ' + T.perKm
        : pctText(est);
    $('hwBest').textContent = when + ' ' + String(best.hour).padStart(2, '0') + ':00 · ' + Math.round(best.t) + '°C';
    // Με ιδανικές συνθήκες τώρα, η πιο δροσερή ώρα δεν αλλάζει τίποτα (θα ήταν απλώς πιο κρύα)
    $('hwBestBox').hidden = level === 'good';
    $('hwStats').hidden = false;
  }
})();
