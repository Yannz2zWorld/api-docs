'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Pinterest",
  category: "Search",
  path: "/api/search/pinterest-v4",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Pinterest Official v3 API untuk mencari pin, stalk profil user, atau pencarian visual lens.",
  parameters: [{"name":"q","required":true,"example":"anime wallpaper","description":"Keyword pencarian pin di Pinterest (atau username jika action=stalk)"},{"name":"action","required":false,"example":"search","description":"Pilihan aksi: search, stalk, lens"},{"name":"limit","required":false,"example":"10","description":"Batas jumlah hasil (default 10)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/v2/pinterest", 'GET', values, cdn);
  }
};
