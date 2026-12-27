// Клиент для Django-бэка (сессионная авторизация, один origin: /static/app/index.html)
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cookie = n => decodeURIComponent((document.cookie.split('; ').find(r => r.startsWith(n + '=')) || '').split('=')[1] || '');
const list = d => Array.isArray(d) ? d : (d?.results ?? []);
const fd = d => d.split('-').reverse().join('.');
const tm = s => s.slice(0, 5);
const ST = { Free: 'Свободен', Held: 'Удерживается', Booked: 'Занят', Blocked: 'Заблокирован' };
const TABS = {
  client: [['book', 'Запись к врачу'], ['my', 'Мои записи']],
  doctor: [['dslots', 'Мои слоты']],
  manager: [['mslots', 'Слоты'], ['mbook', 'Записи'], ['mdocs', 'Врачи']],
};
const S = { roles: [], me: null, doc: null, f: {}, notes: [], unread: 0, modal: null, nws: null };
const isMgr = () => S.roles.includes('manager');
const tabsOf = () => [['home', 'Главная'], ...S.roles.flatMap(r => TABS[r])];

// ---------- главная страница (обновлена по centre-esthetic.html в бело-зеленом стиле) ----------
const CLINIC = {
  name: 'Centre Esthetic',
  brandEn: 'Centre Esthetic',
  city: 'Алматы',
  address: 'ул. Примерная, 1',
  phones: [['+7 (700) 000-00-00', '+77000000000'], ['+7 (771) 666-66-54', '+77716666654']],
  email: 'info@example.com',
  hours: 'Пн–Сб 09:00–20:00, Вс — выходной',
  card: 'https://clinica.kz/kokshetau/kliniki/centre-esthetic',
  map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Алматы, ул. Примерная, 1'),
};
const STATS = [
  ['10+ лет', 'опыта работы'],
  ['5 000+', 'довольных пациентов'],
  ['15', 'специалистов'],
  ['Гарантия', 'на лечение'],
];
const SVG_P = {
  tooth: '<path d="M7 3c-3 0-4 3-3 6s1 6 2 10c.5 2 2 2 2.5 0l1-4c.3-1 2.7-1 3 0l1 4c.5 2 2 2 2.5 0 1-4 1-7 2-10s0-6-3-6c-2 0-3 1-5 1S9 3 7 3z"/>',
  spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
  shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 11h18"/>',
  heart: '<path d="M12 21C5 15 3 11 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 3-2 7-9 13z"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  kid: '<circle cx="12" cy="12" r="9"/><path d="M8 14c1 2 7 2 8 0M9 9h.01M15 9h.01"/>',
  cut: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8 15M20 20L8 9"/>',
};
const svgIc = k => `<div class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${SVG_P[k] || SVG_P.tooth}</svg></div>`;
const ADV = [
  ['cpu', 'Современное оборудование', 'Цифровая диагностика и точное лечение.'],
  ['heart', 'Безболезненное лечение', 'Качественная анестезия и бережный подход.'],
  ['shield', 'Стерильность', 'Многоступенчатая обработка инструментов.'],
  ['user', 'Опытные врачи', 'Постоянно повышаем квалификацию.'],
  ['spark', 'Гарантия', 'Гарантия на выполненное лечение.'],
  ['cal', 'Удобная запись онлайн', 'Выберите время на сайте за минуту.'],
];
const SERVICES = [
  ['tooth', 'Лечение кариеса', 'Лечение с пломбой, возвращающей форму и цвет зуба.', 'от 8 000 ₸'],
  ['spark', 'Профессиональная гигиена и чистка', 'Удаление налёта и камня, полировка.', 'от 12 000 ₸'],
  ['spark', 'Отбеливание зубов', 'Безопасное осветление эмали.', 'от 45 000 ₸'],
  ['tooth', 'Имплантация и All-on-4', 'Восстановление утраченного зуба, включая протокол All-on-4.', 'от 180 000 ₸'],
  ['tooth', 'Протезирование', 'Коронки, виниры и мостовидные протезы.', 'от 60 000 ₸'],
  ['tooth', 'Исправление прикуса', 'Брекеты и элайнеры — современные системы выравнивания.', 'от 250 000 ₸'],
  ['kid', 'Детская стоматология', 'Мягкий подход, лечение без страха и лечение во сне.', 'от 7 000 ₸'],
  ['cut', 'Хирургия и 3D-диагностика', 'Атравматичное удаление, ТРГ и ОПТГ на месте.', 'от 10 000 ₸'],
];
const IMG_URLS = {
  clinic: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000',
  treatment1: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=900',
  treatment2: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=900',
  doctor1: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500',
  doctor2: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500',
  doctor3: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500',
};
const TEAM = [
  ['doctor1', '👩‍⚕️', 'Иванова Анна Сергеевна', 'Терапевт-стоматолог · стаж 12 лет'],
  ['doctor2', '👨‍⚕️', 'Петров Дмитрий Олегович', 'Хирург-имплантолог · стаж 15 лет'],
  ['doctor3', '👩‍⚕️', 'Сидорова Мария Ивановна', 'Ортодонт · стаж 9 лет'],
];
const PRICES = [
  ['Терапия', [['Консультация', 'Бесплатно'], ['Лечение кариеса', '8 000 ₸'], ['Лечение пульпита', '25 000 ₸']]],
  ['Гигиена и отбеливание', [['Профессиональная чистка', '12 000 ₸'], ['Отбеливание', '45 000 ₸']]],
  ['Хирургия и имплантация', [['Удаление зуба', '10 000 ₸'], ['Имплантация', '180 000 ₸']]],
  ['Ортопедия и ортодонтия', [['Коронка', '60 000 ₸'], ['Брекеты / элайнеры', '250 000 ₸']]],
];
const REVIEWS = [
  ['Айгерим К.', 'Очень внимательный врач, лечение прошло без боли. Рекомендую!', 5],
  ['Сергей Д.', 'Чисто, современно, всё объяснили заранее.', 5],
  ['Мария Т.', 'Привела ребёнка — остались довольны.', 4],
];
const FAQ = [
  ['Больно ли лечиться?', 'Мы используем современную анестезию, поэтому лечение проходит комфортно.'],
  ['Сколько длится приём?', 'Обычно от 30 до 90 минут в зависимости от процедуры.'],
  ['Есть ли гарантия?', 'Да, на выполненное лечение действует гарантия.'],
  ['Как можно оплатить?', 'Наличными, картой или переводом.'],
  ['Что взять с собой?', 'Удостоверение личности и имеющиеся снимки.'],
];

