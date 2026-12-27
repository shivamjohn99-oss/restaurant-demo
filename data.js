// One place for saving and loading orders and menu changes.
// With no Supabase details in shops.js it runs in demo mode and keeps everything in this browser.
(function () {
  const cfg = window.SUPABASE || {};
  const online = !!(cfg.url && cfg.anonKey);
  const read = (shop, k, fallback) => { try { return JSON.parse(localStorage.getItem(`dk.${shop}.${k}`)) ?? fallback; } catch { return fallback; } };
  const write = (shop, k, value) => localStorage.setItem(`dk.${shop}.${k}`, JSON.stringify(value)); // throws if storage is full
  const DEMO_PIN = '1234';

  const local = {
    async getMenuChanges(shop) { return read(shop, 'menu', {}); },
    async saveMenuChange(shop, item, change) { const all = read(shop, 'menu', {}); all[item] = { ...all[item], ...change }; write(shop, 'menu', all); },
    async addOrder(shop, order) { write(shop, 'orders', [...read(shop, 'orders', []), { ...order, status: 'new' }]); },
    async listOrders(shop) { return read(shop, 'orders', []).map((o) => ({ ...o, key: o.id, status: o.status || 'new' })); },
    async setStatus(shop, key, status) { write(shop, 'orders', read(shop, 'orders', []).map((o) => (o.id === key ? { ...o, status } : o))); },
    async signIn(shop, { pin }) { if (pin !== DEMO_PIN) throw new Error('wrong'); sessionStorage.setItem(`dk.${shop}.in`, '1'); },
    async signedIn(shop) { return sessionStorage.getItem(`dk.${shop}.in`) === '1'; },
    async signOut(shop) { sessionStorage.removeItem(`dk.${shop}.in`); },
  };

  let client;
  async function sb() {
    if (client) return client;
    await new Promise((ok, bad) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
      s.onload = ok; s.onerror = () => bad(new Error('offline'));
      document.head.append(s);
    });
    client = window.supabase.createClient(cfg.url, cfg.anonKey);
    return client;
  }
  const check = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
  // The access rules in supabase/schema.sql decide who may do what; nothing here is trusted by the database.
  const remote = {
    async getMenuChanges(shop) {
      const rows = check(await (await sb()).from('menu_changes').select('item,price,out').eq('shop', shop));
      return Object.fromEntries(rows.map((r) => [r.item, { price: r.price || undefined, out: !!r.out }]));
    },
    async saveMenuChange(shop, item, change) {
      const now = (await remote.getMenuChanges(shop))[item] || {};
      const next = { ...now, ...change };
      check(await (await sb()).from('menu_changes').upsert({ shop, item, price: next.price ?? null, out: !!next.out }));
    },
    async addOrder(shop, order) { check(await (await sb()).from('orders').insert({ shop, code: order.id, status: 'new', data: order })); },
    async listOrders(shop) {
      const rows = check(await (await sb()).from('orders').select('pk,status,data').eq('shop', shop).order('pk', { ascending: false }).limit(500));
      return rows.map((r) => ({ ...r.data, key: r.pk, status: r.status }));
    },
    async setStatus(shop, key, status) { check(await (await sb()).from('orders').update({ status }).eq('pk', key).eq('shop', shop)); },
    async signIn(shop, { email, password }) { check(await (await sb()).auth.signInWithPassword({ email, password })); },
    async signedIn() { return !!check(await (await sb()).auth.getSession()).session; },
    async signOut() { await (await sb()).auth.signOut(); },
  };

  window.db = { online, demoPin: DEMO_PIN, ...(online ? remote : local) };
})();
