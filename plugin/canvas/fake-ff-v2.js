'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Fake Free Fire",
  category: "Canvas",
  path: "/api/canvas/fake-ff-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Membuat fake lobby Free Fire dengan nama dan lobby kustom.",
  parameters: [{"name":"username","required":true,"example":"Saurus","description":"Username / Nickname Free Fire"},{"name":"lobby","required":false,"example":"30","description":"Nomor lobby (1-30)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/fakeff", 'GET', values, cdn);
  }
};