const photo = (key, icon, cap, cls = '') => {
  const url = IMG_URLS[key] || `img/${key}`;
  return `<figure class="photo ${cls}"><span class="ph">${icon}</span><img src="${url}" alt="${esc(cap)}" loading="lazy" onerror="this.remove()"><figcaption>${esc(cap)}</figcaption></figure>`;
};

const homeBody = () => `
  <section class="hero" id="h-top">
    <div class="hero-text">
      <span class="eyebrow">Стоматология в г. ${CLINIC.city}</span>
      <h1>Ваша здоровая улыбка — наша забота</h1>
      <p class="lead">Современная стоматология, профессиональные врачи, 3D-диагностика и индивидуальный подход к каждому пациенту.</p>
      <div class="cta">
        <button data-act="cta">Записаться на приём</button>
        <a class="btn ghost" href="#h-services" data-act="scroll" data-to="h-services">Наши услуги</a>
        <a class="btn ghost" href="tel:${CLINIC.phones[0][1]}">📞 ${CLINIC.phones[0][0]}</a>
      </div>
    </div>
    ${photo('clinic', '🦷', 'Клиника ' + CLINIC.name, 'hero-img')}
  </section>

  <div class="stats">${STATS.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>

  <section class="sec" id="h-adv">
    <h2>Почему выбирают нас</h2>
    <p class="sub">Мы заботимся о вашем комфорте на каждом этапе лечения.</p>
    <div class="grid">${ADV.map(([k, t, d]) => `<div class="card">${svgIc(k)}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  </section>

  <section class="sec alt-band" id="h-services">
    <h2>Услуги</h2>
    <p class="sub">Полный спектр стоматологической помощи для взрослых и детей.</p>
    <div class="grid">${SERVICES.map(([k, t, d, p]) => `<div class="card">${svgIc(k)}<h3>${t}</h3><p>${d}</p><div class="price">${p}</div><button class="btn s" data-act="cta" data-svc="${esc(t)}">Записаться</button></div>`).join('')}</div>
  </section>

  <section class="sec" id="h-team">
    <h2>Наши врачи</h2>
    <p class="sub">Опытные специалисты для взрослых и детей.</p>
    <div class="grid3">${TEAM.map(([f, i, name, role]) => `<div class="card doc">${photo(f, i, name)}<h3>${name}</h3><small>${role}</small></div>`).join('')}</div>
  </section>

  <section class="sec alt-band" id="h-prices">
    <h2>Цены</h2>
    <p class="sub">Точная стоимость определяется после консультации.</p>
    <div>${PRICES.map(([cat, rows], idx) => `<details ${idx === 0 ? 'open' : ''}><summary>${cat}</summary><div>${rows.map(([n, pr]) => `<div class="pr"><span>${n}</span><b>${pr}</b></div>`).join('')}</div></details>`).join('')}</div>
  </section>

  <section class="sec" id="h-reviews">
    <h2>Отзывы пациентов</h2>
    <p class="sub">Впечатления наших пациентов после приёма.</p>
    <div class="grid3">${REVIEWS.map(([n, txt, r]) => `<div class="card"><div class="stars" aria-label="Оценка ${r} из 5">${'★'.repeat(r) + '☆'.repeat(5 - r)}</div><p>${txt}</p><b>${n}</b></div>`).join('')}</div>
  </section>

  <section class="sec" id="h-about">
    <h2>О клинике</h2>
    <div class="about">
      <div>
        <p><b>${CLINIC.name}</b> — стоматологическая клиника в городе ${CLINIC.city}. Мы используем современное оборудование, ТРГ и ОПТГ диагностику и бережно объясняем каждый этап лечения.</p>
        <div class="vals">
          <div><b>Забота</b> — бережное отношение к каждому пациенту.</div>
          <div><b>Качество</b> — современные материалы и протоколы.</div>
          <div><b>Честность</b> — прозрачный план и стоимость лечения.</div>
        </div>
        <ul class="ticks"><li>Лечение взрослых и детей</li><li>Имплантация, включая All-on-4</li><li>Лечение детей во сне</li><li>3D-диагностика на месте</li></ul>
      </div>
      <div class="photos">${photo('treatment1', '🪥', 'Приём у врача')}${photo('treatment2', '🩺', 'Лечение зубов')}</div>
    </div>
  </section>

  <section class="sec" id="h-faq">
    <h2>Частые вопросы</h2>
    <div>${FAQ.map(([q, a]) => `<details><summary>${q}</summary><div>${a}</div></details>`).join('')}</div>
  </section>

  <section class="sec" id="h-contacts">
    <h2>Контакты</h2>
    <div class="contacts">
      <div class="card"><h3>Адрес</h3><p>г. ${CLINIC.city}, ${CLINIC.address}</p><p class="muted">${CLINIC.hours}</p><div class="map-links"><a href="${CLINIC.map}" target="_blank" rel="noopener">Google Карты →</a><a href="https://yandex.ru/maps/?text=${encodeURIComponent(CLINIC.city + ', ' + CLINIC.address)}" target="_blank" rel="noopener">Яндекс Карты →</a><a href="https://www.openstreetmap.org/search?query=${encodeURIComponent(CLINIC.city + ', ' + CLINIC.address)}" target="_blank" rel="noopener">OpenStreetMap →</a></div></div>
      <div class="card"><h3>Телефоны</h3>${CLINIC.phones.map(([t, h]) => `<p><a href="tel:${h}">${t}</a></p>`).join('')}</div>
      <div class="card"><h3>Почта и отзывы</h3><p><a href="mailto:${CLINIC.email}">${CLINIC.email}</a></p><a href="${CLINIC.card}" target="_blank" rel="noopener">Страница клиники →</a></div>
    </div>
    <div class="map-box"><iframe title="Карта OpenStreetMap" src="https://www.openstreetmap.org/export/embed.html?bbox=76.80%2C43.18%2C77.05%2C43.32&layer=mapnik" loading="lazy"></iframe></div>
  </section>

  <footer class="foot">
    <div class="foot-grid">
      <div><b class="logo">🦷 ${CLINIC.name}</b><p class="muted">Современная стоматология в г. ${CLINIC.city}.</p></div>
      <ul>
        <li><a href="#h-services" data-act="scroll" data-to="h-services">Услуги</a></li>
        <li><a href="#h-team" data-act="scroll" data-to="h-team">Наши врачи</a></li>
        <li><a href="#h-prices" data-act="scroll" data-to="h-prices">Цены</a></li>
        <li><a href="#h-contacts" data-act="scroll" data-to="h-contacts">Контакты</a></li>
      </ul>
      <ul>
        <li><a href="tel:${CLINIC.phones[0][1]}">${CLINIC.phones[0][0]}</a></li>
        <li><a href="mailto:${CLINIC.email}">${CLINIC.email}</a></li>

      </ul>
    </div>
    <div class="foot-copy">© ${new Date().getFullYear()} ${CLINIC.name} · г. ${CLINIC.city}, ${CLINIC.address}</div>
  </footer>`;

function landing() {
  $('#app').innerHTML = `<header><a href="#h-top" class="logo" data-act="scroll" data-to="h-top">🦷 ${CLINIC.name}</a>
    <button class="burger" type="button" aria-label="Меню" data-act="menu">☰</button>
    <nav class="home-nav">${[['top', 'Главная'], ['services', 'Услуги'], ['team', 'Врачи'], ['prices', 'Цены'], ['about', 'О клинике'], ['contacts', 'Контакты']]
      .map(([k, n]) => `<a href="#h-${k}" data-act="scroll" data-to="h-${k}">${n}</a>`).join('')}</nav>
    <div class="right"><button class="ghost" data-act="tologin">Войти</button><button data-act="toreg">Регистрация</button></div></header>
    <main class="home">${homeBody()}</main>`;
}

// ---------- сеть ----------
const errText = d => !d ? '' : typeof d === 'string' ? d : Array.isArray(d) ? d.map(errText).join(' ')
  : Object.entries(d).map(([k, v]) => (['detail', 'non_field_errors'].includes(k) ? '' : k + ': ') + errText(v)).join(' ');

async function api(path, { method = 'GET', body } = {}) {
  const r = await fetch('/api/' + path, {
    method, credentials: 'same-origin', body: body ? JSON.stringify(body) : undefined,
    headers: { 'Content-Type': 'application/json', 'X-CSRFToken': cookie('csrftoken') },
  });
  if (r.status === 204) return null;
  const d = await r.json().catch(() => null);
  if (!r.ok) throw Object.assign(new Error(errText(d) || r.statusText), { status: r.status });
  return d;
}

async function postForm(path, data) {
  await fetch(path, { credentials: 'same-origin' });
  const r = await fetch(path, {
    method: 'POST', credentials: 'same-origin',
    body: new URLSearchParams({ ...data, csrfmiddlewaretoken: cookie('csrftoken') }),
  });
  const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
  return { path: new URL(r.url).pathname, msgs: [...doc.querySelectorAll('h4')].map(e => e.textContent.trim()) };
}

function connect(path, onmsg, retry) {
  let ws, stop = false;
  const open = () => {
    ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}${path}`);
    ws.onmessage = e => onmsg(JSON.parse(e.data));
    ws.onclose = ev => { if (!stop && retry && ev.code < 4000) setTimeout(open, 3000); };
  };
  open();
  return { close() { stop = true; ws.close(); } };
}

