'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Audio Separate Vocal",
  category: "Audio",
  path: "/api/audio/separate-vocal",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ekstrak dan pisahkan suara vokal dari audio/video menggunakan model AI VMS 5.0",
  parameters: [{"name":"url","required":true,"example":"https://files.catbox.moe/example.mp3"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/audio/separate-vocal", 'GET', values, cdn);
  }
};
