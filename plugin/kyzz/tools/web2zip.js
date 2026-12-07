'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Web to ZIP",
  category: "Tools",
  path: "/api/tools/web2zip",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Download seluruh halaman website (HTML, CSS, JS, Gambar) menjadi file ZIP",
  parameters: [{"name":"url","required":true,"example":"https://example.com"},{"name":"rename_assets","required":false},{"name":"save_structure","required":false},{"name":"mobile_version","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/web2zip", 'GET', values, cdn);
  }
};