function toast(msg, bad) {
  const el = Object.assign(document.createElement('div'), { textContent: msg, className: bad ? 'bad' : '' });
  $('#toast').append(el);
  setTimeout(() => el.remove(), 4000);
}

// ---------- авторизация ----------
function authView(mode = 'login', msgs = [], ok = false) {
  const login = mode === 'login';
  $('#app').innerHTML = `<div class="auth"><h1>🦷 ${CLINIC.name}</h1>
    ${msgs.map(m => `<p class="msg ${ok ? 'ok' : ''}">${esc(m)}</p>`).join('')}
    <form id="${mode}">
      ${login ? '' : `<input name="first_name" placeholder="Имя" required><input name="last_name" placeholder="Фамилия" required>
      <input name="email" type="email" placeholder="Email" required>`}
      <input name="username" placeholder="Логин" required>
      <input name="password" type="password" placeholder="Пароль (от 8 символов)" minlength="8" required>
      ${login ? '' : '<label class="consent"><input type="checkbox" name="consent" required> Согласен на обработку и хранение персональных данных</label>'}
      <button>${login ? 'Войти' : 'Зарегистрироваться'}</button>
    </form>
    ${login ? '<p class="alt"><a href="/accounts/google/login/">Войти через Google</a><a href="/forgot-password/">Забыли пароль?</a></p>' : ''}
    <p class="alt"><a href="#" data-act="${login ? 'toreg' : 'tologin'}">${login ? 'Создать аккаунт' : 'Уже есть аккаунт'}</a><a href="#" data-act="tohome">← На главную</a></p></div>`;
}

