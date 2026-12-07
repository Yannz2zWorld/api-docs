'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WhatsApp Channel Reaction",
  category: "Premium",
  path: "/api/premium/rch",
  method: 'GET',
  premium: true,
  source: 'kyzz',
  description: "Kirim reaksi emoji ke postingan WhatsApp Channel. Gunakan tanda koma (,) untuk kombinasi beberapa emoji sekaligus (contoh: 👍,❤️,🔥)",
  parameters: [{"name":"link","required":true,"example":"https://whatsapp.com/channel/0029VbDO8tI2phHLTSN2ed0U/1013"},{"name":"emoji","required":false,"example":"👍,❤️,🔥"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/premium/rch", 'GET', values, cdn);
  }
};
