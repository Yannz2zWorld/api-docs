'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Indowebnovel Chapter",
  category: "Novel",
  path: "/api/novel/indowebnovel/chapter",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Baca teks isi chapter novel bahasa Indonesia dari Indowebnovel",
  parameters: [{"name":"url","required":true,"example":"https://indowebnovel.id/shadow-slave-chapter-3068-tainted-jade-bahasa-indonesia/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/indowebnovel/chapter", 'GET', values, cdn);
  }
};
