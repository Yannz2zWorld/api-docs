'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Eporner Detail",
  category: "Nsfw",
  path: "/api/nsfw/eporner/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail video, deskripsi, poster, durasi, tag, dan video terkait dari Eporner",
  parameters: [{"name":"url","required":true,"example":"https://www.eporner.com/video-yZxre4JFqCC/amina-takasaki-gets-railed-in-heruunlock-full-access-at/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/eporner/detail", 'GET', values, cdn);
  }
};
