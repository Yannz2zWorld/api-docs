'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DramaWave By Category",
  category: "Streaming",
  path: "/api/streaming/dramawave/category",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Filter and find Asian mini-dramas by category enum (returns up to 70 items).",
  parameters: [
    {name: "category",required: true,example: "Romance",description: "Drama category: Romance, CEO, Revenge, Mafia, Action, Comedy, Fantasy, Urban, Family, Campus, Workplace, Mystery, Thriller, Sci-Fi, Werewolf, Vampire, Second Chance, Enemies to Lovers, Flash Marriage, Time Travel, Rebirth, Tycoon, Counterattack, Hidden Identity, Martial, Ancient"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/dramawave/category', 'GET', values, cdn);
  }
};
