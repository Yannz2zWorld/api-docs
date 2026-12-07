'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dracinema Detail",
  category: "Streaming",
  path: "/api/streaming/dracinema/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail film/drama Dracinema, sinopsis, genre, dan daftar episode",
  parameters: [{"name":"url","required":true,"example":"mahkota-cahaya-untuk-istri-apollo-ns-2064962492755087362"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/dracinema/detail", 'GET', values, cdn);
  }
};
