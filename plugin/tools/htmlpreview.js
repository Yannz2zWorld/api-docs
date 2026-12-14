'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "HTML Live Preview",
  category: "Tools",
  path: "/api/tools/htmlpreview",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Convert HTML/CSS/JS code into a live shareable web page with interactive rendering.",
  parameters: [
    {name: "html",required: true,description: "HTML/CSS/JS code to preview"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/htmlpreview', 'POST', values, cdn);
  }
};
