'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NontonAnimeID Iframe",
  category: "Anime",
  path: "/api/anime/nontonanimeid/iframe",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Selesaikan AJAX request untuk mendapatkan link URL video iframe dari server player tertentu",
  parameters: [{"name":"post_id","required":false,"example":"12345"},{"name":"nume","required":false,"example":"1"},{"name":"type","required":false,"example":"server_type"},{"name":"nonce","required":false,"example":"abcde"},{"name":"ajax_url","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/nontonanimeid/iframe", 'GET', values, cdn);
  }
};
