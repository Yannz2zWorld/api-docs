'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'HTML to Image',
  category: 'Tools',
  path: '/api/tools/html2img',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Convert HTML and CSS to image',
  parameters: [{"name": "html", "required": true}, {"name": "css", "required": false}, {"name": "width", "required": false}, {"name": "height", "required": false}, {"name": "font", "required": false}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/html2img', 'GET', values, cdn);
  }
};
