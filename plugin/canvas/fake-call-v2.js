'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Fake Call",
  category: "Canvas",
  path: "/api/canvas/fake-call-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Generator screenshot panggilan WhatsApp / telepon masuk realistis",
  parameters: [{"name":"name","required":true,"example":"Ayang ❤️","description":"Nama pemanggil yang ditampilkan di layar call"},{"name":"time","required":true,"example":"05:20","description":"Durasi panggilan (format mm:ss)"},{"name":"pp","required":true,"example":"https://c.top4top.io/p_3815w0ycy1.jpg","description":"URL foto profil yang sedang menelepon"}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/fakecall", 'GET', values, cdn);
  }
};
