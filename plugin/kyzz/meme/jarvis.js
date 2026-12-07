'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Meme Jarvis",
  category: "Meme",
  path: "/api/meme/jarvis",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Generate meme \"Jarvis, tolong...\" — teks jadi kotak putih di atas gambar template",
  parameters: [{"name":"text","required":true,"example":"Jarvis, tolong nyalain lampu kamar"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/meme/jarvis", 'GET', values, cdn);
  }
};
