'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Webnovel Chapter",
  category: "Novel",
  path: "/api/novel/webnovel/chapter",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil teks bacaan chapter dari Webnovel berdasarkan tautan chapter",
  parameters: [{"name":"url","required":true,"example":"https://www.webnovel.com/book/shadow-slave_22196546206090805/nightmare-begins_59583457017254387"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/webnovel/chapter", 'GET', values, cdn);
  }
};