const FORMS = {
  async login(f) {
    const r = await postForm('/login/', Object.fromEntries(new FormData(f)));
    r.path === '/' ? boot() : authView('login', r.msgs.length ? r.msgs : ['Не удалось войти']);
  },
  async register(f) {
    const data = Object.fromEntries(new FormData(f));
    if (!data.consent) return authView('register', ['Необходимо согласие на обработку и хранение персональных данных']);
    const r = await postForm('/register/', data);
    r.path === '/login/' ? authView('login', r.msgs, true) : authView('register', r.msgs);
  },
  async nf(f) {
    const b = Object.fromEntries(new FormData(f));
    if (!isMgr()) b.doctor = S.doc.id;
    await api('slots/', { method: 'POST', body: b });
    toast('Слот добавлен'); go(true);
  },
};

// ---------- запуск и роли ----------
async function boot() {
  try {
    S.unread = (await api('notifications/unread-count/')).count;
    S.roles = []; S.me = S.doc = null;
    const mgr = await api('managers/').then(() => true, e => { if (e.status === 403) return false; throw e; });
    if (mgr) S.roles = ['manager'];
    else {
      S.me = list(await api('clients/'))[0] || null;
      if (S.me) S.roles.push('client');
      S.doc = S.me && list(await api('doctors/')).find(d => d.user === S.me.user);
      if (S.doc) S.roles.unshift('doctor');
    }
    if (!S.roles.length) throw new Error('Для аккаунта не найден профиль клиента, врача или менеджера');
    shell(); go();
    S.nws?.close();
    S.nws = connect('/ws/notifications/', onNote, true);
  } catch (e) {
    e.status === 403 || e.status === 401 ? landing() : authView('login', [e.message]);
  }
}

