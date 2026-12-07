'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Fake ML",
  category: "Canvas",
  path: "/api/canvas/fake-ml-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Generate Fake Mobile Legends Lobby/Profile via AnaBot ML-Fake Maker",
  parameters: [{"name":"username","required":true},{"name":"avatar","required":true},{"name":"rank","required":false,"example":"imo"},{"name":"border","required":false,"example":"0"}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/fakeml", 'GET', values, cdn);
  }
};
