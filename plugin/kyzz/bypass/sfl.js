'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bypass SFL",
  category: "Bypass",
  path: "/api/bypass/sfl",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Bypass short link sfl.gl, dapatkan URL tujuan aslinya",
  parameters: [{"name":"url","required":true,"example":"https://sfl.gl/0eqRw7l"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/bypass/sfl", 'GET', values, cdn);
  }
};