function shell() {
  const tabs = tabsOf();
  $('#app').innerHTML = `<header><b class="logo">🦷 ${CLINIC.name}</b>
    <nav>${tabs.map(([k, n]) => `<a href="#${k}">${n}</a>`).join('')}</nav>
    <div class="right"><button class="bell ghost" data-act="bell">🔔<i id="badge"></i></button>
    <span class="who">${esc(S.me?.full_name || 'Менеджер')}</span><button class="ghost" data-act="logout">Выйти</button></div></header>
    <main id="view"></main><aside id="notes" hidden></aside><div id="modal" hidden></div>`;
  badge();
}
const badge = () => { const b = $('#badge'); if (b) { b.textContent = S.unread; b.hidden = !S.unread; } };

async function go(silent) {
  const tabs = tabsOf().map(t => t[0]);
  const tab = tabs.includes(location.hash.slice(1)) ? location.hash.slice(1) : tabs[1];
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + tab));
  const el = $('#view');
  if (!silent) el.innerHTML = '<p class="muted">Загрузка…</p>';
  try { await VIEWS[tab](el); } catch (e) { el.innerHTML = `<p class="err">${esc(e.message)}</p>`; }
}

// ---------- экраны ----------
const table = (head, rows) => `<div class="tw"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${
  rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('') || `<tr><td class="muted" colspan="${head.length}">Пусто</td></tr>`}</tbody></table></div>`;

