'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Sub2Unlock Bypass",
  category: "Bypass",
  path: "/api/bypass/sub2unlock-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Melewati halaman sub2unlock.io/.com/.net/.me/.pro dan mengambil URL tujuan akhir tanpa perlu menyelesaikan langkah sosial apapun. Mendukung URL lengkap maupun short ID mentah.",
  parameters: [{"name":"url","required":true,"example":"https://sub2unlock.io/XPjyv","description":"URL lengkap Sub2Unlock (semua TLD didukung) atau short ID mentah"}],
  async run({ values, cdn }) {
    return proxyDinonic("/bypass/sub2unlock", 'GET', values, cdn);
  }
};
