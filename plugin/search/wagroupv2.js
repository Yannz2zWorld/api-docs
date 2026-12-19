'use strict';
const { proxyPitucode } = require('../../lib/pitucodeProxy');

// jumlah grup yang diambil dari sumber sebelum diacak
const SOURCE_POOL = 300;

// hasil terakhir yang berhasil, dipakai kalau sumber lagi kosong
const POOL_CACHE_MS = 10 * 60 * 1000;
let cachedPool = { list: [], savedAt: 0 };

// sumber sering jawab kosong, jadi dicoba ulang sampai 3 kali
async function fetchPool() {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const groupList = await proxyPitucode('/grupkunet-scraper', { limit: SOURCE_POOL });
      if (Array.isArray(groupList) && groupList.length) {
        // digabung sama simpanan lama biar pilihan acaknya tetap banyak
        const knownLinks = new Set(groupList.map((groupItem) => groupItem.invite_url));
        const oldGroups = cachedPool.list.filter((groupItem) => !knownLinks.has(groupItem.invite_url));
        cachedPool = { list: groupList.concat(oldGroups).slice(0, 500), savedAt: Date.now() };
        return cachedPool.list;
      }
    } catch (error) {
      lastError = error;
    }
    await new Promise((resolve) => setTimeout(resolve, 700 * attempt));
  }
  if (cachedPool.list.length && Date.now() - cachedPool.savedAt < POOL_CACHE_MS) return cachedPool.list;
  throw lastError || new Error('Grup tidak ditemukan.');
}

// link undangan dari sumbernya kadang masih ada "&amp;", dibenerin jadi "&"
function fixLink(linkText) {
  return String(linkText || '').replace(/&amp;/g, '&');
}

// acak urutan grup biar tiap request hasilnya beda
function shuffleList(groupList) {
  const shuffled = groupList.slice();
  for (let index = shuffled.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

module.exports = {
  name: 'WA Group Search v2',
  category: 'Search',
  path: '/api/search/wagroupv2',
  method: 'GET',
  premium: false,
  source: 'pitucode',
  description: 'Grup WhatsApp Indonesia acak dari Grupku.net, bisa pakai kata kunci dan kategori',
  parameters: [
    { name: 'query', required: false, description: 'kata kunci (kosongin buat grup acak)', example: 'teman' },
    { name: 'limit', required: false, description: 'jumlah hasil 1-30 (default 10)' },
    { name: 'category', required: false, description: 'kategori grup, contoh: Hiburan, Pekerjaan' }
  ],
  async run({ values }) {
    const limitNumber = Math.min(30, Math.max(1, Number.parseInt(values.limit, 10) || 10));
    // pencarian q di sumber kadang kosong, jadi kata kunci disaring di sini
    const groupList = await fetchPool();
    const wantedQuery = String(values.query || '').trim().toLowerCase();
    const wantedCategory = String(values.category || '').trim().toLowerCase();
    const filteredList = (Array.isArray(groupList) ? groupList : [])
      .filter((groupItem) => /chat\.whatsapp\.com/i.test(groupItem.invite_url || ''))
      .filter((groupItem) => !wantedQuery || [groupItem.title, groupItem.description, groupItem.category].join(' ').toLowerCase().includes(wantedQuery))
      .filter((groupItem) => !wantedCategory || String(groupItem.category).toLowerCase() === wantedCategory);
    return shuffleList(filteredList)
      .slice(0, limitNumber)
      .map((groupItem) => ({
        name: groupItem.title,
        platform: groupItem.platform,
        category: groupItem.category,
        tags: groupItem.tags || [],
        link: fixLink(groupItem.invite_url),
        description: groupItem.description || '',
        date: groupItem.date,
        image: groupItem.icon_url,
        page: groupItem.page_url
      }));
  }
};
