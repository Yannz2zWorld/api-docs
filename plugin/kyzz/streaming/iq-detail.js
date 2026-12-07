'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "iQIYI Detail",
  category: "Streaming",
  path: "/api/streaming/iq-detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail lengkap drama, movie, anime, variety show, episode list, cast, & rating dari iQIYI",
  parameters: [{"name":"url","required":true,"example":"https://www.iq.com/album/only-for-love-2023-28vzphj712x?lang=en_us"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/iq-detail", 'GET', values, cdn);
  }
};
