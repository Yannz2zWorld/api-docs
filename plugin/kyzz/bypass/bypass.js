'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bypass Unlock",
  category: "Bypass",
  path: "/api/bypass/bypass",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Bypass berbagai link shortener (linkvertise, sfl.gl, adf.ly, ouo, dll) dan dapatkan URL aslinya",
  parameters: [{"name":"url","required":true,"example":"https://linkvertise.com/519136/resource-pack-hd?o=sharing"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/bypass/bypass", 'GET', values, cdn);
  }
};
