'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Pikwy — Web Screenshot",
  category: "Tools",
  path: "/api/tools/pikwy",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Capture high-resolution website screenshots and renders via Pikwy.",
  parameters: [
    {name: "url",required: true,description: "Target website URL to capture (e.g. https://google.com)"},
    {name: "full_page",required: false,description: "Capture entire scrollable page height (default: true)"},
    {name: "width",required: false,description: "Browser viewport width in pixels (default: 1280)"},
    {name: "height",required: false,description: "Browser viewport height in pixels (default: 1200)"},
    {name: "delay",required: false,description: "Render wait delay in milliseconds (default: 3000)"},
    {name: "format",required: false,example: "jpg",description: "Image format output: jpg or png (default: jpg)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/pikwy', 'GET', values, cdn);
  }
};
