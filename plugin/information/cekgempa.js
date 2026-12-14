'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Cek Gempa BMKG",
  category: "Information",
  path: "/api/information/cekgempa",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve the latest earthquake monitoring data from BMKG Indonesia.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/info/cekgempa', 'GET', values, cdn);
  }
};
