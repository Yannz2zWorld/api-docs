'use strict';
const { proxyPitucode } = require('../../lib/pitucodeProxy');

// link undangan dari sumbernya kadang masih ada "&amp;", dibenerin jadi "&"
function fixLink(linkText) {
  return String(linkText || '').replace(/&amp;/g, '&');
}

module.exports = {
  name: 'WA Group Search v2',
  category: 'Search',
  path: '/api/search/wagroupv2',
  method: 'GET',
  premium: false,
  source: 'pitucode',
  description: 'Cari grup WhatsApp & Telegram Indonesia terbaru, bisa disaring per platform dan kategori grup',
  parameters: [
    { name: 'query', required: false, description: 'kata kunci (kosongin buat grup terbaru)', example: 'jkt' },
    { name: 'limit', required: false, description: 'jumlah hasil 1-10 (default 10)' },
    { name: 'platform', required: false, description: 'whatsapp / telegram' },
    { name: 'category', required: false, description: 'kategori grup, contoh: Hiburan, Pekerjaan' }
  ],
  async run({ values }) {
    const limitNumber = Math.min(10, Math.max(1, Number.parseInt(values.limit, 10) || 10));
    const sourceValues = { limit: limitNumber };
    if (values.query) sourceValues.q = values.query;
    const groupList = await proxyPitucode('/grupkunet-scraper', sourceValues);
    const wantedPlatform = String(values.platform || '').trim().toLowerCase();
    const wantedCategory = String(values.category || '').trim().toLowerCase();
    return (Array.isArray(groupList) ? groupList : [])
      .filter((groupItem) => !wantedPlatform || String(groupItem.platform).toLowerCase() === wantedPlatform)
      .filter((groupItem) => !wantedCategory || String(groupItem.category).toLowerCase() === wantedCategory)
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
