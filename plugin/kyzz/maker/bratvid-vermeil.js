'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Vermeil Brat Video",
  category: "Maker",
  path: "/api/maker/bratvid-vermeil",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat video animasi teks Vermeil Brat MP4 dengan teks custom",
  parameters: [{"name":"text","required":true,"example":"Watashi wa Verumei. Aruto no tsukaima no akuma yo."}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/maker/bratvid-vermeil", 'GET', values, cdn);
  }
};