async function slotsView(el, mode) {
  const f = S.f;
  const docs = mode === 'doctor' ? [] : list(await api('doctors/'));
  const p = new URLSearchParams();
  if (f.doctor && mode !== 'doctor') p.set('doctor', f.doctor);
  if (f.date) p.set('date', f.date);
  if (mode === 'client') p.set('available', '1');
  const slots = list(await api('slots/?' + p));
  const dopt = sel => docs.map(d => `<option value="${d.id}" ${sel == d.id ? 'selected' : ''}>${esc(d.full_name)} — ${esc(d.specialization)}</option>`).join('');
  const acts = s => mode === 'client'
    ? (s.is_available ? `<button data-act="book" data-id="${s.id}">${s.bookings_count ? 'Встать в очередь' : 'Записаться'}</button>` : '<span class="muted">Недоступно</span>')
    : `<button class="ghost" data-act="queue" data-id="${s.id}">Очередь</button>
       <button class="ghost" data-act="state" data-id="${s.id}" data-to="${s.slot_state === 'Blocked' ? (s.bookings_count && isMgr() ? 'Booked' : 'Free') : 'Blocked'}">${s.slot_state === 'Blocked' ? 'Разблокировать' : 'Заблокировать'}</button>
       <button class="ghost danger" data-act="del" data-id="${s.id}">Удалить</button>`;
  let last;
  el.innerHTML = `<h2>${mode === 'client' ? 'Свободное время' : 'Слоты'}</h2>
    <div class="bar">${mode !== 'doctor' ? `<select data-filter="doctor"><option value="">Все врачи</option>${dopt(f.doctor)}</select>` : ''}
    <input type="date" data-filter="date" value="${f.date || ''}"><button class="ghost" data-act="reset">Сбросить</button></div>
    ${mode === 'client' ? '' : `<form id="nf" class="bar">${isMgr() ? `<select name="doctor" required>${dopt()}</select>` : ''}
      <input type="date" name="slot_date" required><input type="time" name="start_time" required><input type="time" name="end_time" required><button>Добавить слот</button></form>`}
    ${slots.map(s => (s.slot_date !== last ? (last = s.slot_date, `<h3>${fd(s.slot_date)}</h3>`) : '') +
      `<div class="slot ${s.slot_state}"><div><b>${tm(s.start_time)}–${tm(s.end_time)}</b>${mode === 'doctor' ? '' : ' · ' + esc(s.doctor_name)}
      <div class="muted">${ST[s.slot_state]}${s.bookings_count ? ` · записей: ${s.bookings_count}/10` : ''}</div></div><div class="acts">${acts(s)}</div></div>`).join('')
      || '<p class="muted">Слотов нет</p>'}`;
}

