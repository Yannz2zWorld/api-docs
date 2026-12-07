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
    const endpointCountElement = document.querySelector('[data-part="endpoint-count"]');
    endpointCountElement.textContent = endpointResult.ok ? endpointResult.data.total : 0;
    YannApi.countUp(endpointCountElement.closest('p'));
  });

  async function loadPremium() {
    const premiumResult = await YannApi.request('/account/premium');
    const premium = premiumResult.ok ? premiumResult.data.premium : null;
    const premiumBadge = document.querySelector('[data-part="premium-badge"]');
    const premiumTextElement = document.querySelector('[data-part="premium-text"]');
    if (!premium) { premiumTextElement.textContent = 'Status Premium belum bisa dicek.'; return; }
    premiumBadge.innerHTML = premium.isPremium ? `<span class="badge good">${YannApi.escapeText(premium.tierName || premium.tier)}</span>` : '<span class="badge">Free</span>';
    if (premium.isOwner) premiumTextElement.textContent = 'Kamu developer, semua endpoint Premium udah kebuka.';
    else if (!premium.isPremium) premiumTextElement.textContent = 'Mau buka endpoint Premium? Ambil paketnya di sini.';
    else {
      const limitText = premium.dailyRequestLimit === null ? 'request tanpa batas' : `${premium.dailyRequestLimit.toLocaleString('id-ID')} request / hari`;
      const activeText = premium.expiresAt ? `aktif sampai ${YannApi.formatTime(premium.expiresAt)}` : 'aktif permanen';
      premiumTextElement.textContent = `Rank ${premium.tierName || premium.tier}, ${activeText}, ${limitText}.`;
    }
  }

  // API key: ditampilkan lengkap, tinggal salin.
  let shownApiKey = '';
  const apiKeyBox = document.querySelector('[data-part="api-key-box"]');
  const newKeyButton = document.querySelector('[data-action="new-key"]');
  const copyKeyButton = document.querySelector('[data-action="copy-key"]');

  function renderApiKey(apiKey) {
    shownApiKey = apiKey && apiKey.plainKey ? apiKey.plainKey : '';
    if (!apiKey) {
      apiKeyBox.innerHTML = '<span class="muted">Belum punya API key.</span>';
    } else {
      apiKeyBox.innerHTML = `
        <div class="key-text">${YannApi.escapeText(shownApiKey || apiKey.prefix + '••••••••')}</div>
        <div class="muted small-text">Dibuat ${YannApi.formatTime(apiKey.createdAt)} · dipakai ${apiKey.lastUsedAt ? YannApi.timeAgo(apiKey.lastUsedAt) : 'belum pernah'}</div>
        ${shownApiKey ? '' : '<div class="small-text message error">Key ini versi lama, isinya nggak bisa ditampilin. Klik Buat ulang sekali aja.</div>'}`;
    }
    copyKeyButton.hidden = !shownApiKey;
    newKeyButton.textContent = apiKey ? 'Buat ulang' : 'Buat API key';
  }

  async function loadApiKey() {
    const keyResult = await YannApi.request('/account/api-key');
    renderApiKey(keyResult.ok ? keyResult.data.apiKey : null);
  }

  newKeyButton.addEventListener('click', async () => {
    if (newKeyButton.textContent === 'Buat ulang' && !(await YannApi.askConfirm('Key yang lama langsung nggak kepake lagi. Bot atau script yang masih pakai key lama harus diganti.', { title: 'Bikin API key baru?', confirmText: 'Bikin baru' }))) return;
    newKeyButton.disabled = true;
    const keyResult = await YannApi.request('/account/api-key', { method: 'POST' });
    newKeyButton.disabled = false;
    if (!keyResult.ok) return YannApi.showToast(keyResult.data.message || 'API key-nya gagal dibuat. Coba lagi ya.');
    YannApi.showToast('API key baru udah jadi');
    loadApiKey();
  });

  copyKeyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(shownApiKey);
      YannApi.showToast('API key udah disalin');
    } catch {
      YannApi.showToast('Gagal nyalin');
    }
  });

  loadPremium();
  loadApiKey();
})();
