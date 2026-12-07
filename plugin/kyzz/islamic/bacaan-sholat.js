'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bacaan Sholat",
  category: "Islamic",
  path: "/api/islamic/bacaan-sholat",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Kumpulan bacaan shalat lengkap (Iftitah, Al-Fatihah, Ruku, I'tidal, Sujud, Tasyahud, Salam) beserta arab, latin, dan terjemahan",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/islamic/bacaan-sholat", 'GET', values, cdn);
  }
};
