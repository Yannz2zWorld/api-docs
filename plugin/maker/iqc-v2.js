'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "iqc",
  category: "Maker",
  path: "/api/maker/iqc-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "IQC iPhone quoted image generator via NAPI Canvas (text + time + image)",
  parameters: [{"name":"time","required":true},{"name":"text","required":true},{"name":"imageUrl","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/iqc", 'GET', values, cdn);
  }
};
