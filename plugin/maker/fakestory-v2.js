'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Fake Story",
  category: "Maker",
  path: "/api/maker/fakestory-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Generate gambar Instagram Story realistis dengan nickname, teks, dan foto profil custom",
  parameters: [{"name":"nickname","required":true,"example":"Saurus","description":"Nama pengguna yang ditampilkan di story"},{"name":"text","required":true,"example":"Haii haloo semuanya!","description":"Isi teks story yang ingin ditampilkan"},{"name":"pp","required":false,"example":"https://c.top4top.io/p_3815w0ycy1.jpg","description":"URL foto profil pengguna story"}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/fakestory", 'GET', values, cdn);
  }
};
