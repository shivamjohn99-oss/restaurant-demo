// Everything the restaurant can change lives in this file: name, phone, timings and the menu.
// Demo data: the details, dishes and prices below are samples until the owner confirms them.

// Online database. Leave both empty for demo mode (everything stays in the browser).
// Only the project URL and the anon public key go here. Never the service_role key or the database password.
window.SUPABASE = { url: '', anonKey: '' };

window.SHOPS = {
  dastarkhwan: {
    name: { hi: 'दस्तरख़्वान', en: 'Dastarkhwan' },
    tagline: { hi: 'अवध का शाही स्वाद', en: 'The royal taste of Awadh' },
    area: { hi: 'रिकाबगंज, अयोध्या', en: 'Rikabganj, Ayodhya' },
    hours: { hi: 'रोज़ दोपहर 12 से रात 11 बजे', en: 'Every day, 12 noon to 11 pm' },
    whatsapp: '', // number with country code, e.g. 919876543210. Empty: the customer picks the chat.
    upi: '',
    // Home delivery. Kept off: in January 2026 Ayodhya banned online delivery of non-veg food near the temple.
    // Turn on only if the restaurant is allowed to deliver.
    delivery: false,
    theme: { main: '#8E1B2C', deep: '#0F3D2E' },
  },
};

window.CATEGORIES = [
  { id: 'all', hi: 'सब', en: 'All' },
  { id: 'kebab', hi: 'कबाब और तंदूर', en: 'Kebabs and tandoor' },
  { id: 'main', hi: 'क़ोरमा और सालन', en: 'Korma and curries' },
  { id: 'rice', hi: 'बिरयानी', en: 'Biryani' },
  { id: 'bread', hi: 'रोटियाँ', en: 'Breads' },
  { id: 'sweet', hi: 'मीठा और ठंडा', en: 'Sweets and drinks' },
];

// veg: true shows the green mark, false the brown non-veg mark. Price is for one plate (one piece for breads).
window.MENU = [
  { id: 'galouti', cat: 'kebab', hi: 'गलौटी कबाब', en: 'Galouti kebab', price: 320, unit: 'plate', veg: false, tag: { hi: 'मुँह में घुल जाए', en: 'Melts in the mouth' } },
  { id: 'seekh', cat: 'kebab', hi: 'सीख कबाब', en: 'Seekh kebab', price: 300, unit: 'plate', veg: false },
  { id: 'chickentikka', cat: 'kebab', hi: 'चिकन टिक्का', en: 'Chicken tikka', price: 320, unit: 'plate', veg: false },
  { id: 'tandoori', cat: 'kebab', hi: 'तंदूरी चिकन (आधा)', en: 'Tandoori chicken (half)', price: 340, unit: 'plate', veg: false, tag: { hi: 'तंदूर से सीधे', en: 'Straight from the tandoor' } },
  { id: 'kathi', cat: 'kebab', hi: 'कबाब पराठा रोल', en: 'Kebab paratha roll', price: 180, unit: 'piece', veg: false },
  { id: 'paneertikka', cat: 'kebab', hi: 'पनीर टिक्का', en: 'Paneer tikka', price: 260, unit: 'plate', veg: true },
  { id: 'qorma', cat: 'main', hi: 'मटन क़ोरमा', en: 'Mutton korma', price: 420, unit: 'plate', veg: false, tag: { hi: 'सबसे ज़्यादा पसंद', en: 'Most loved' } },
  { id: 'nihari', cat: 'main', hi: 'निहारी', en: 'Nihari', price: 400, unit: 'plate', veg: false, tag: { hi: 'रात भर पकी', en: 'Cooked overnight' } },
  { id: 'roganjosh', cat: 'main', hi: 'रोग़न जोश', en: 'Rogan josh', price: 430, unit: 'plate', veg: false },
  { id: 'butterchicken', cat: 'main', hi: 'बटर चिकन', en: 'Butter chicken', price: 380, unit: 'plate', veg: false },
  { id: 'shahipaneer', cat: 'main', hi: 'शाही पनीर', en: 'Shahi paneer', price: 290, unit: 'plate', veg: true },
  { id: 'dal', cat: 'main', hi: 'दाल मखनी', en: 'Dal makhani', price: 240, unit: 'plate', veg: true },
  { id: 'muttonbiryani', cat: 'rice', hi: 'मटन दम बिरयानी', en: 'Mutton dum biryani', price: 380, unit: 'plate', veg: false, tag: { hi: 'दम पर पकी', en: 'Slow cooked on dum' } },
  { id: 'chickenbiryani', cat: 'rice', hi: 'चिकन दम बिरयानी', en: 'Chicken dum biryani', price: 320, unit: 'plate', veg: false },
  { id: 'pulao', cat: 'rice', hi: 'ज़ाफ़रानी पुलाव', en: 'Saffron pulao', price: 190, unit: 'plate', veg: true },
  { id: 'raita', cat: 'rice', hi: 'रायता', en: 'Raita', price: 80, unit: 'plate', veg: true },
  { id: 'sheermal', cat: 'bread', hi: 'शीरमाल', en: 'Sheermal', price: 60, unit: 'piece', veg: true, tag: { hi: 'अवध की ख़ास रोटी', en: 'Awadh\u2019s own bread' } },
  { id: 'rumali', cat: 'bread', hi: 'रुमाली रोटी', en: 'Rumali roti', price: 25, unit: 'piece', veg: true },
  { id: 'naan', cat: 'bread', hi: 'बटर नान', en: 'Butter naan', price: 50, unit: 'piece', veg: true },
  { id: 'paratha', cat: 'bread', hi: 'उल्टे तवे का पराठा', en: 'Ulte tawe ka paratha', price: 55, unit: 'piece', veg: true },
  { id: 'phirni', cat: 'sweet', hi: 'फिरनी', en: 'Phirni', price: 110, unit: 'plate', veg: true },
  { id: 'zarda', cat: 'sweet', hi: 'ज़र्दा', en: 'Zarda', price: 120, unit: 'plate', veg: true },
  { id: 'kulfi', cat: 'sweet', hi: 'कुल्फी', en: 'Kulfi', price: 100, unit: 'plate', veg: true },
  { id: 'lassi', cat: 'sweet', hi: 'मलाई लस्सी', en: 'Malai lassi', price: 90, unit: 'plate', veg: true },
];
