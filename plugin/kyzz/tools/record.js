'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Website Record",
  category: "Tools",
  path: "/api/tools/record",
  method: 'GET',
  premium: true,
  source: 'kyzz',
  description: "Rekam tampilan website jadi video dari berbagai device, support scroll capture & dark mode",
  parameters: [{"name":"url","required":true,"example":"https://example.com"},{"name":"device","required":false,"example":"desktop_fhd","description":"pilihan: desktop_hd, desktop_fhd, desktop_4k, desktop_wide, laptop_13, laptop_15, macbook_air, macbook_pro, ipad, ipad_pro, ipad_mini, samsung_tab, iphone_se, iphone_14, iphone_14_pro, iphone_15_pro, samsung_s24, pixel_8, xiaomi_14"},{"name":"scroll","required":false,"description":"pilihan: true, false"},{"name":"dark_mode","required":false,"description":"pilihan: true, false"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/record", 'GET', values, cdn);
  }
};
