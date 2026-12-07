'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Kliknovel Chapter",
  category: "Novel",
  path: "/api/novel/kliknovel/chapter",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Baca teks bab novel dari Kliknovel",
  parameters: [{"name":"url","required":true,"example":"https://kliknovel.com/baca/dracula/bab-1-jurnal-jonathan-harker/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/kliknovel/chapter", 'GET', values, cdn);
  }
};
