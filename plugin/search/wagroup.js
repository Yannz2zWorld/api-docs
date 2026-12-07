'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

// nama negara dari sumber pakai garis bawah (United_States), disamain jadi huruf kecil pakai spasi
function normalizeCountry(countryText) {
  return String(countryText || '').replace(/_/g, ' ').trim().toLowerCase();
}

// country boleh nama negara (Indonesia) atau kode 2 huruf (ID)
function readWantedCountry(countryInput) {
  const countryText = String(countryInput || '').trim();
  if (/^[A-Za-z]{2}$/.test(countryText)) {
    const countryNames = new Intl.DisplayNames(['en'], { type: 'region' });
    return normalizeCountry(countryNames.of(countryText.toUpperCase()));
  }
  return normalizeCountry(countryText);
}

module.exports = {
  name: 'WA Group Search',
  category: 'Search',
  path: '/api/search/wagroup',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: 'Cari grup WhatsApp publik berdasarkan kata kunci, bisa disaring per negara',
  parameters: [
    { name: 'query', required: true, description: 'kata kunci pencarian' },
    { name: 'page', required: false, description: 'halaman (default 1)' },
    { name: 'country', required: false, description: 'negara grup, nama atau kode 2 huruf (contoh: Indonesia / ID)' }
  ],
  async run({ values, cdn }) {
    const { country, ...sourceValues } = values;
    const groupList = await proxyTheresav('/api/search/wagroup', 'GET', sourceValues, cdn);
    if (!country || !Array.isArray(groupList)) return groupList;
    const wantedCountry = readWantedCountry(country);
    return groupList.filter((groupItem) => normalizeCountry(groupItem.country) === wantedCountry);
  }
};