async function vMy(el) {
  const b = list(await api('bookings/my/?upcoming=1'));
  el.innerHTML = '<h2>Мои записи</h2>' + (b.map(x => `<div class="slot"><div><b>${esc(x.slot_info.replace(/\s*\[.*\]$/, ''))}</b><div>${
    x.is_confirmed ? '<span class="pill ok">Подтверждена</span>' : `<span class="pill wait">В очереди · место ${x.position}</span>`}</div></div>
    <button class="ghost danger" data-act="cancel" data-id="${x.id}">Отменить</button></div>`).join('') || '<p class="muted">Предстоящих записей нет</p>');
}

async function vBookings(el) {
  const b = list(await api('bookings/'));
  el.innerHTML = '<h2>Записи</h2>' + table(['Клиент', 'Слот', 'Место', 'Статус', ''], b.map(x => [
    esc(x.client_name), esc(x.slot_info.replace(/\s*\[.*\]$/, '')), x.position,
    x.is_confirmed ? '<span class="pill ok">Подтверждена</span>' : '<span class="pill wait">Очередь</span>',
    `<div class="acts">${x.is_confirmed ? '' : `<button data-act="confirm" data-id="${x.id}">Подтвердить</button>`}<button class="ghost danger" data-act="delb" data-id="${x.id}">Отменить</button></div>`]));
}

const VIEWS = {
  home: el => { el.innerHTML = `<div class="home">${homeBody()}</div>`; },
  book: el => slotsView(el, 'client'), dslots: el => slotsView(el, 'doctor'), mslots: el => slotsView(el, 'manager'),
  my: vMy, mbook: vBookings,
  async mdocs(el) {
    el.innerHTML = '<h2>Врачи</h2>' + table(['Врач', 'Специализация', 'Телефон', 'Активен'],
      list(await api('doctors/')).map(d => [esc(d.full_name), esc(d.specialization), esc(d.phone || '—'), d.is_active ? 'да' : 'нет']));
  },
};

// ---------- модалка слота (живая очередь через WebSocket) ----------
async function openQueue(id) {
  closeModal();
  S.clients = isMgr() ? list(await api('clients/')) : [];
  S.modal = { s: await api(`slots/${id}/`), ws: null };
  S.modal.ws = connect(`/ws/slots/${id}/`, d => {
    if (d.deleted) { closeModal(); return go(true); }
    Object.assign(S.modal.s, d); drawModal(); go(true);
  });
  drawModal();
}
const reloadModal = async () => { if (S.modal) { S.modal.s = await api(`slots/${S.modal.s.id}/`); drawModal(); } };
function closeModal() { S.modal?.ws?.close(); S.modal = null; const m = $('#modal'); if (m) m.hidden = true; }
function drawModal() {
  const s = S.modal.s, q = s.queue || [], m = $('#modal');
  m.hidden = false;
  m.innerHTML = `<div class="dlg"><div class="row"><h2>${fd(s.slot_date)} ${tm(s.start_time)}–${tm(s.end_time)}</h2><button class="ghost" data-act="close">✕</button></div>
    <p>${esc(s.doctor_name)} · ${ST[s.slot_state]} · записей ${s.bookings_count}/10 <span class="live">● онлайн</span></p>
    ${table(['№', 'Клиент', 'Статус', ''], q.map(b => [b.position, esc(b.client_name), b.is_confirmed ? '<span class="pill ok">Подтверждён</span>' : '',
      isMgr() ? `<div class="acts">${b.is_confirmed ? '' : `<button data-act="confirm" data-id="${b.booking_id}">Подтвердить</button>`}<button class="ghost danger" data-act="delb" data-id="${b.booking_id}">Отменить</button></div>` : '']))}
    ${isMgr() ? `<div class="bar"><select id="mc">${S.clients.map(c => `<option value="${c.id}">${esc(c.full_name)}</option>`).join('')}</select><button data-act="addc">Записать клиента</button></div>` : ''}</div>`;
}

