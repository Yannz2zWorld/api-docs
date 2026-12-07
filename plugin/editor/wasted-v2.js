'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Wasted",
  category: "Editor",
  path: "/api/editor/wasted-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Generate efek \"Wasted\" Gta.",
  parameters: [{"name":"url","required":true,"example":"https://i.ibb.co.com/ZzQmb5qn/4f053443-ad1a-449e-8533-3bdc4265f997.jpg","description":"URL gambar yang ingin diberi efek wasted"}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/wasted", 'GET', values, cdn);
  }
};
