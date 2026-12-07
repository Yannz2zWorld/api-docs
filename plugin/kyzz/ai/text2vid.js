'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Text to Video (TXT2VID)",
  category: "Ai",
  path: "/api/ai/text2vid",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Generate video AI menggunakan t2v.aritek.app dengan auto-rotate kuota guest",
  parameters: [{"name":"prompt","required":true,"example":"cewe cantik di Padang rumput style anime"},{"name":"ratio","required":false,"example":"16:9","description":"pilihan: auto, 1:1, 16:9, 9:16"},{"name":"sound","required":false,"example":"1"},{"name":"json","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/text2vid", 'GET', values, cdn);
  }
};
