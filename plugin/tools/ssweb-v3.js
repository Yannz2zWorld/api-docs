'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Screenshot Website",
  category: "Tools",
  path: "/api/tools/ssweb-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ambil screenshot halaman website (Desktop / Mobile / Full Page) menjadi gambar PNG.",
  parameters: [{"name":"url","required":true,"example":"https://example.com","description":"URL website target (http/https)"},{"name":"device","required":false,"example":"desktop","description":"Ukuran layar (desktop atau mobile)"},{"name":"full","required":false,"example":"true","description":"true untuk screenshot seluruh halaman ke bawah"}],
  async run({ values, cdn }) {
    return proxyDinonic("/tools/ssweb", 'GET', values, cdn);
  }
};
