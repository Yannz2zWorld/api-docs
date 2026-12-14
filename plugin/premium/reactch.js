'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "WhatsApp Channel Reaction",
  category: "Premium",
  path: "/api/premium/reactch",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Automated WhatsApp channel reaction service utilising high-speed VIP infrastructure (Premium & VIP only).",
  parameters: [
    {name: "url",required: true,description: "WhatsApp channel post URL (e.g. https://whatsapp.com/channel/0029VbDujt4Gk1FzbeEad52n/109)"},
    {name: "reaction",required: true,description: "Emoji reaction (e.g. ❤️ or ❤️,🔥)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/premium/reactch', 'GET', values, cdn);
  }
};
