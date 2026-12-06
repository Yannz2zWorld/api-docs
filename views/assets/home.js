'use strict';
// Halaman Home: profil, pengumuman, kartu perangkat (IP/lokasi/baterai/koneksi), link cepat.
(async function () {
  const account = await YannApi.setupTopbar();
  if (!account) return location.assign('/?next=/home');

  document.querySelector('[data-part="greeting"]').textContent = `Halo, ${account.accountName || account.name}`;
  document.querySelector('[data-part="user-id"]').textContent = account.publicId ? `ID ${account.publicId}` : account.email;
  document.querySelector('[data-part="login-with"]').textContent = account.provider === 'password' ? 'Email' : 'Google';
  document.querySelector('[data-part="owner-badge"]').hidden = !account.isOwner;
  if (account.picture) {
    const avatarElement = document.querySelector('[data-part="avatar"]');
    avatarElement.referrerPolicy = 'no-referrer';
    avatarElement.src = account.picture;
  }
  for (const panelLink of document.querySelectorAll('[data-link="panel"]')) panelLink.hidden = !account.isOwner;

  YannApi.showAnnouncement(document.querySelector('[data-part="announcement"]'));
  YannApi.renderInfoCards(document.querySelector('[data-part="info-cards"]'));
  YannApi.startPresence();

  const endpointResult = await YannApi.request('/api/endpoints');
  document.querySelector('[data-part="endpoint-count"]').textContent = endpointResult.ok ? endpointResult.data.total : 0;
})();
