'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Pakustadz",
  category: "Maker",
  path: "/api/maker/ustadz-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Membuat kata kata ustadz",
  parameters: [{"name":"teks","required":true,"example":"Pak ustad, apa hukumnya menyukai anime","description":"Teks kata-kata yang ingin ditampilkan dalam gaya ustadz"}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/pakustadz", 'GET', values, cdn);
  }
};
