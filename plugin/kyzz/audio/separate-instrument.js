'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Audio Separate Instrumental",
  category: "Audio",
  path: "/api/audio/separate-instrument",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ekstrak dan pisahkan musik/instrumental dari audio/video menggunakan model AI VMS 5.0",
  parameters: [{"name":"url","required":true,"example":"https://files.catbox.moe/example.mp3"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/audio/separate-instrument", 'GET', values, cdn);
  }
};
