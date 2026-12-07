'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Eporner Download",
  category: "Nsfw",
  path: "/api/nsfw/eporner/download",
  method: 'GET',
  premium: 'SULTAN',
  source: 'kyzz',
  description: "Ambil detail video dan link download MP4 langsung (1080p, 720p, 480p, 360p, 240p) dari URL Eporner",
  parameters: [{"name":"url","required":true,"example":"https://www.eporner.com/video-yZxre4JFqCC/amina-takasaki-gets-railed-in-heruunlock-full-access-at/"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/nsfw/eporner/download", 'GET', values, cdn);
  }
};
