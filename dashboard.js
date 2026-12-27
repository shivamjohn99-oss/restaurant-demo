(function () {
  const params = new URLSearchParams(location.search);
  const shopId = window.SHOPS[params.get('shop')] ? params.get('shop') : 'dastarkhwan';
  const shop = window.SHOPS[shopId];
  const db = window.db;
  document.documentElement.style.setProperty('--main', shop.theme.main);
  document.documentElement.style.setProperty('--deep', shop.theme.deep);
  const root = document.getElementById('dash');
  const state = { tab: 'orders', show: 'open', orders: [], changes: {}, message: '' };
  const STATUS = { new: 'नया', confirmed: 'पक्का', ready: 'तैयार', done: 'दे दिया', cancelled: 'रद्द' };
  const NEXT = { new: ['confirmed', 'पक्का करें'], confirmed: ['ready', 'तैयार है'], ready: ['done', 'दे दिया'] };
  const items = Object.fromEntries(window.MENU.map((m) => [m.id, m]));

  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) el.append(kid);
    return el;
  }
  const rupees = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
  const pretty = (date) => date.split('-').reverse().join('-');
  const d = new Date();
  const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const amount = (m, units) => (m.unit !== 'kg' ? `${units} ${m.unit === 'box' ? 'डिब्बा' : m.unit === 'plate' ? 'प्लेट' : 'पीस'}` : units * 250 < 1000 ? `${units * 250} ग्राम` : `${units / 4} किलो`);
  const strip = () => h('p', { class: 'demo' }, db.online ? `${shop.name.hi}: मालिक का डैशबोर्ड` : 'नमूना: यह डैशबोर्ड सिर्फ़ इसी फ़ोन के ऑर्डर दिखाता है। असली वेबसाइट में सभी ग्राहकों के ऑर्डर यहाँ आते हैं।');

  function login(error) {
    const field = (id, label, props) => [h('label', { for: id }, label), h('input', { id, ...props })];
    root.replaceChildren(strip(), h('main', { class: 'page' },
      h('h1', { class: 'sign' }, shop.name.hi), h('p', { class: 'note' }, 'मालिक का डैशबोर्ड। आगे बढ़ने के लिए लॉग इन करें।'),
      h('form', { novalidate: true, onsubmit: async (event) => {
        event.preventDefault();
        const value = (id) => document.getElementById(id)?.value.trim() ?? '';
        const button = document.getElementById('enter');
        button.disabled = true;
        try {
          await db.signIn(shopId, db.online ? { email: value('email'), password: document.getElementById('password').value } : { pin: value('pin') });
          await open();
        } catch (problem) {
          console.warn('Login failed', problem);
          login(db.online ? 'ईमेल या पासवर्ड ग़लत है, या इंटरनेट नहीं चल रहा।' : 'पिन ग़लत है।');
        }
      } },
        db.online ? [field('email', 'ईमेल', { type: 'email', autocomplete: 'username' }), field('password', 'पासवर्ड', { type: 'password', autocomplete: 'current-password' })]
          : [field('pin', 'पिन', { inputmode: 'numeric', maxlength: 8, autocomplete: 'off' }), h('p', { class: 'note' }, `नमूने का पिन: ${db.demoPin}। असली वेबसाइट में हर मालिक का अपना ईमेल और पासवर्ड होता है।`)],
        h('p', { class: 'err', id: 'login-err', role: 'alert' }, error || ''),
        h('button', { class: 'primary', id: 'enter' }, 'लॉग इन करें')),
      h('a', { class: 'back again', href: `index.html?shop=${shopId}`, style: 'display:table;text-decoration:none;line-height:44px' }, '‹ वेबसाइट पर वापस')));
    document.getElementById(db.online ? 'email' : 'pin').focus();
  }

  async function open() {
    root.replaceChildren(strip(), h('main', { class: 'page' }, h('p', { class: 'note' }, 'खुल रहा है...')));
    try {
      [state.orders, state.changes] = await Promise.all([db.listOrders(shopId), db.getMenuChanges(shopId)]);
      state.message = '';
    } catch (problem) {
      console.warn('Could not load', problem);
      root.replaceChildren(strip(), h('main', { class: 'page' }, h('p', { class: 'err', role: 'alert' }, 'ऑर्डर नहीं खुल पाए। इंटरनेट देखें और फिर कोशिश करें।'),
        h('button', { type: 'button', class: 'primary', onclick: open }, 'फिर कोशिश करें')));
      return;
    }
    draw();
  }

  async function act(job, okText) {
    try { await job(); state.message = okText; } catch (problem) { console.warn('Not saved', problem); state.message = 'सेव नहीं हुआ। फिर कोशिश करें।'; }
    draw();
  }

  function orderCard(o) {
    const next = NEXT[o.status];
    const setStatus = (status, text) => act(async () => { await db.setStatus(shopId, o.key, status); o.status = status; }, text);
    return h('article', { class: `card order s-${o.status}`, id: `order-${o.id}` },
      h('div', { class: 'line total' }, h('span', null, `${pretty(o.date)}, ${o.time}`), h('span', null, o.kind === 'table' ? '🍽 टेबल' : rupees(o.total))),
      h('div', { class: 'line' }, h('span', null, o.name, h('small', null, o.kind === 'table' ? `टेबल बुकिंग: ${o.guests} लोग` : o.how === 'delivery' ? `डिलीवरी: ${o.address}` : 'खुद ले जाएँगे')), h('span', { class: `badge b-${o.status}` }, STATUS[o.status])),
      o.items.filter((i) => items[i.id]).map((i) => h('div', { class: 'line' }, h('span', null, items[i.id].hi), h('span', null, amount(items[i.id], i.units)))),
      o.advance ? h('div', { class: 'line' }, h('span', null, 'एडवांस'), h('span', null, rupees(o.advance))) : null,
      o.note ? h('div', { class: 'line' }, h('span', null, `नोट: ${o.note}`)) : null,
      h('div', { class: 'orderActions' },
        h('a', { class: 'small', href: `tel:+91${o.phone}` }, `📞 ${o.phone}`),
        h('a', { class: 'small', href: `https://wa.me/91${o.phone}`, target: '_blank', rel: 'noopener' }, 'व्हाट्सऐप'),
        next ? h('button', { type: 'button', class: 'small go', 'aria-label': `${o.id}: ${next[1]}`, onclick: () => setStatus(next[0], `ऑर्डर ${o.id}: ${STATUS[next[0]]}`) }, next[1]) : null,
        o.status === 'new' || o.status === 'confirmed' ? h('button', { type: 'button', class: 'small', 'aria-label': `${o.id}: रद्द करें`, onclick: () => setStatus('cancelled', `ऑर्डर ${o.id} रद्द हुआ।`) }, 'रद्द करें') : null),
      h('p', { class: 'note' }, `ऑर्डर नंबर ${o.id}`));
  }

  function ordersTab() {
    const open = state.orders.filter((o) => !['done', 'cancelled'].includes(o.status));
    const list = (state.show === 'open' ? open : state.show === 'closed' ? state.orders.filter((o) => ['done', 'cancelled'].includes(o.status)) : state.orders)
      .slice().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    const tiles = [['नए ऑर्डर', open.filter((o) => o.status === 'new').length], ['आज देने हैं', open.filter((o) => o.date === today).length], ['चालू ऑर्डर की रकम', rupees(open.reduce((sum, o) => sum + o.total, 0))]];
    return [
      h('ul', { class: 'tiles' }, tiles.map(([label, value]) => h('li', null, h('b', null, String(value)), h('span', null, label)))),
      h('div', { class: 'cats', role: 'group', 'aria-label': 'कौन से ऑर्डर' }, [['open', 'चालू'], ['closed', 'पूरे हुए'], ['all', 'सब']].map(([id, label]) =>
        h('button', { type: 'button', class: 'cat', 'aria-pressed': String(state.show === id), onclick: () => { state.show = id; state.message = ''; draw(); } }, label))),
      list.length ? list.map(orderCard) : h('p', { class: 'note', id: 'no-orders' }, 'यहाँ अभी कोई ऑर्डर नहीं है।'),
    ];
  }

  function menuTab() {
    return h('table', null, h('tbody', null, window.MENU.map((m) => {
      const now = state.changes[m.id] || {};
      const price = h('input', { type: 'number', min: 1, max: 99999, value: now.price || m.price, 'aria-label': `${m.hi} का दाम` });
      price.addEventListener('change', () => {
        const n = Math.round(Number(price.value));
        if (!(n >= 1 && n <= 99999)) { state.message = 'दाम 1 से 99,999 के बीच लिखें।'; draw(); return; }
        act(async () => { await db.saveMenuChange(shopId, m.id, { price: n }); state.changes[m.id] = { ...now, price: n }; }, `${m.hi}: ${rupees(n)} सेव हो गया।`);
      });
      const out = h('button', { type: 'button', class: 'small', 'aria-pressed': String(!!now.out), 'aria-label': `${m.hi}: आज खत्म`,
        onclick: () => act(async () => { await db.saveMenuChange(shopId, m.id, { out: !now.out }); state.changes[m.id] = { ...now, out: !now.out }; }, `${m.hi}: ${now.out ? 'फिर से मिल रहा है।' : 'आज खत्म दिखेगा।'}`) }, 'आज खत्म');
      return h('tr', null, h('td', null, m.hi), h('td', null, price), h('td', null, out));
    })));
  }

  function draw() {
    root.replaceChildren(strip(),
      h('header', { class: 'top' }, h('div', { class: 'wrap' },
        h('div', { class: 'brand' }, h('h1', null, shop.name.hi), h('p', null, 'मालिक का डैशबोर्ड')),
        h('button', { type: 'button', class: 'lang', id: 'logout', onclick: async () => { await db.signOut(shopId).catch(() => {}); login(); } }, 'लॉग आउट'))),
      h('main', { class: 'page' },
        h('div', { class: 'choice', role: 'group', 'aria-label': 'डैशबोर्ड के हिस्से' }, [['orders', 'ऑर्डर'], ['menu', 'दाम और स्टॉक']].map(([id, label]) =>
          h('button', { type: 'button', id: `tab-${id}`, 'aria-pressed': String(state.tab === id), onclick: () => { state.tab = id; state.message = ''; draw(); } }, label))),
        h('p', { class: 'err', id: 'status', role: 'status' }, state.message),
        state.tab === 'orders' ? ordersTab() : menuTab(),
        h('button', { type: 'button', class: 'back again', id: 'refresh', onclick: open }, 'नए ऑर्डर देखें'),
        h('a', { class: 'back again', href: `index.html?shop=${shopId}`, style: 'display:table;text-decoration:none;line-height:44px' }, '‹ वेबसाइट पर वापस')));
  }

  db.signedIn(shopId).then((yes) => (yes ? open() : login()), () => login());
})();
