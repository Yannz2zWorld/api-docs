'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NovelBin Chapter",
  category: "Novel",
  path: "/api/novel/novelbin/chapter",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengambil isi teks bacaan chapter novel dari NovelBin",
  parameters: [{"name":"url","required":true,"example":"/heaven-officials-blessing/chapter-1.html"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/novelbin/chapter", 'GET', values, cdn);
  }
};
