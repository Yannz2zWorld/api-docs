'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Zedge Wallpapers",
  category: "Image",
  path: "/api/image/zedge",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil wallpaper dari Zedge berdasarkan kategori pilihan",
  parameters: [{"name":"kategori","required":false,"example":"sexy-anime-girls","description":"pilihan: sexy-anime-girls, cool-anime, cute-anime-girls, anime-hd, anime, gaming, cars, aesthetic, animals, drawings, cartoon, vintage, minimalist, jdm, valorant, marvel"},{"name":"limit","required":false,"example":"24"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/image/zedge", 'GET', values, cdn);
  }
};
