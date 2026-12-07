'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "NPM Package Info",
  category: "Downloader",
  path: "/api/download/npm-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Mengambil info & link download package dari NPM registry.",
  parameters: [{"name":"package","required":true,"example":"axios","description":"Nama package NPM"},{"name":"version","required":false,"example":"latest","description":"Versi package (default: latest)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/download/npm", 'GET', values, cdn);
  }
};
