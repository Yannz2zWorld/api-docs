'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Nekopoi Genres",
  category: "Anime Hen",
  path: "/api/anime-hen/nekopoi/genres",
  method: 'GET',
  premium: true,
  source: 'kyzz',
  description: "Ambil daftar genre atau filter postingan berdasarkan genre slug di Nekopoi",
  parameters: [{"name":"slug","required":false,"description":"pilihan: action, ahegao, anal, armpit, bdsm, big-oppai, blackmail, blonde, blowjob, bondage, cheating, comedy, creampie, dark-skin, dilf, elf, exhibitionist, fellatio, female-monster, femdom, footjob, forced, furry, futanari, gangbang, gore, gyaru, handjob, harem, horror, housewife, humilation, humiliation, hypnotize, incest, intercrural, jav, lactation, loli, maid, male-monster, masturbation, megane, milf, mind-control, monster, netorare, nipple-fuck, nurse, old-man, onee-san, oral, paihame, paizuri, pantyhose, pregnant, prostitution, rape, romance, saimin, schoolgirl, semi-hentai, sex-toys, shibari, shota, stocking, succubus, supranatural, swimsuit, tentacles, threesome, tsundere, ugly-bastard, uncensored, vanilla, virgin, yaoi, yuri"},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/nekopoi/genres", 'GET', values, cdn);
  }
};
