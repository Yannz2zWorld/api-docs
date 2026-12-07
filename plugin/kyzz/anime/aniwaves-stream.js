'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Stream",
  category: "Anime",
  path: "/api/anime/aniwaves/stream",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan link streaming video embed berdasarkan linkId server",
  parameters: [{"name":"id","required":true,"example":"UWxwb05ERkJXU1pUV1ZweHM1c0FBQW4vKy94amhBQ1FGa29FSXFBQUVjUkI3aUJvUEFCU2FpQWxBQkJob0FRQVFxQUFWR0V4TUJNbUpnRTBHQ1lFeWVnRTJwNVF4b0UwWUprYVlCTk5wTW1HZ0FURXlZV0JvQXd3QUZFeXFmSXpsOVdlalMyQ21lSW9WYmhWT2hrRnRiNVZtRE0zVHVIVzZmOXRSZlkxOTJ6dUJ6RU16NGwxRnBwcVBmY1FROEEvaFBnSC9GM0pGT0ZDUVduR3ptdz0="}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/stream", 'GET', values, cdn);
  }
};
