'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "DramaBox Stream",
  category: "Streaming",
  path: "/api/streaming/dramabox/stream",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil URL streaming video HLS (.m3u8) / MP4 DramaBox beserta hasil probe resolusi, codec, bitrate, subtitle, dan status akses episode",
  parameters: [{"name":"drama_id","required":true,"example":"41000119953"},{"name":"episode","required":false,"example":"1"},{"name":"locale","required":false,"example":"in","description":"pilihan: in, en, zhHans, ko, zh, es, ja, de, fr, pt, ar, th, tl, vi, it, tr, pl"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/dramabox/stream", 'GET', values, cdn);
  }
};
