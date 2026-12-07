'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "sub4unlock Bypass",
  category: "Bypass",
  path: "/api/bypass/sub4unlock-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Melewati halaman sub4unlock (shortlink unlock) dan mengambil URL tujuan akhir tanpa perlu menyelesaikan langkah apapun. Mendukung URL lengkap sub4unlock maupun short ID mentah.",
  parameters: [{"name":"url","required":true,"example":"https://sub4unlock.com/S/16yhy","description":"URL sub4unlock lengkap (mis. https://sub4unlock.com/S/abc123) atau short ID mentah (mis. abc123)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/bypass/sub4unlock", 'GET', values, cdn);
  }
};
