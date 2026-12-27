(function () {
  const params = new URLSearchParams(location.search);
  const shopId = window.SHOPS[params.get('shop')] ? params.get('shop') : 'dastarkhwan';
  const shop = window.SHOPS[shopId];
  const store = {
    get(key, fallback) { try { return JSON.parse(localStorage.getItem(`dk.${shopId}.${key}`)) ?? fallback; } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem(`dk.${shopId}.${key}`, JSON.stringify(value)); return true; } catch { return false; } },
  };

  const TEXT = {
    hi: {
      demo: 'यह नमूना वेबसाइट है। नाम, दाम और मिठाइयाँ उदाहरण हैं।',
      other: 'English', headline: 'शादी हो या त्योहार, मिठाई पहले से बुक करें।',
      sub: 'डिब्बा यहीं भरिए, तारीख चुनिए। आपकी मिठाई समय पर तैयार मिलेगी।',
      start: 'मिठाई चुनें', points: ['रोज़ ताज़ा बनती है', 'शादी और थोक ऑर्डर', 'घर तक डिलीवरी'],
      menu: 'आज की मिठाइयाँ', perKg: 'किलो', perPiece: 'पीस', perBox: 'डिब्बा', add: 'जोड़ें', out: 'आज खत्म',
      less: 'कम करें', more: 'बढ़ाएँ', gram: 'ग्राम', kg: 'किलो', piece: 'पीस', box: 'डिब्बा',
      items: (n) => `${n} चीज़ें`, book: 'ऑर्डर करें', back: 'वापस', yourBox: 'आपका डिब्बा', order: 'ऑर्डर करें', emptyBox: 'डिब्बा अभी खाली है। ऊपर से मिठाई चुनें।', remove: 'हटाएँ', total: 'कुल',
      details: 'आपकी जानकारी', name: 'आपका नाम', phone: 'मोबाइल नंबर', date: 'किस तारीख को चाहिए', time: 'किस समय',
      slots: ['सुबह 9 से 12', 'दोपहर 12 से 4', 'शाम 4 से 8'], how: 'कैसे लेंगे', pickup: 'दुकान से लेंगे', delivery: 'घर पर मँगाएँगे',
      address: 'पूरा पता', note: 'कुछ कहना है? (ज़रूरी नहीं)', notePlace: 'जैसे: डिब्बों पर नाम लिखना है',
      confirm: 'व्हाट्सऐप पर ऑर्डर करें', waShort: 'व्हाट्सऐप', needName: 'अपना नाम लिखें।', needPhone: '10 अंकों का मोबाइल नंबर लिखें।',
      needDate: 'आज या आगे की तारीख चुनें।', needAddress: 'डिलीवरी के लिए पता लिखें।', saveError: 'ऑर्डर दुकान के खाते में दर्ज नहीं हुआ। व्हाट्सऐप से भेज दें, या फिर कोशिश करें।',
      done: 'ऑर्डर मिल गया', doneInfo: 'धन्यवाद। व्हाट्सऐप खुल गया होगा, वहाँ "भेजें" दबाएँ। अगर नहीं खुला तो नीचे का हरा बटन दबाएँ।',
      send: 'व्हाट्सऐप फिर से खोलें', msgTitle: 'नया ऑर्डर', noteWord: 'नोट', chat: 'व्हाट्सऐप पर पूछें',
      doneDemo: 'नमूना: असली वेबसाइट में यह ऑर्डर तुरंत दुकानदार के फ़ोन पर दिखता है।',
      advance: 'एडवांस', payUpi: (a) => `UPI से ₹${a} एडवांस दें`,
      upiDemo: 'असली वेबसाइट में यहाँ दुकान का UPI बटन रहेगा।', payShop: 'भुगतान दुकान पर करें।', again: 'और मिठाई मँगाएँ',
      bookingNo: 'ऑर्डर नंबर', hours: 'समय', map: 'नक्शे पर देखें', ayodhya: 'दर्शन के बाद, प्रसाद का डिब्बा यहीं से।', ayodhyaSub: 'श्री राम की नगरी अयोध्या में, पीढ़ियों से वही स्वाद।', owner: 'दुकानदार का पेज', credits: 'तस्वीरों का श्रेय',
    },
    en: {
      demo: 'This is a sample website. Names, prices and sweets are examples.',
      other: 'हिन्दी', headline: 'Wedding or festival, book your sweets ahead.',
      sub: 'Fill your box here and pick a date. Your sweets will be ready on time.',
      start: 'Choose sweets', points: ['Made fresh every day', 'Wedding and bulk orders', 'Home delivery'],
      menu: 'Today\u2019s sweets', perKg: 'kg', perPiece: 'piece', perBox: 'box', add: 'Add', out: 'Sold out today',
      less: 'Less', more: 'More', gram: 'g', kg: 'kg', piece: 'pc', box: 'box',
      items: (n) => `${n} ${n === 1 ? 'item' : 'items'}`, book: 'Order now', back: 'Back', yourBox: 'Your box', order: 'Place your order', emptyBox: 'Your box is empty. Choose sweets above.', remove: 'Remove', total: 'Total',
      details: 'Your details', name: 'Your name', phone: 'Mobile number', date: 'Date you need it', time: 'Time',
      slots: ['Morning 9 to 12', 'Afternoon 12 to 4', 'Evening 4 to 8'], how: 'How will you get it', pickup: 'Collect from shop', delivery: 'Deliver to home',
      address: 'Full address', note: 'Anything to add? (optional)', notePlace: 'Example: write names on the boxes',
      confirm: 'Order on WhatsApp', waShort: 'WhatsApp', needName: 'Enter your name.', needPhone: 'Enter a 10-digit mobile number.',
      needDate: 'Choose today or a later date.', needAddress: 'Enter an address for delivery.', saveError: 'The order was not recorded with the shop. Send it on WhatsApp, or try again.',
      done: 'Order received', doneInfo: 'Thank you. WhatsApp should have opened; press Send there. If it did not open, press the green button below.',
      send: 'Open WhatsApp again', msgTitle: 'New order', noteWord: 'Note', chat: 'Ask on WhatsApp',
      doneDemo: 'Sample: on the real website this order shows on the shop owner\u2019s phone at once.',
      advance: 'Advance', payUpi: (a) => `Pay ₹${a} advance by UPI`,
      upiDemo: 'The real website will have the shop\u2019s UPI button here.', payShop: 'Pay at the shop.', again: 'Order more sweets',
      bookingNo: 'Order number', hours: 'Hours', map: 'See on map', ayodhya: 'After darshan, take your prasad box from here.', ayodhyaSub: 'In Ayodhya, the city of Shri Ram, the same taste for generations.', owner: 'Shop owner\u2019s page', credits: 'Photo credits',
    },
  };

  Object.assign(TEXT.hi, {
    demo: 'यह नमूना वेबसाइट है। पकवान, दाम और जानकारी उदाहरण हैं।',
    headline: 'अवध की दावत, आपकी मेज़ पर।', sub: 'धीमी आँच पर पका शाही खाना। यहीं से ऑर्डर कीजिए या टेबल बुक कीजिए।',
    start: 'खाना ऑर्डर करें', bookTable: 'टेबल बुक करें', points: ['तंदूर और दम का खाना', 'परिवार के बैठने की जगह', 'पैक कराकर ले जाएँ'],
    menu: 'हमारा दस्तरख़्वान', perPlate: 'प्लेट', plate: 'प्लेट', out: 'आज नहीं है', yourBox: 'आपकी थाली', emptyBox: 'थाली अभी खाली है। ऊपर से पकवान चुनें।',
    slots: ['दोपहर 12 से 3', 'शाम 6 से 8', 'रात 8 से 11'], pickup: 'खुद ले जाएँगे', takeaway: 'ऑर्डर पैक मिलेगा। आप रेस्टोरेंट से ले जाएँ।', notePlace: 'जैसे: कम मिर्च',
    again: 'और ऑर्डर करें', ayodhya: 'हर निवाले में अवध की तहज़ीब।', ayodhyaSub: 'मसाले रोज़ पिसते हैं, निहारी रात भर पकती है, कबाब सीधे अंगीठी से मेज़ पर आते हैं।',
    tableTitle: 'टेबल बुक करें', tableSub: 'परिवार या दोस्तों के साथ आइए। टेबल पहले से तैयार मिलेगी।', guests: 'कितने लोग', tableTime: 'किस समय',
    tableSend: 'व्हाट्सऐप पर टेबल बुक करें', needGuests: 'लोगों की गिनती 1 से 40 के बीच लिखें।', tableDone: 'टेबल की बुकिंग मिल गई',
    tableInfo: 'व्हाट्सऐप खुल गया होगा, वहाँ "भेजें" दबाएँ। हम फ़ोन करके बुकिंग पक्की करेंगे।', tableMsg: 'टेबल बुकिंग', people: 'लोग', tableAgain: 'दूसरी बुकिंग करें',
  });
  Object.assign(TEXT.en, {
    demo: 'This is a sample website. Dishes, prices and details are examples.',
    headline: 'A feast from Awadh, at your table.', sub: 'Royal food cooked on a slow flame. Order here or book a table.',
    start: 'Order food', bookTable: 'Book a table', points: ['Tandoor and dum cooking', 'Family seating', 'Take away'],
    menu: 'Our dastarkhwan', perPlate: 'plate', plate: 'plate', out: 'Not available today', yourBox: 'Your plate', emptyBox: 'Your plate is empty. Choose dishes above.',
    slots: ['Lunch 12 to 3', 'Evening 6 to 8', 'Dinner 8 to 11'], pickup: 'Take away', takeaway: 'Your order will be packed. Please collect it from the restaurant.', notePlace: 'Example: less spicy',
    again: 'Order more', ayodhya: 'The grace of Awadh in every bite.', ayodhyaSub: 'Spices are ground every day, the nihari cooks overnight, and kebabs come straight from the grill to your table.',
    tableTitle: 'Book a table', tableSub: 'Come with family or friends. Your table will be ready.', guests: 'How many people', tableTime: 'What time',
    tableSend: 'Book a table on WhatsApp', needGuests: 'Enter a number of people between 1 and 40.', tableDone: 'We have your table booking',
    tableInfo: 'WhatsApp should have opened; press Send there. We will call to confirm the booking.', tableMsg: 'Table booking', people: 'people', tableAgain: 'Make another booking',
  });
  const picture = (id) => ((window.PHOTOS || {})[id] ? `<img src="photos/${id}.jpg" alt="" width="320" height="320" decoding="async">` : '<span class="noimg"></span>');

  const state = { lang: store.get('lang', 'hi'), cat: 'all', cart: store.get('cart', {}), view: 'home', how: 'pickup', order: null };
  // The owner's price and sold-out changes are loaded before the first draw (see the end of this file).
  let menu = window.MENU.map((m) => ({ ...m, out: false }));
  function applyChanges(changes) {
    menu = window.MENU.map((m) => ({ ...m, price: changes[m.id]?.price || m.price, out: !!changes[m.id]?.out }));
    for (const id of Object.keys(state.cart)) if (!menu.some((m) => m.id === id && !m.out)) delete state.cart[id];
  }

  const t = () => TEXT[state.lang];
  const rupees = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
  const linePrice = (m, units) => (m.unit === 'kg' ? (m.price * units) / 4 : m.price * units);
  const amount = (m, units) => {
    if (m.unit !== 'kg') return `${units} ${t()[m.unit]}`;
    const grams = units * 250;
    return grams < 1000 ? `${grams} ${t().gram}` : `${grams / 1000} ${t().kg}`;
  };
  const chosen = () => menu.filter((m) => state.cart[m.id] > 0);
  const total = () => chosen().reduce((sum, m) => sum + linePrice(m, state.cart[m.id]), 0);
  const advanceFor = () => 0; // a restaurant order is paid when it is collected or delivered
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (k === 'html') el.innerHTML = v; // only ever used with our own drawings, never with typed text
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) el.append(kid);
    return el;
  }

  function setQty(m, units) {
    if (units > 0) state.cart[m.id] = Math.min(units, 400); else delete state.cart[m.id];
    store.set('cart', state.cart);
    const row = document.getElementById(`item-${m.id}`);
    if (row) row.replaceWith(itemRow(m));
    document.getElementById('order')?.replaceWith(orderSection());
    renderBar();
  }

  function itemRow(m) {
    const units = state.cart[m.id] || 0;
    const name = m[state.lang];
    const unitWord = { kg: t().perKg, piece: t().perPiece, box: t().perBox, plate: t().perPlate }[m.unit];
    return h('li', { id: `item-${m.id}`, class: `item${units ? ' in' : ''}${m.out ? ' gone' : ''}` },
      h('div', { class: 'cup', html: picture(m.id) }),
      h('div', { class: 'info' },
        h('h3', null, h('span', { class: m.veg ? 'veg' : 'nonveg', role: 'img', 'aria-label': m.veg ? (state.lang === 'hi' ? 'शाकाहारी' : 'Vegetarian') : (state.lang === 'hi' ? 'मांसाहारी' : 'Non-vegetarian') }), name),
        h('p', { class: 'price' }, h('b', null, rupees(m.price)), ` / ${unitWord}`),
        m.tag && !m.out ? h('p', { class: 'tag' }, m.tag[state.lang]) : null),
      m.out ? h('p', { class: 'out' }, t().out)
        : units ? h('div', { class: 'qty' },
          h('button', { type: 'button', 'aria-label': `${name}: ${t().less}`, onclick: () => setQty(m, units - 1) }, '−'),
          h('span', { 'aria-live': 'polite' }, amount(m, units)),
          h('button', { type: 'button', 'aria-label': `${name}: ${t().more}`, onclick: () => setQty(m, units + 1) }, '+'))
          : h('button', { type: 'button', class: 'add', 'aria-label': `${name}: ${t().add}`, onclick: () => setQty(m, m.unit === 'kg' ? 2 : 1) }, t().add));
  }

  function renderBar() {
    document.querySelector('.bar')?.remove();
    const list = chosen();
    if (state.view !== 'home' || !list.length) return;
    document.body.append(h('div', { class: 'bar' },
      h('button', { type: 'button', id: 'book', onclick: () => document.getElementById('order').scrollIntoView() },
        h('span', { class: 'mini', html: list.slice(0, 3).map((m) => picture(m.id)).join('') }),
        h('span', { class: 'sum' }, `${t().items(list.length)}, ${rupees(total())}`),
        h('span', { class: 'go' }, t().book))));
  }

  function home() {
    const cats = window.CATEGORIES.filter((c) => c.id !== 'all' && (state.cat === 'all' || state.cat === c.id));
    return [
      h('section', { class: 'hero' },
        h('div', { class: 'wrap heroGrid' },
          h('div', { class: 'heroText' },
            h('h2', null, t().headline),
            h('p', null, t().sub),
            h('div', { class: 'ctas' }, h('a', { class: 'cta', href: '#menu' }, t().start), h('a', { class: 'cta second', href: '#table' }, t().bookTable)),
            h('ul', { class: 'points' }, t().points.map((p) => h('li', null, p)))),
          h('div', { class: 'arch', 'aria-hidden': 'true' }, (window.PHOTOS || {}).hero ? h('img', { src: 'photos/hero.jpg', alt: '' }) : null))),
      h('main', { id: 'menu' },
        h('div', { class: 'wrap' },
          h('h2', { class: 'sign' }, t().menu)),
        h('div', { class: 'cats wrap', role: 'group', 'aria-label': t().menu }, window.CATEGORIES.map((c) =>
          h('button', { type: 'button', class: 'cat', 'aria-pressed': String(state.cat === c.id), onclick: () => { state.cat = c.id; render(true); } }, c[state.lang]))),
        cats.map((c) => h('section', { class: 'wrap shelf' },
          h('h3', { class: 'shelfName' }, c[state.lang]),
          h('ul', { class: 'grid' }, menu.filter((m) => m.cat === c.id).map(itemRow))))),
      (window.PHOTOS || {}).band ? h('section', { class: 'ayodhya' },
        h('img', { src: 'photos/band.jpg', alt: '', loading: 'lazy' }),
        h('div', { class: 'wrap' }, h('h2', null, t().ayodhya), h('p', null, t().ayodhyaSub))) : null,
      orderSection(),
      tableSection(),
      h('footer', null, h('div', { class: 'wrap' },
        h('p', { class: 'footName' }, shop.name[state.lang]),
        h('p', null, shop.area[state.lang]),
        h('p', null, `${t().hours}: ${shop.hours[state.lang]}`),
        h('p', { class: 'footLinks' },
          h('a', { href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${shop.name.en} Ayodhya`)}`, target: '_blank', rel: 'noopener' }, t().map),
          h('a', { href: `https://wa.me/${shop.whatsapp}`, target: '_blank', rel: 'noopener' }, t().chat),
          h('a', { href: `dashboard.html?shop=${shopId}` }, t().owner),
          Object.keys(window.PHOTOS || {}).length ? h('a', { href: 'credits.html' }, t().credits) : null))),
    ];
  }

  function summary(list, sum) {
    return h('div', { class: 'card' },
      list.map((m) => h('div', { class: 'line' },
        h('span', null, m[state.lang], h('small', null, amount(m, m.units ?? state.cart[m.id]))),
        h('b', null, rupees(linePrice(m, m.units ?? state.cart[m.id]))))),
      h('div', { class: 'line total' }, h('span', null, t().total), h('span', { id: 'total' }, rupees(sum))));
  }

  const draft = {}; // what the customer has typed, kept while the page redraws
  function orderSection() {
    const list = chosen();
    if (!list.length) return h('section', { id: 'order', class: 'page' }, h('h2', { class: 'sign' }, t().order), h('p', { class: 'note', id: 'empty-box' }, t().emptyBox));
    const keep = (id) => ({ id, oninput: (e) => { draft[id] = e.target.value; } });
    const field = (id, label, input) => [h('label', { for: id }, label), input, h('p', { class: 'err', id: `${id}-err`, role: 'alert' })];
    const input = (id, props) => { const el = h(props.tag || 'input', { ...props, tag: null, ...keep(id), value: null }); el.value = draft[id] ?? props.value ?? ''; return el; };
    const form = h('form', { novalidate: true, onsubmit: submit },
      field('name', t().name, input('name', { autocomplete: 'name', maxlength: 40 })),
      field('phone', t().phone, input('phone', { inputmode: 'numeric', autocomplete: 'tel-national', maxlength: 10 })),
      field('date', t().date, input('date', { type: 'date', min: today(), value: draft.date ?? today() })),
      h('label', { for: 'time' }, t().time),
      (() => { const el = h('select', { id: 'time', onchange: (e) => { draft.time = e.target.selectedIndex; } }, t().slots.map((slot) => h('option', null, slot))); el.selectedIndex = draft.time || 0; return el; })(),
      shop.delivery ? [h('label', { id: 'how-label' }, t().how),
      h('div', { class: 'choice', role: 'group', 'aria-labelledby': 'how-label' }, ['pickup', 'delivery'].map((how) =>
        h('button', { type: 'button', id: how, 'aria-pressed': String(state.how === how), onclick: () => {
          state.how = how;
          for (const x of ['pickup', 'delivery']) document.getElementById(x).setAttribute('aria-pressed', String(x === how));
          document.getElementById('address-box').hidden = how !== 'delivery';
        } }, t()[how]))),
      h('div', { id: 'address-box', hidden: state.how !== 'delivery' }, field('address', t().address, input('address', { tag: 'textarea', maxlength: 160, autocomplete: 'street-address' })))] : h('p', { class: 'note', id: 'takeaway' }, t().takeaway),
      h('label', { for: 'note' }, t().note),
      input('note', { tag: 'textarea', maxlength: 160, placeholder: t().notePlace }),
      h('p', { class: 'err', id: 'form-err', role: 'alert' }),
      h('button', { class: 'primary wa', id: 'confirm' }, `${t().confirm}  ${rupees(total())}`));
    return h('section', { id: 'order', class: 'page' },
      h('h2', { class: 'sign' }, t().order), summary(list, total()), form);
  }

  let sending = false;
  async function submit(event) {
    event.preventDefault();
    const value = (id) => document.getElementById(id).value.trim();
    const errors = {
      name: value('name') ? '' : t().needName,
      phone: /^[6-9]\d{9}$/.test(value('phone')) ? '' : t().needPhone,
      date: /^\d{4}-\d\d-\d\d$/.test(value('date')) && value('date') >= today() ? '' : t().needDate,
      address: state.how === 'delivery' && !value('address') ? t().needAddress : '',
    };
    for (const [id, text] of Object.entries(errors)) { const el = document.getElementById(`${id}-err`); if (el) el.textContent = text; }
    const first = Object.keys(errors).find((id) => errors[id]);
    if (first) { document.getElementById(first).focus(); return; }
    if (sending) return;
    const sum = total();
    const order = {
      id: `${shopId[0].toUpperCase()}${String(Date.now()).slice(-5)}`, at: Date.now(), lang: state.lang,
      name: value('name'), phone: value('phone'), date: value('date'), time: value('time'), how: state.how,
      address: state.how === 'delivery' ? value('address') : '', note: value('note'),
      items: chosen().map((m) => ({ id: m.id, units: state.cart[m.id], price: m.price })), total: sum, advance: advanceFor(sum),
    };
    sending = true;
    window.open(waLink(order), '_blank', 'noopener'); // opened first: only a direct tap is allowed to open a new tab
    try { await window.db.addOrder(shopId, order); } catch (error) {
      console.warn('Order not saved', error);
      document.getElementById('form-err').textContent = t().saveError;
      return;
    } finally { sending = false; }
    state.order = order;
    state.how = 'pickup';
    for (const id of Object.keys(draft)) if (id !== 'name' && id !== 'phone') delete draft[id];
    state.cart = {};
    store.set('cart', {});
    go('done');
  }

  function message(order, list) {
    const [y, m, d] = order.date.split('-');
    return [
      `*${t().msgTitle}: ${shop.name[state.lang]}*`, `${t().bookingNo}: ${order.id}`, '',
      ...list.map((item) => `• ${item[state.lang]}: ${amount(item, item.units)} = ${rupees(linePrice(item, item.units))}`),
      `*${t().total}: ${rupees(order.total)}*`, order.advance ? `${t().advance}: ${rupees(order.advance)}` : '', '',
      `${t().name}: ${order.name}`, `${t().phone}: ${order.phone}`, `${t().date}: ${d}-${m}-${y}, ${order.time}`,
      `${t().how}: ${t()[order.how]}`, order.address ? `${t().address}: ${order.address}` : '', order.note ? `${t().noteWord}: ${order.note}` : '',
    ].filter((line, i, all) => line !== '' || all[i - 1] !== '').join('\n').trim();
  }

  const orderItems = (order) => order.items.map((item) => ({ ...menu.find((m) => m.id === item.id), price: item.price, units: item.units }));
  const waLink = (order) => `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(message(order, orderItems(order)))}`;

  // Table booking: its own small form, saved like an order with no dishes so the owner sees it on the dashboard.
  const table = {};
  function tableSection() {
    if (state.table) {
      const b = state.table;
      return h('section', { id: 'table', class: 'page done' },
        h('div', { class: 'tick' }, '✓'), h('h2', { class: 'sign' }, t().tableDone),
        h('p', { class: 'num' }, `${b.date.split('-').reverse().join('-')}, ${b.time}, ${b.guests} ${t().people}. ${t().bookingNo}: `, h('b', { id: 'table-id' }, b.id)),
        h('p', { class: 'note' }, t().tableInfo),
        h('a', { class: 'primary wa', id: 'table-wa', href: tableLink(b), target: '_blank', rel: 'noopener' }, t().send),
        h('p', { class: 'note' }, t().doneDemo),
        h('button', { type: 'button', class: 'back again', onclick: () => { state.table = null; document.getElementById('table').replaceWith(tableSection()); } }, t().tableAgain));
    }
    const input = (id, props) => { const el = h('input', { ...props, id: `t-${id}`, oninput: (e) => { table[id] = e.target.value; } }); el.value = table[id] ?? props.value ?? ''; return el; };
    const field = (id, label, control) => [h('label', { for: `t-${id}` }, label), control, h('p', { class: 'err', id: `t-${id}-err`, role: 'alert' })];
    const time = h('select', { id: 't-time', onchange: (e) => { table.time = e.target.selectedIndex; } }, t().slots.map((slot) => h('option', null, slot)));
    time.selectedIndex = table.time || 0;
    return h('section', { id: 'table', class: 'page' },
      h('h2', { class: 'sign' }, t().tableTitle), h('p', { class: 'note' }, t().tableSub),
      h('form', { novalidate: true, onsubmit: bookTable },
        field('name', t().name, input('name', { autocomplete: 'name', maxlength: 40 })),
        field('phone', t().phone, input('phone', { inputmode: 'numeric', autocomplete: 'tel-national', maxlength: 10 })),
        field('date', t().date.replace('चाहिए', 'आएँगे').replace('you need it', 'of your visit'), input('date', { type: 'date', min: today(), value: today() })),
        h('label', { for: 't-time' }, t().tableTime), time,
        field('guests', t().guests, input('guests', { inputmode: 'numeric', maxlength: 2 })),
        h('p', { class: 'err', id: 't-form-err', role: 'alert' }),
        h('button', { class: 'primary wa', id: 't-send' }, t().tableSend)));
  }
  const tableLink = (b) => `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent([`*${t().tableMsg}: ${shop.name[state.lang]}*`, `${t().bookingNo}: ${b.id}`, '',
    `${t().date}: ${b.date.split('-').reverse().join('-')}, ${b.time}`, `${t().guests}: ${b.guests}`, '', `${t().name}: ${b.name}`, `${t().phone}: ${b.phone}`].join('\n'))}`;
  let booking = false;
  async function bookTable(event) {
    event.preventDefault();
    const value = (id) => document.getElementById(`t-${id}`).value.trim();
    const guests = Number(value('guests'));
    const errors = {
      name: value('name') ? '' : t().needName,
      phone: /^[6-9]\d{9}$/.test(value('phone')) ? '' : t().needPhone,
      date: /^\d{4}-\d\d-\d\d$/.test(value('date')) && value('date') >= today() ? '' : t().needDate,
      guests: /^\d+$/.test(value('guests')) && guests >= 1 && guests <= 40 ? '' : t().needGuests,
    };
    for (const [id, text] of Object.entries(errors)) document.getElementById(`t-${id}-err`).textContent = text;
    const first = Object.keys(errors).find((id) => errors[id]);
    if (first) { document.getElementById(`t-${first}`).focus(); return; }
    if (booking) return;
    const b = { id: `T${String(Date.now()).slice(-5)}`, kind: 'table', at: Date.now(), lang: state.lang, name: value('name'), phone: value('phone'), date: value('date'),
      time: document.getElementById('t-time').value, guests, how: 'table', address: '', note: '', items: [], total: 0, advance: 0 };
    booking = true;
    window.open(tableLink(b), '_blank', 'noopener'); // opened first: only a direct tap is allowed to open a new tab
    try { await window.db.addOrder(shopId, b); } catch (error) {
      console.warn('Table booking not saved', error);
      document.getElementById('t-form-err').textContent = t().saveError;
      return;
    } finally { booking = false; }
    state.table = b;
    delete table.guests;
    document.getElementById('table').replaceWith(tableSection());
    document.getElementById('table').scrollIntoView();
  }

  function done() {
    const order = state.order;
    const list = orderItems(order);
    const upi = shop.upi && order.advance
      ? `upi://pay?pa=${encodeURIComponent(shop.upi)}&pn=${encodeURIComponent(shop.name.en)}&am=${order.advance}&cu=INR&tn=${encodeURIComponent(order.id)}` : '';
    return h('div', { class: 'page' },
      h('div', { class: 'done' }, h('div', { class: 'tick' }, '✓'), h('h2', { class: 'sign' }, t().done),
        h('p', { class: 'num' }, `${t().bookingNo}: `, h('b', { id: 'order-id' }, order.id))),
      summary(list, order.total),
      h('p', { class: 'note', id: 'done-info' }, t().doneInfo),
      h('a', { class: 'primary wa', id: 'whatsapp', href: waLink(order), target: '_blank', rel: 'noopener' }, t().send),
      h('p', { class: 'note' }, t().doneDemo),
      order.advance ? (upi ? h('a', { class: 'primary upi', href: upi }, t().payUpi(order.advance))
        : h('p', { class: 'note', id: 'advance' }, `${t().advance}: ${rupees(order.advance)}. ${t().upiDemo}`))
        : h('p', { class: 'note' }, t().payShop),
      h('button', { type: 'button', class: 'back again', onclick: () => go('home') }, t().again));
  }

  function go(view) { state.view = view; render(); window.scrollTo(0, 0); }

  function render(keepScroll) {
    const y = window.scrollY;
    document.documentElement.lang = state.lang;
    document.documentElement.style.setProperty('--main', shop.theme.main);
    document.documentElement.style.setProperty('--deep', shop.theme.deep);
    document.title = `${shop.name[state.lang]}, ${shop.area[state.lang]}`;
    const app = document.getElementById('app');
    app.className = state.view === 'home' && !keepScroll ? 'fresh' : '';
    app.replaceChildren(
      h('p', { class: 'demo' }, t().demo),
      h('header', { class: 'top' }, h('div', { class: 'wrap' },
        h('div', { class: 'brand' }, h('h1', null, shop.name[state.lang]), h('p', null, shop.tagline[state.lang])),
        h('a', { class: 'lang waTop', href: `https://wa.me/${shop.whatsapp}`, target: '_blank', rel: 'noopener' }, t().waShort),
        h('button', { type: 'button', class: 'lang', id: 'lang', onclick: () => { state.lang = state.lang === 'hi' ? 'en' : 'hi'; store.set('lang', state.lang); render(true); } }, t().other))),
      ...(state.view === 'done' && state.order ? [done()] : home()));
    if (!(state.view === 'done' && state.order)) state.view = 'home';
    renderBar();
    if (keepScroll) window.scrollTo(0, y);
  }

  // Wait for the shop's latest prices, but never more than 3 seconds, then draw the page.
  Promise.race([window.db.getMenuChanges(shopId), new Promise((ok) => setTimeout(() => ok({}), 3000))])
    .then(applyChanges, (error) => console.warn('Using the standard menu', error))
    .then(() => render());
})();