// ---------- уведомления ----------
function onNote(m) {
  if (m.type === 'unread_count') S.unread = m.count;
  else if (m.type === 'notification') { S.notes.unshift(m.data); S.unread++; toast(m.data.text); go(true); }
  badge(); if (!$('#notes')?.hidden) drawNotes();
}
async function drawNotes() {
  $('#notes').innerHTML = `<div class="row"><h2>Уведомления</h2><button class="ghost" data-act="close">✕</button></div>
    <button class="ghost" data-act="readall">Прочитать все</button>
    ${S.notes.slice(0, 50).map(n => `<div class="n ${n.is_read ? '' : 'new'}" data-act="nread" data-id="${n.id}">${esc(n.text)}<small>${new Date(n.created_at).toLocaleString('ru-RU')}</small></div>`).join('')
      || '<p class="muted">Пока ничего нет</p>'}`;
}

// ---------- действия ----------
const after = async () => { await reloadModal(); go(true); };
const ask = t => confirm(t);
const act = {
  toreg: () => authView('register'), tologin: () => authView('login'), tohome: () => landing(),
  menu: () => $('header nav.home-nav')?.classList.toggle('open'),
  scroll: ({ to }) => {
    $('header nav.home-nav')?.classList.remove('open');
    document.getElementById(to)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },
  async cta({ doc, svc }) {
    if (svc) toast('Выбрано направление: ' + svc);
    if (!S.roles.length) return authView('register');
    if (doc) {
      const docs = list(await api('doctors/')).catch(() => []);
      const found = docs.find(d => d.full_name.toLowerCase().includes(doc.toLowerCase().split(' ')[0]));
      if (found) S.f.doctor = String(found.id);
    }
    location.hash = S.roles.includes('client') ? '#book' : tabsOf()[1][0];
  },
  async logout() { S.nws?.close(); closeModal(); await fetch('/logout/', { credentials: 'same-origin' }); S.roles = []; landing(); },
  async bell() {
    const n = $('#notes');
    if (!n.hidden) return (n.hidden = true);
    n.hidden = false; S.notes = list(await api('notifications/')); drawNotes();
  },
  close() { closeModal(); $('#notes').hidden = true; go(true); },
  reset() { S.f = {}; go(); },
  async book({ id }) { await api('bookings/', { method: 'POST', body: { slot: +id } }); toast('Вы записаны'); go(true); },
  async cancel({ id }) { if (ask('Отменить запись?')) { await api(`bookings/${id}/cancel/`, { method: 'POST' }); go(true); } },
  async state({ id, to }) { await api(`slots/${id}/`, { method: 'PATCH', body: { slot_state: to } }); go(true); },
  async del({ id }) { if (ask('Удалить слот?')) { await api(`slots/${id}/`, { method: 'DELETE' }); go(true); } },
  queue: ({ id }) => openQueue(id),
  async confirm({ id }) { await api(`bookings/${id}/confirm/`, { method: 'POST' }); after(); },
  async delb({ id }) { if (ask('Отменить запись?')) { await api(`bookings/${id}/`, { method: 'DELETE' }); after(); } },
  async addc() { await api('bookings/', { method: 'POST', body: { slot: S.modal.s.id, client: +$('#mc').value } }); after(); },
  async nread({ id }) {
    const n = S.notes.find(x => x.id == id);
    if (n && !n.is_read) { await api(`notifications/${id}/read/`, { method: 'POST' }); n.is_read = true; S.unread = Math.max(0, S.unread - 1); badge(); drawNotes(); }
  },
  async readall() { await api('notifications/read-all/', { method: 'POST' }); S.notes.forEach(n => n.is_read = true); S.unread = 0; badge(); drawNotes(); },
};

const guard = fn => async (...a) => { try { await fn(...a); } catch (e) { toast(e.message, true); } };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (b && act[b.dataset.act]) { e.preventDefault(); guard(act[b.dataset.act])(b.dataset); }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  const h = FORMS[e.target.id]; if (h) guard(h)(e.target);
});
document.addEventListener('change', e => {
  const k = e.target.dataset.filter;
  if (k) { S.f[k] = e.target.value; go(true); }
});
window.addEventListener('hashchange', () => S.roles.length && go());

boot();
