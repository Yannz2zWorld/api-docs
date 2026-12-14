'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Maker Instagram Quote Chat",
  category: "Maker",
  path: "/api/maker/ig/qc",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Generate Instagram aesthetic direct message quote chat screenshot with emoji reactions and media.",
  parameters: [
    {name: "text",required: false,description: "Chat bubble message text (required if no image provided)"},
    {name: "image",required: false,description: "Upload message image (multipart/form-data) or image URL"},
    {name: "time",required: false,description: "Message menu time (e.g. 'SAT 15.28', default: current time)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/maker/ig/qc', 'POST', values, cdn);
  }
};
