'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Samehadaku Batch",
  category: "Anime",
  path: "/api/anime/samehadaku/batch",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Get list of all anime batches, or get download links for a specific batch if url is provided",
  parameters: [{"name":"url","required":false,"example":"https://samehadaku.me/anime/oshi-no-ko-2nd-season/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/samehadaku/batch", 'GET', values, cdn);
  }
};
