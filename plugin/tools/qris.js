'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Dynamic QRIS Generator",
  category: "Tools",
  path: "/api/tools/qris",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Convert static QRIS into dynamic QRIS with a specified amount.",
  parameters: [
    {name: "amount",required: true,description: "Payment amount (e.g. 10000)"},
    {name: "image",required: false,description: "Uploaded static QRIS image file"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/qris', 'POST', values, cdn);
  }
};
