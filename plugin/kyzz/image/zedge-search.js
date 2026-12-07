'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Zedge Wallpaper Search",
  category: "Image",
  path: "/api/image/zedge/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari wallpaper di Zedge berdasarkan kata kunci pencarian",
  parameters: [{"name":"query","required":true,"example":"anime"},{"name":"limit","required":false,"example":"24"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/zedge/search", 'GET', values, cdn);
  }
};
