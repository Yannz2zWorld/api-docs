'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Fake Chat TikTok",
  category: "Canvas",
  path: "/api/canvas/fake-chat-tiktok",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar fake chat TikTok",
  parameters: [{"name":"avatar","required":false,"description":"link file (gambar / video / audio)"},{"name":"username","required":false,"example":"Kyuu"},{"name":"text","required":false,"example":"Halo, ini contoh chat TikTok palsu"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/fake-chat-tiktok", 'POST', values, cdn, ["avatar"]);
  }
};
