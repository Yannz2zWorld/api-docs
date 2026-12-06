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

  YannApi.request('/api/endpoints').then((endpointResult) => {
    document.querySelector('[data-part="endpoint-count"]').textContent = endpointResult.ok ? endpointResult.data.total : 0;
  });

  async function loadPremium() {
    const premiumResult = await YannApi.request('/account/premium');
    const premium = premiumResult.ok ? premiumResult.data.premium : null;
    const premiumBadge = document.querySelector('[data-part="premium-badge"]');
    const premiumTextElement = document.querySelector('[data-part="premium-text"]');
    if (!premium) { premiumTextElement.textContent = 'Status Premium belum bisa dimuat.'; return; }
    premiumBadge.innerHTML = premium.isPremium ? '<span class="badge good">Premium</span>' : '<span class="badge">Free</span>';
    premiumTextElement.textContent = premium.isOwner
      ? 'Developer: semua endpoint Premium terbuka.'
      : premium.isPremium ? `Aktif sampai ${YannApi.formatTime(premium.expiresAt)}.` : 'Buka endpoint Premium dengan membeli paket.';
  }

  // API key: isi lengkap hanya terlihat sekali saat dibuat.
  let newApiKey = '';
  const apiKeyBox = document.querySelector('[data-part="api-key-box"]');
  const newKeyButton = document.querySelector('[data-action="new-key"]');
  const copyKeyButton = document.querySelector('[data-action="copy-key"]');

  async function loadApiKey() {
    const keyResult = await YannApi.request('/account/api-key');
    const apiKey = keyResult.ok ? keyResult.data.apiKey : null;
    apiKeyBox.innerHTML = apiKey
      ? `<div class="key-text">${YannApi.escapeText(apiKey.prefix)}••••••••</div><div class="muted small-text">Dibuat ${YannApi.formatTime(apiKey.createdAt)} · dipakai ${apiKey.lastUsedAt ? YannApi.timeAgo(apiKey.lastUsedAt) : 'belum pernah'}</div>`
      : '<span class="muted">Belum punya API key.</span>';
    newKeyButton.textContent = apiKey ? 'Buat ulang' : 'Buat API key';
  }

  newKeyButton.addEventListener('click', async () => {
    if (newKeyButton.textContent === 'Buat ulang' && !confirm('Buat API key baru? Key lama langsung tidak berlaku.')) return;
    newKeyButton.disabled = true;
    const keyResult = await YannApi.request('/account/api-key', { method: 'POST' });
    newKeyButton.disabled = false;
    if (!keyResult.ok) return YannApi.showToast(keyResult.data.message || 'Gagal membuat API key.');
    newApiKey = keyResult.data.apiKey;
    apiKeyBox.innerHTML = `<div class="key-text">${YannApi.escapeText(newApiKey)}</div><div class="small-text message success">Simpan sekarang. Key lengkap hanya tampil sekali.</div>`;
    copyKeyButton.hidden = false;
    newKeyButton.textContent = 'Buat ulang';
  });

  copyKeyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(newApiKey);
      YannApi.showToast('API key tersalin');
    } catch {
      YannApi.showToast('Gagal menyalin');
    }
  });

  loadPremium();
  loadApiKey();
})();
