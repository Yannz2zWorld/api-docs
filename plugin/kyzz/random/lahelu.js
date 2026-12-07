'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Random Lahelu Meme",
  category: "Random",
  path: "/api/random/lahelu",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan meme acak dari Lahelu Indonesia beserta gambar/video dan detailnya",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/random/lahelu", 'GET', values, cdn);
  }
};
