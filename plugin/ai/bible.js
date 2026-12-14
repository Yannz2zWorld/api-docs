'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Bible AI",
  category: "Ai",
  path: "/api/ai/bible",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Find Bible-based answers using Bible AI.",
  parameters: [
    {name: "text",required: true,description: "Question or prompt for Bible AI"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/ai/bible', 'GET', values, cdn);
  }
};
