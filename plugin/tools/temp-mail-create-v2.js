'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "TempMail Create",
  category: "Tools",
  path: "/api/tools/temp-mail/create-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Generate alamat email gratis sementara (Disposable Temp Mail) secara instan",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/tools/tempmail-create", 'GET', values, cdn);
  }
};
