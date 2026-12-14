'use strict';
// Dev Panel (sekaligus CS): Ringkasan, Pengguna + Kelola user (Add plan, blokir, riwayat), Aktivitas, Premium, API Key, Endpoint, Kesehatan API, Pengaturan.
(async function () {
  const account = await YannApi.setupTopbar();
  if (!account || !account.isOwner) return location.assign('/home');
  YannApi.startPresence();

  const findPart = (partName) => document.querySelector(`[data-part="${partName}"]`);
  const ACTION_NAMES = {
    login: 'Masuk', logout: 'Keluar', register: 'Daftar', login_failed: 'Gagal masuk', email_verify: 'Verifikasi email',
    password_reset: 'Ganti sandi', ban_user: 'Blokir user', unban_user: 'Buka blokir', update_settings: 'Ubah pengaturan',
    create_order: 'Bikin pesanan', send_proof: 'Kirim bukti bayar', approve_order: 'Terima pembayaran', reject_order: 'Tolak pembayaran',
    save_package: 'Simpan paket', save_payment_settings: 'Ubah cara bayar', save_qris_manual: 'Ganti QRIS manual',
    delete_qris_manual: 'Hapus QRIS manual', new_api_key: 'Bikin API key', cancel_order: 'Batalin pesanan',
    edit_endpoint: 'Edit endpoint', hide_endpoint: 'Sembunyiin endpoint', show_endpoint: 'Munculin endpoint',
    delete_endpoint: 'Hapus endpoint', restore_endpoint: 'Pulihin endpoint', reset_endpoint: 'Balikin endpoint ke file',
    grant_plan: 'CS kasih plan', remove_plan: 'CS cabut plan', reset_usage: 'CS reset jatah', force_logout: 'CS logout paksa',
    make_dev_key: 'Bikin key dev', change_dev_key: 'Ubah masa berlaku key dev', revoke_dev_key: 'Cabut key dev'
  };
  const loadedTabs = new Set();

  // ---------- Tab ----------
  // Penanda kuning yang meluncur ke tab aktif.
  const tabContainer = document.querySelector('.tabs');
  const tabIndicator = document.createElement('span');
  tabIndicator.className = 'tab-indicator';
  tabContainer.prepend(tabIndicator);
  tabContainer.classList.add('has-indicator');
  function moveTabIndicator() {
    const activeButton = tabContainer.querySelector('button.active');
    if (!activeButton) return;
    tabIndicator.style.width = activeButton.offsetWidth + 'px';
    tabIndicator.style.height = activeButton.offsetHeight + 'px';
    tabIndicator.style.transform = `translate(${activeButton.offsetLeft}px, ${activeButton.offsetTop}px)`;
  }
  window.addEventListener('resize', moveTabIndicator);

  function openTab(tabName) {
    for (const tabButton of document.querySelectorAll('[data-tab]')) tabButton.classList.toggle('active', tabButton.dataset.tab === tabName);
    moveTabIndicator();
    for (const panelElement of document.querySelectorAll('[data-panel]')) panelElement.hidden = panelElement.dataset.panel !== tabName;
    history.replaceState(null, '', '#' + tabName);
    if (tabName === 'summary') loadSummary();
    if (tabName === 'users' && !loadedTabs.has('users')) loadUsers(false);
    if (tabName === 'activity') loadActivityTab();
    if (tabName === 'premium') loadPremium();
    if (tabName === 'dev-keys') loadDevKeys();
    if (tabName === 'endpoints') loadEndpoints();
    if (tabName === 'health') loadHealth();
    if (tabName === 'providers') loadProviders();
    if (tabName === 'settings' && !loadedTabs.has('settings')) loadSettings();
    loadedTabs.add(tabName);
  }
  for (const tabButton of document.querySelectorAll('[data-tab]')) tabButton.addEventListener('click', () => openTab(tabButton.dataset.tab));

  // ---------- Ringkasan ----------
  let summaryData = null;
  async function readSummary() {
    const summaryResult = await YannApi.request('/panel/api/summary');
    if (!summaryResult.ok) {
      YannApi.showToast(summaryResult.data.message || 'Ringkasan gagal diambil. Coba refresh.');
      return null;
    }
    summaryData = summaryResult.data;
    return summaryData;
  }

  async function loadSummary() {
    const summary = await readSummary();
    if (!summary) return;
    const statTiles = [
      ['Total pengguna', summary.totalUsers],
      ['Aktif 24 jam', summary.activeToday],
      ['Daftar hari ini', summary.newToday],
      ['Diblokir', summary.bannedUsers],
      ['Endpoint', summary.endpointCount]
    ];
    findPart('stats').innerHTML = statTiles.map(([labelText, numberValue]) =>
      `<div class="tile"><div class="stat-number">${Number(numberValue) || 0}</div><div class="stat-label">${labelText}</div></div>`).join('');
    YannApi.countUp(findPart('stats'));
    findPart('maintenance-state').innerHTML = summary.maintenance.enabled
      ? '<span class="badge danger">Maintenance aktif</span>'
      : '<span class="badge good">Web normal</span>';
    findPart('activity').innerHTML = summary.recentActivity.length
      ? summary.recentActivity.map((activity) => `
          <div class="activity">
            <span><b>${YannApi.escapeText(ACTION_NAMES[activity.action] || activity.action)}</b> · ${YannApi.escapeText(activity.email)}${activity.ip ? ` <span class="muted">· ${YannApi.escapeText(activity.ip)}</span>` : ''}</span>
            <span class="muted small-text">${YannApi.timeAgo(activity.at)}</span>
          </div>`).join('')
      : '<div class="empty">Belum ada aktivitas.</div>';
  }

  // ---------- Pengguna & Support ----------
  const TIER_NAMES = { PREMIUM: 'Premium', SULTAN: 'Kontolodon 🥶', SEPUH: 'Sepuh', FREEDOM: 'yare-yare😎' };
  let searchTimer = null;
  let userFilter = 'all';
  let loadedUserCount = 0;
  let openedUser = null;
  let activityCursor = null;

  function makeMetaRow(labelText, valueText) {
    return `<div class="meta-row"><dt>${labelText}</dt><dd>${YannApi.escapeText(valueText || '-')}</dd></div>`;
  }

  // rank yang lagi kepake, buat badge & teks
  function rankText(premium) {
    if (premium.isOwner) return 'Developer, semua kebuka';
    if (!premium.isPremium) return 'FREE';
    const activeText = premium.expiresAt ? `sampai ${YannApi.formatTime(premium.expiresAt)}` : 'permanen';
    const fallbackText = premium.expiresAt && premium.permanentTier ? `, abis itu ${TIER_NAMES[premium.permanentTier] || premium.permanentTier} permanen` : '';
    return `${TIER_NAMES[premium.tier] || premium.tier} ${activeText}${fallbackText}`;
  }

  function rankBadge(premium) {
    if (premium.isOwner) return '<span class="badge accent">Developer</span>';
    return premium.isPremium ? `<span class="badge good">${YannApi.escapeText(TIER_NAMES[premium.tier] || premium.tier)}</span>` : '<span class="badge">FREE</span>';
  }

  function usageText(user) {
    if (user.premium.isOwner) return '-';
    if (!user.premium.isPremium) return `${user.usageToday} (belum Premium)`;
    return user.premium.dailyRequestLimit === null
      ? `${user.usageToday.toLocaleString('id-ID')} / tanpa batas`
      : `${user.usageToday.toLocaleString('id-ID')} / ${user.premium.dailyRequestLimit.toLocaleString('id-ID')}`;
  }

  function makeUserCard(user) {
    const statusBadge = user.status === 'banned' ? '<span class="badge danger">Diblokir</span>' : '';
    const onlineBadge = user.isOnline ? '<span class="badge good"><span class="pulse-dot"></span>Online</span>' : '';
    return `
      <article class="card section list-item">
        <img class="avatar small" src="${YannApi.escapeText(user.picture || '/assets/favicon.png')}" alt="" width="40" height="40" referrerpolicy="no-referrer" loading="lazy">
        <div class="list-main">
          <div class="row space-between"><span class="list-title">${YannApi.escapeText(user.name || user.email)}</span><span class="row">${onlineBadge}${statusBadge}${rankBadge(user.premium)}</span></div>
          <div class="muted small-text">${YannApi.escapeText(user.email)}</div>
          <dl class="meta">
            ${makeMetaRow('ID', user.publicId)}
            ${makeMetaRow('Rank', rankText(user.premium))}
            ${makeMetaRow('Request hari ini', usageText(user))}
            ${makeMetaRow('Terakhir aktif', user.lastSeenAt ? YannApi.timeAgo(user.lastSeenAt) : '-')}
          </dl>
          <div class="row actions"><button type="button" class="button small" data-open-user="${user.id}">Kelola</button></div>
        </div>
      </article>`;
  }

  async function loadUsers(appendPage = false) {
    const searchText = findPart('user-search').value.trim();
    const pageOffset = appendPage ? loadedUserCount : 0;
    const userResult = await YannApi.request(`/panel/api/users?search=${encodeURIComponent(searchText)}&filter=${userFilter}&offset=${pageOffset}`);
    const userList = findPart('user-list');
    if (!userResult.ok) {
      userList.innerHTML = `<div class="card section empty">${YannApi.escapeText(userResult.data.message || 'Gagal ngambil data user.')}</div>`;
      return;
    }
    const users = userResult.data.users;
    loadedUserCount = pageOffset + users.length;
    findPart('user-count').textContent = `${loadedUserCount} dari ${userResult.data.total}`;
    const cardsHtml = users.map(makeUserCard).join('');
    if (appendPage) userList.insertAdjacentHTML('beforeend', cardsHtml);
    else userList.innerHTML = cardsHtml || '<div class="card section empty">Nggak ada user yang cocok.</div>';
    findPart('user-more').hidden = !userResult.data.hasMore;
  }

  findPart('user-search').addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => loadUsers(false), 300);
  });
  findPart('user-filter').addEventListener('click', (clickEvent) => {
    const filterButton = clickEvent.target.closest('[data-filter]');
    if (!filterButton) return;
    userFilter = filterButton.dataset.filter;
    for (const button of findPart('user-filter').querySelectorAll('[data-filter]')) button.classList.toggle('active', button === filterButton);
    loadUsers(false);
  });
  findPart('user-more').addEventListener('click', () => loadUsers(true));

  // ---------- Riwayat aktivitas ----------
  function activityDetail(activity) {
    const metadata = activity.metadata || {};
    if (activity.action === 'grant_plan') {
      return `${TIER_NAMES[metadata.tier] || metadata.tier} ${metadata.permanent ? 'permanen' : metadata.durationDays + ' hari'} → ${metadata.email || activity.targetEmail}. Alasan: ${metadata.reason}`;
    }
    if (activity.action === 'remove_plan') return `${metadata.email || activity.targetEmail}. Alasan: ${metadata.reason}`;
    if (['reset_usage', 'force_logout', 'ban_user', 'unban_user'].includes(activity.action)) return metadata.email || activity.targetEmail || '';
    if (activity.targetType === 'order') return `pesanan ${activity.targetId}`;
    if (activity.targetType === 'endpoint') return activity.targetId + (metadata.requiredTier ? ` · plan: ${metadata.requiredTier === 'file' ? 'ikut file' : metadata.requiredTier}` : '');
    if (metadata.provider) return metadata.provider === 'google' ? 'lewat Google' : 'lewat email';
    return '';
  }

  function makeActivityRow(activity) {
    const detailText = activityDetail(activity);
    return `
      <div class="activity">
        <span><b>${YannApi.escapeText(ACTION_NAMES[activity.action] || activity.action)}</b> · ${YannApi.escapeText(activity.email)}${activity.ip ? ` <span class="muted">· ${YannApi.escapeText(activity.ip)}</span>` : ''}
          ${detailText ? `<br><span class="muted small-text">${YannApi.escapeText(detailText)}</span>` : ''}</span>
        <span class="muted small-text" title="${YannApi.escapeText(YannApi.formatTime(activity.at))}">${YannApi.timeAgo(activity.at)}</span>
      </div>`;
  }

  // riwayat 1 user dari yang terbaru sampai paling lama, 50 per halaman
  async function loadUserActivity(userId, containerElement, appendPage) {
    const cursorQuery = appendPage && activityCursor ? `?beforeAt=${encodeURIComponent(activityCursor.beforeAt)}&beforeId=${activityCursor.beforeId}` : '';
    const activityResult = await YannApi.request(`/panel/api/users/${userId}/activity${cursorQuery}`);
    if (!activityResult.ok) return YannApi.showToast(activityResult.data.message || 'Riwayatnya gagal diambil.');
    activityCursor = activityResult.data.next;
    const rowsHtml = activityResult.data.activity.map(makeActivityRow).join('');
    const listElement = containerElement.querySelector('[data-part="user-activity-list"]');
    if (appendPage) listElement.insertAdjacentHTML('beforeend', rowsHtml);
    else listElement.innerHTML = rowsHtml || '<div class="empty">Belum ada aktivitas.</div>';
    containerElement.querySelector('[data-action="activity-more"]').hidden = !activityCursor;
  }

  function userActivityHtml() {
    return `
      <div data-part="user-activity-list"></div>
      <div class="row load-more"><button type="button" class="button small secondary" data-action="activity-more" hidden>Muat yang lebih lama</button></div>`;
  }

  // ---------- Kelola user ----------
  function orderRowHtml(order) {
    return `
      <div class="activity">
        <span><b>${YannApi.escapeText(order.packageName)}</b> · ${METHOD_NAMES[order.method]} · ${formatRupiah(order.total)}<br>
          <span class="muted small-text">${YannApi.escapeText(order.orderId)} · ${YannApi.formatTime(order.createdAt)}</span></span>
        <span><button type="button" class="link-button" data-invoice-code="${YannApi.escapeText(order.orderId)}">Invoice</button>
          <span class="badge ${STATUS_BADGES[order.status]}">${STATUS_NAMES[order.status]}</span></span>
      </div>`;
  }

  function renderUserDetail(user, orders) {
    openedUser = user;
    const detailElement = findPart('user-detail');
    const locationText = user.country ? [user.region, YannApi.countryName(user.country)].filter(Boolean).join(', ') : '-';
    const supportHtml = user.isOwner
      ? '<p class="muted">Ini akun developer, semua udah kebuka. Nggak perlu diubah.</p>'
      : `
        <form class="support-form" data-form="grant-plan">
          <div class="field">Rank
            <div class="choice-row">${Object.entries(TIER_NAMES).map(([tierCode, tierName], tierIndex) => `<label class="choice"><input type="radio" name="tier" value="${tierCode}"${tierIndex === 0 ? ' checked' : ''}><span>${tierName}</span></label>`).join('')}</div>
          </div>
          <div class="field">Durasi
            <div class="choice-row">
              <label class="choice"><input type="radio" name="durationType" value="30" checked><span>30 hari</span></label>
              <label class="choice"><input type="radio" name="durationType" value="permanent"><span>Permanen</span></label>
              <label class="choice"><input type="radio" name="durationType" value="custom"><span>Hari lain</span></label>
            </div>
          </div>
          <label class="field" data-part="custom-days" hidden>Jumlah hari<input class="input" name="customDays" type="number" inputmode="numeric" min="1" max="3650" step="1" placeholder="7"></label>
          <label class="field">Alasan (kesimpen di riwayat)<input class="input" name="reason" maxlength="200" placeholder="Udah bayar tapi plan nggak muncul" required></label>
          <div class="row actions">
            <button type="submit" class="button small">Kasih plan</button>
            <button type="button" class="button small danger" data-support="remove-plan">Cabut plan</button>
          </div>
        </form>
        <div class="row actions support-actions">
          <button type="button" class="button small secondary" data-support="reset-usage">Reset jatah hari ini</button>
          <button type="button" class="button small secondary" data-support="logout">Logout paksa</button>
          <button type="button" class="button small ${user.status === 'banned' ? 'secondary' : 'danger'}" data-support="${user.status === 'banned' ? 'unban' : 'ban'}">${user.status === 'banned' ? 'Buka blokir' : 'Blokir'}</button>
        </div>`;
    detailElement.innerHTML = `
      <div class="row"><button type="button" class="button small secondary" data-action="close-user">← Semua user</button></div>
      <section class="card section">
        <div class="row">
          <img class="avatar small" src="${YannApi.escapeText(user.picture || '/assets/favicon.png')}" alt="" width="40" height="40" referrerpolicy="no-referrer">
          <div class="list-main">
            <div class="list-title">${YannApi.escapeText(user.name || user.email)}</div>
            <div class="muted small-text">${YannApi.escapeText(user.email)}</div>
          </div>
        </div>
        <dl class="meta">
          ${makeMetaRow('ID', user.publicId)}
          ${makeMetaRow('Status', user.status === 'banned' ? 'Diblokir' : 'Aktif')}
          ${makeMetaRow('Rank', rankText(user.premium))}
          ${makeMetaRow('Request hari ini', usageText(user))}
          ${makeMetaRow('Login', user.loginWith)}
          ${makeMetaRow('IP', user.ip)}
          ${makeMetaRow('Lokasi', locationText)}
          ${makeMetaRow('Baterai', user.battery ? YannApi.batteryText(user.battery) : '-')}
          ${makeMetaRow('Terakhir aktif', user.lastSeenAt ? YannApi.formatTime(user.lastSeenAt) : '-')}
          ${makeMetaRow('Daftar', YannApi.formatTime(user.createdAt))}
        </dl>
      </section>
      <section class="card section">
        <h2 class="section-title">Support</h2>
        <p class="section-note">Add plan aturannya sama kayak beli: rank yang lebih tinggi nggak turun, masa aktif ditambah.</p>
        ${supportHtml}
      </section>
      <section class="card section">
        <h2 class="section-title">Pesanan</h2>
        ${orders.length ? orders.map(orderRowHtml).join('') : '<div class="empty">Belum pernah pesan.</div>'}
      </section>
      <section class="card section">
        <h2 class="section-title">Riwayat aktivitas</h2>
        ${userActivityHtml()}
      </section>`;
    findPart('user-browser').hidden = true;
    detailElement.hidden = false;
    activityCursor = null;
    loadUserActivity(user.id, detailElement, false);
  }

  async function openUser(userId) {
    if (findPart('user-detail').closest('[data-panel]').hidden) openTab('users');
    const detailResult = await YannApi.request('/panel/api/users/' + userId);
    if (!detailResult.ok) return YannApi.showToast(detailResult.data.message || 'User-nya gagal dibuka.');
    renderUserDetail(detailResult.data.user, detailResult.data.orders);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeUser() {
    openedUser = null;
    findPart('user-detail').hidden = true;
    findPart('user-browser').hidden = false;
    loadUsers(false);
  }

  findPart('user-list').addEventListener('click', (clickEvent) => {
    const openButton = clickEvent.target.closest('[data-open-user]');
    if (openButton) openUser(openButton.dataset.openUser);
  });

  async function runSupportAction(actionName) {
    const userId = openedUser.id;
    const reasonText = findPart('user-detail').querySelector('[name="reason"]').value.trim();
    const confirmTexts = {
      'remove-plan': ['Cabut semua plan?', 'Rank 30 hari & permanen dia dihapus, balik ke FREE.', 'Cabut'],
      'reset-usage': ['Reset jatah hari ini?', 'Hitungan request dia hari ini balik ke 0.', 'Reset'],
      logout: ['Logout paksa?', 'Dia keluar dari semua perangkat dan harus login lagi.', 'Logout'],
      ban: ['Blokir user ini?', 'Dia bakal langsung ke-logout di semua perangkat.', 'Blokir']
    };
    if (actionName === 'remove-plan' && reasonText.length < 3) return YannApi.showToast('Tulis alasannya dulu di kolom Alasan.');
    if (confirmTexts[actionName]) {
      const [titleText, questionText, confirmText] = confirmTexts[actionName];
      const isDanger = ['remove-plan', 'ban'].includes(actionName);
      if (!(await YannApi.askConfirm(questionText, { title: titleText, confirmText, danger: isDanger }))) return;
    }
    const requestPaths = {
      'remove-plan': ['plan/remove', { reason: reasonText }],
      'reset-usage': ['reset-usage', {}],
      logout: ['logout', {}],
      ban: ['status', { status: 'banned' }],
      unban: ['status', { status: 'active' }]
    };
    const [pathName, requestBody] = requestPaths[actionName];
    const actionResult = await YannApi.request(`/panel/api/users/${userId}/${pathName}`, { method: 'POST', body: requestBody });
    const doneTexts = { 'remove-plan': 'Plan-nya udah dicabut.', 'reset-usage': 'Jatahnya udah direset.', logout: 'Dia udah ke-logout.', ban: 'User diblokir.', unban: 'Blokir dibuka.' };
    YannApi.showToast(actionResult.ok ? doneTexts[actionName] : (actionResult.data.message || 'Gagal.'));
    if (actionResult.ok) openUser(userId);
  }

  findPart('user-detail').addEventListener('click', (clickEvent) => {
    if (clickEvent.target.closest('[data-action="close-user"]')) return closeUser();
    const supportButton = clickEvent.target.closest('[data-support]');
    if (supportButton) return runSupportAction(supportButton.dataset.support);
    if (clickEvent.target.closest('[data-action="activity-more"]')) return loadUserActivity(openedUser.id, findPart('user-detail'), true);
    const invoiceButton = clickEvent.target.closest('[data-invoice-code]');
    if (invoiceButton) {
      openTab('premium');
      findPart('invoice-form').elements.orderCode.value = invoiceButton.dataset.invoiceCode;
      findPart('invoice-form').requestSubmit();
      findPart('invoice-form').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // durasi "Hari lain" munculin kolom jumlah hari
  findPart('user-detail').addEventListener('change', (changeEvent) => {
    if (changeEvent.target.name !== 'durationType') return;
    const customDaysField = findPart('user-detail').querySelector('[data-part="custom-days"]');
    customDaysField.hidden = changeEvent.target.value !== 'custom';
    customDaysField.querySelector('input').required = changeEvent.target.value === 'custom';
  });

  findPart('user-detail').addEventListener('submit', async (submitEvent) => {
    if (!submitEvent.target.matches('[data-form="grant-plan"]')) return;
    submitEvent.preventDefault();
    const planForm = submitEvent.target;
    const durationType = planForm.elements.durationType.value;
    const durationDays = durationType === 'custom' ? Number(planForm.elements.customDays.value) : 30;
    const tierName = planForm.elements.tier.value;
    const durationLabel = durationType === 'permanent' ? 'permanen' : `${durationDays} hari`;
    if (!(await YannApi.askConfirm(`${openedUser.email} dapet ${TIER_NAMES[tierName]} ${durationLabel}.`, { title: 'Kasih plan?', confirmText: 'Kasih' }))) return;
    const submitButton = planForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    const planResult = await YannApi.request(`/panel/api/users/${openedUser.id}/plan`, {
      method: 'POST',
      body: { tier: tierName, permanent: durationType === 'permanent', durationDays, reason: planForm.elements.reason.value }
    });
    submitButton.disabled = false;
    if (!planResult.ok) return YannApi.showToast(planResult.data.message || 'Gagal kasih plan.');
    YannApi.showToast(`Plan masuk. Sekarang: ${rankText(planResult.data.premium)}.`);
    openUser(openedUser.id);
  });

  // ---------- Aktivitas ----------
  async function loadActivityTab() {
    const activityResult = await YannApi.request('/panel/api/activity');
    if (!activityResult.ok) return YannApi.showToast(activityResult.data.message || 'Aktivitas gagal diambil.');
    const activityData = activityResult.data;
    findPart('activity-stats').innerHTML = [
      ['Online sekarang', activityData.online.length],
      ['Aktif hari ini', activityData.activeToday]
    ].map(([labelText, numberValue]) => `<div class="tile"><div class="stat-number">${numberValue}</div><div class="stat-label">${labelText}</div></div>`).join('');
    YannApi.countUp(findPart('activity-stats'));
    findPart('online-list').innerHTML = activityData.online.length
      ? activityData.online.map((user) => `
          <div class="activity">
            <span><span class="pulse-dot"></span><b>${YannApi.escapeText(user.name || user.email)}</b> · ${YannApi.escapeText(user.email)}<br>
              <span class="muted small-text">${YannApi.escapeText(rankText(user.premium))} · ${YannApi.timeAgo(user.lastSeenAt)}</span></span>
            <button type="button" class="link-button" data-open-user="${user.id}">Kelola</button>
          </div>`).join('')
      : '<div class="empty">Lagi nggak ada yang online.</div>';
    findPart('latest-activity').innerHTML = activityData.activity.length
      ? activityData.activity.map(makeActivityRow).join('')
      : '<div class="empty">Belum ada aktivitas.</div>';
  }

  let activitySearchTimer = null;
  let searchedUserId = '';
  async function searchActivityUser() {
    const searchText = findPart('activity-search').value.trim();
    const resultElement = findPart('activity-search-result');
    if (!searchText) { resultElement.innerHTML = ''; return; }
    const userResult = await YannApi.request(`/panel/api/users?search=${encodeURIComponent(searchText)}&filter=all&offset=0`);
    if (!userResult.ok) return YannApi.showToast(userResult.data.message || 'Gagal nyari user.');
    const users = userResult.data.users.slice(0, 10);
    resultElement.innerHTML = users.length
      ? users.map((user) => `
          <div class="activity">
            <span><b>${YannApi.escapeText(user.name || user.email)}</b> · ${YannApi.escapeText(user.email)}</span>
            <button type="button" class="link-button" data-activity-user="${user.id}">Lihat riwayat</button>
          </div>`).join('')
      : '<div class="empty">User-nya nggak ketemu.</div>';
  }

  findPart('activity-search').addEventListener('input', () => {
    clearTimeout(activitySearchTimer);
    activitySearchTimer = setTimeout(searchActivityUser, 300);
  });

  document.querySelector('[data-panel="activity"]').addEventListener('click', async (clickEvent) => {
    const openButton = clickEvent.target.closest('[data-open-user]');
    if (openButton) return openUser(openButton.dataset.openUser);
    const historyButton = clickEvent.target.closest('[data-activity-user]');
    if (historyButton) {
      searchedUserId = historyButton.dataset.activityUser;
      const resultElement = findPart('activity-search-result');
      resultElement.innerHTML = `
        <div class="row space-between spaced"><b>${historyButton.closest('.activity').querySelector('span').innerHTML}</b>
          <button type="button" class="link-button" data-open-user="${searchedUserId}">Kelola</button></div>
        ${userActivityHtml()}`;
      activityCursor = null;
      return loadUserActivity(searchedUserId, resultElement, false);
    }
    if (clickEvent.target.closest('[data-action="activity-more"]')) loadUserActivity(searchedUserId, findPart('activity-search-result'), true);
  });

  // ---------- Premium ----------
  const METHOD_NAMES = { qris_auto: 'QRIS otomatis', qris_manual: 'QRIS manual', gopay: 'GoPay', dana: 'DANA' };
  const STATUS_NAMES = { pending: 'Belum bayar', checking: 'Perlu dicek', paid: 'Lunas', rejected: 'Ditolak', expired: 'Kedaluwarsa', cancelled: 'Dibatalin' };
  const STATUS_BADGES = { pending: '', checking: 'accent', paid: 'good', rejected: 'danger', expired: 'danger', cancelled: '' };
  const packageForm = document.querySelector('[data-form="package"]');
  const paymentSettingsForm = document.querySelector('[data-form="payment-settings"]');
  const qrisManualForm = document.querySelector('[data-form="qris-manual"]');
  let premiumPackages = [];

  function formatRupiah(amount) {
    return 'Rp' + Number(amount || 0).toLocaleString('id-ID');
  }

  function showFormMessage(partName, isSuccess, messageText) {
    const messageElement = findPart(partName);
    messageElement.textContent = messageText;
    messageElement.className = 'message ' + (isSuccess ? 'success' : 'error');
  }

  function reviewTileHtml(order) {
    return `
          <div class="tile order-review" data-review-order="${YannApi.escapeText(order.orderId)}">
            <div>
              <div class="list-title">${YannApi.escapeText(order.packageName)} · ${formatRupiah(order.total)}</div>
              <div class="muted small-text">${METHOD_NAMES[order.method]} · ${YannApi.escapeText(order.email)} · ${YannApi.escapeText(order.orderId)} · ${YannApi.timeAgo(order.createdAt)}</div>
              <label class="field spaced">Alasan kalau ditolak<input class="input" name="rejectReason" maxlength="200" placeholder="Nominalnya beda / bukti nggak jelas"></label>
              <div class="row actions">
                <button type="button" class="button small" data-review-action="approve">Terima</button>
                <button type="button" class="button small danger" data-review-action="reject">Tolak</button>
              </div>
            </div>
            <a href="/panel/api/premium/orders/${encodeURIComponent(order.orderId)}/proof" target="_blank" rel="noopener">
              <img class="proof-image" src="/panel/api/premium/orders/${encodeURIComponent(order.orderId)}/proof" alt="Bukti bayar" loading="lazy">
            </a>
          </div>`;
  }

  function renderReviewList(orders) {
    const checkingOrders = orders.filter((order) => order.status === 'checking');
    findPart('review-list').innerHTML = checkingOrders.length
      ? checkingOrders.map(reviewTileHtml).join('')
      : '<div class="empty">Aman, nggak ada yang perlu dicek.</div>';
  }

  // Cek invoice: cari pesanan siapa aja pakai kode
  function renderInvoiceResult(order) {
    const invoiceRows = [
      ['Kode', YannApi.escapeText(order.orderId)],
      ['Pembeli', YannApi.escapeText(order.email)],
      ['Paket', `${YannApi.escapeText(order.packageName)} (${YannApi.escapeText(TIER_NAMES[order.tier] || order.tier)}, ${order.permanent ? 'Permanen' : order.durationDays + ' hari'})`],
      ['Cara bayar', METHOD_NAMES[order.method]],
      ['Total', `${formatRupiah(order.total)} (harga ${formatRupiah(order.amount)} + biaya ${formatRupiah(order.fee)})`],
      ['Status', `<span class="badge ${STATUS_BADGES[order.status]}">${STATUS_NAMES[order.status]}</span>`],
      ['Dibuat', YannApi.formatTime(order.createdAt)]
    ];
    if (order.paidAt) invoiceRows.push(['Lunas', YannApi.formatTime(order.paidAt)]);
    if (order.cancelledAt) invoiceRows.push(['Dibatalin', YannApi.formatTime(order.cancelledAt)]);
    if (order.rejectReason) invoiceRows.push(['Alasan ditolak', YannApi.escapeText(order.rejectReason)]);
    findPart('invoice-result').innerHTML = `
      <dl class="invoice-list">${invoiceRows.map(([labelText, valueHtml]) => `<dt>${labelText}</dt><dd>${valueHtml}</dd>`).join('')}</dl>
      ${order.status === 'checking' ? reviewTileHtml(order) : ''}`;
  }

  findPart('invoice-form').addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    const orderCode = submitEvent.target.elements.orderCode.value.trim().toUpperCase();
    if (!/^[A-Z0-9]{4,40}$/.test(orderCode)) return YannApi.showToast('Kodenya huruf & angka aja.');
    const invoiceResult = await YannApi.request('/panel/api/premium/orders/' + encodeURIComponent(orderCode));
    if (!invoiceResult.ok) {
      findPart('invoice-result').innerHTML = '';
      return YannApi.showToast(invoiceResult.data.message || 'Gagal ngecek invoice.');
    }
    renderInvoiceResult(invoiceResult.data.order);
  });

  function renderQrisManualPreview(paymentSettings) {
    const hasImage = Boolean(paymentSettings.qrisManualUpdatedAt);
    findPart('qris-manual-preview').innerHTML = hasImage
      ? `<img class="qris-image" src="/panel/api/premium/qris-manual?v=${new Date(paymentSettings.qrisManualUpdatedAt).getTime()}" alt="QRIS manual">`
      : '<div class="empty">Belum ada gambar QRIS.</div>';
    document.querySelector('[data-action="delete-qris-manual"]').hidden = !hasImage;
  }

  async function loadPremium() {
    const premiumResult = await YannApi.request('/panel/api/premium');
    if (!premiumResult.ok) {
      findPart('payment-state').textContent = premiumResult.data.message || 'Gagal ngambil data. Migrasi 027 udah dijalanin?';
      return;
    }
    const premiumData = premiumResult.data;
    premiumPackages = premiumData.packages;
    const paymentBadges = [
      premiumData.qrisAutoReady ? '<span class="badge good">QRIS otomatis nyala</span>' : '<span class="badge">QRIS otomatis mati</span>',
      premiumData.qrisAutoReady ? (premiumData.qrisAutoWebhookReady ? '<span class="badge good">Webhook siap</span>' : '<span class="badge danger">Webhook belum diatur</span>') : '',
      premiumData.testMode ? '<span class="badge accent">Mode tes</span>' : '',
      premiumData.methods.length ? '' : '<span class="badge danger">Belum ada cara bayar</span>'
    ];
    findPart('payment-state').innerHTML = `<span class="row">${paymentBadges.join('')}</span>`;
    findPart('income').innerHTML = [
      ['Bulan ini', formatRupiah(premiumData.income.paidThisMonth)],
      ['Total masuk', formatRupiah(premiumData.income.paidTotal)],
      ['Lunas', premiumData.income.paidCount],
      ['Perlu dicek', premiumData.income.checkingCount]
    ].map(([labelText, valueText]) => `<div class="tile"><div class="stat-number">${YannApi.escapeText(valueText)}</div><div class="stat-label">${labelText}</div></div>`).join('');
    YannApi.countUp(findPart('income'));
    renderReviewList(premiumData.orders);
    for (const fieldName of ['gopayNumber', 'gopayName', 'danaNumber', 'danaName']) paymentSettingsForm.elements[fieldName].value = premiumData.paymentSettings[fieldName];
    renderQrisManualPreview(premiumData.paymentSettings);
    findPart('package-list').innerHTML = premiumPackages.length
      ? premiumPackages.map((premiumPackage) => `
          <div class="tile list-item">
            <span class="list-main"><span class="list-title">${YannApi.escapeText(premiumPackage.name)}</span><br>
              <span class="muted small-text">${TIER_NAMES[premiumPackage.tier] || premiumPackage.tier} · ${formatRupiah(premiumPackage.price)} · ${premiumPackage.permanent ? 'Permanen' : premiumPackage.durationDays + ' hari'}</span></span>
            <span class="badge ${premiumPackage.active ? 'good' : ''}">${premiumPackage.active ? 'Aktif' : 'Mati'}</span>
            <button type="button" class="button small secondary" data-edit-package="${premiumPackage.id}">Edit</button>
          </div>`).join('')
      : '<div class="empty">Belum ada paket. Tambahin di atas.</div>';
    findPart('order-list').innerHTML = premiumData.orders.length
      ? premiumData.orders.map((order) => `
          <div class="activity">
            <span><b>${YannApi.escapeText(order.packageName)}</b> · ${METHOD_NAMES[order.method]} · ${formatRupiah(order.total)}<br>
              <span class="muted small-text">${YannApi.escapeText(order.email)} · ${YannApi.escapeText(order.orderId)} · ${YannApi.timeAgo(order.createdAt)}</span></span>
            <span class="badge ${STATUS_BADGES[order.status]}">${order.status === 'checking' ? '<span class="pulse-dot"></span>' : ''}${STATUS_NAMES[order.status]}</span>
          </div>`).join('')
      : '<div class="empty">Belum ada pesanan.</div>';
  }

  async function handleReviewClick(clickEvent) {
    const reviewButton = clickEvent.target.closest('[data-review-action]');
    if (!reviewButton) return;
    const reviewItem = reviewButton.closest('[data-review-order]');
    const reviewAction = reviewButton.dataset.reviewAction;
    if (reviewAction === 'approve' && !(await YannApi.askConfirm('Cek dulu mutasi GoPay/DANA/QRIS kamu. Kalau diterima, Premium-nya langsung aktif.', { title: 'Pembayarannya udah masuk?', confirmText: 'Terima' }))) return;
    reviewButton.disabled = true;
    const reviewResult = await YannApi.request(`/panel/api/premium/orders/${encodeURIComponent(reviewItem.dataset.reviewOrder)}/${reviewAction}`, {
      method: 'POST',
      body: reviewAction === 'reject' ? { reason: reviewItem.querySelector('[name="rejectReason"]').value } : {}
    });
    reviewButton.disabled = false;
    if (!reviewResult.ok) return YannApi.showToast(reviewResult.data.message || 'Gagal. Coba lagi.');
    YannApi.showToast(reviewAction === 'approve' ? 'Diterima, Premium-nya udah aktif.' : 'Ditolak. Pembeli bisa kirim ulang bukti.');
    findPart('invoice-result').innerHTML = '';
    loadPremium();
  }
  findPart('review-list').addEventListener('click', handleReviewClick);
  findPart('invoice-result').addEventListener('click', handleReviewClick);

  paymentSettingsForm.addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    const saveResult = await YannApi.request('/panel/api/premium/payment-settings', {
      method: 'POST',
      body: Object.fromEntries(['gopayNumber', 'gopayName', 'danaNumber', 'danaName'].map((fieldName) => [fieldName, paymentSettingsForm.elements[fieldName].value]))
    });
    showFormMessage('payment-settings-message', saveResult.ok, saveResult.ok ? 'Udah disimpan.' : (saveResult.data.message || 'Gagal nyimpen.'));
    if (saveResult.ok) loadPremium();
  });

  qrisManualForm.addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    let imageDataUrl;
    try {
      imageDataUrl = await YannApi.readImageForUpload(qrisManualForm.elements.qrisImage.files[0]);
    } catch (error) {
      return YannApi.showToast(error.message);
    }
    const uploadResult = await YannApi.request('/panel/api/premium/qris-manual', { method: 'POST', body: { image: imageDataUrl } });
    if (!uploadResult.ok) return YannApi.showToast(uploadResult.data.message || 'Upload gagal.');
    qrisManualForm.reset();
    YannApi.showToast('QRIS udah diganti.');
    loadPremium();
  });

  document.querySelector('[data-action="delete-qris-manual"]').addEventListener('click', async () => {
    if (!(await YannApi.askConfirm('Pembeli nggak bisa pilih QRIS manual lagi sampai kamu upload gambar baru.', { title: 'Hapus QRIS manual?', confirmText: 'Hapus', danger: true }))) return;
    const deleteResult = await YannApi.request('/panel/api/premium/qris-manual', { method: 'DELETE' });
    if (!deleteResult.ok) return YannApi.showToast(deleteResult.data.message || 'Gagal ngehapus.');
    loadPremium();
  });

  // paket permanen nggak butuh durasi
  function syncDurationField() {
    const isPermanent = packageForm.elements.permanent.checked;
    packageForm.elements.durationDays.disabled = isPermanent;
    packageForm.elements.durationDays.required = !isPermanent;
  }
  packageForm.elements.permanent.addEventListener('change', syncDurationField);

  function resetPackageForm() {
    packageForm.reset();
    syncDurationField();
    packageForm.elements.id.value = '';
    findPart('package-submit').textContent = 'Tambah paket';
    document.querySelector('[data-action="cancel-edit"]').hidden = true;
  }

  findPart('package-list').addEventListener('click', (clickEvent) => {
    const editButton = clickEvent.target.closest('[data-edit-package]');
    if (!editButton) return;
    const premiumPackage = premiumPackages.find((item) => item.id === editButton.dataset.editPackage);
    if (!premiumPackage) return;
    packageForm.elements.id.value = premiumPackage.id;
    packageForm.elements.name.value = premiumPackage.name;
    packageForm.elements.tier.value = premiumPackage.tier;
    packageForm.elements.price.value = premiumPackage.price;
    packageForm.elements.permanent.checked = premiumPackage.permanent;
    packageForm.elements.durationDays.value = premiumPackage.permanent ? '' : premiumPackage.durationDays;
    syncDurationField();
    packageForm.elements.active.checked = premiumPackage.active;
    findPart('package-submit').textContent = 'Simpan';
    document.querySelector('[data-action="cancel-edit"]').hidden = false;
    packageForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  document.querySelector('[data-action="cancel-edit"]').addEventListener('click', resetPackageForm);

  packageForm.addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    const saveResult = await YannApi.request('/panel/api/premium/packages', {
      method: 'POST',
      body: {
        id: packageForm.elements.id.value || undefined,
        name: packageForm.elements.name.value,
        tier: packageForm.elements.tier.value,
        price: Number(packageForm.elements.price.value),
        durationDays: Number(packageForm.elements.durationDays.value),
        permanent: packageForm.elements.permanent.checked,
        active: packageForm.elements.active.checked
      }
    });
    showFormMessage('package-message', saveResult.ok, saveResult.ok ? 'Paketnya udah disimpan.' : (saveResult.data.message || 'Gagal nyimpen.'));
    if (saveResult.ok) {
      resetPackageForm();
      loadPremium();
    }
  });

  // ---------- API Key buatan dev ----------
  // Rank & jatah harian ikut key-nya. Masa berlaku 0-1000 hari (0 = langsung nggak berlaku) atau permanen.
  const devKeyForm = document.querySelector('[data-form="dev-key"]');

  function devKeyExpiryText(devKey) {
    if (!devKey.expiresAt) return 'Permanen';
    const expiryDate = new Date(devKey.expiresAt).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
    return devKey.expired ? `Habis ${expiryDate}` : `Sampai ${expiryDate}`;
  }

  async function loadDevKeys() {
    const devKeyResult = await YannApi.request('/panel/api/dev-keys');
    if (!devKeyResult.ok) {
      findPart('dev-key-list').innerHTML = `<div class="empty">${YannApi.escapeText(devKeyResult.data.message || 'Gagal ngambil daftar key.')}</div>`;
      return;
    }
    const devKeys = devKeyResult.data.keys;
    findPart('dev-key-count').textContent = devKeys.length + ' key';
    findPart('dev-key-list').innerHTML = devKeys.length
      ? devKeys.map((devKey) => `
          <div class="tile list-item" data-dev-key="${devKey.id}" data-plain-key="${YannApi.escapeText(devKey.plainKey || '')}">
            <span class="list-main"><span class="list-title"><code>${YannApi.escapeText(devKey.plainKey || devKey.prefix + '…')}</code></span><br>
              <span class="muted small-text">${YannApi.escapeText(devKey.note)} · ${TIER_NAMES[devKey.tier] || devKey.tier} · ${devKey.usageToday} request hari ini · ${devKey.lastUsedAt ? 'dipakai ' + YannApi.timeAgo(devKey.lastUsedAt) : 'belum dipakai'}</span><br>
              <span class="badge ${devKey.expired ? 'danger' : 'good'}">${devKeyExpiryText(devKey)}</span></span>
            <span class="row actions">
              <input class="input" type="number" inputmode="numeric" min="0" max="1000" step="1" placeholder="Hari" aria-label="Masa berlaku baru (hari)" data-key-days>
              <label class="switch"><input type="checkbox" data-key-permanent><span class="switch-track"></span>Permanen</label>
              <button type="button" class="button small secondary" data-key-action="duration">Ubah masa berlaku</button>
              <button type="button" class="button small secondary" data-key-action="copy"${devKey.plainKey ? '' : ' disabled'}>Salin</button>
              <button type="button" class="button small danger" data-key-action="revoke">Cabut</button>
            </span>
          </div>`).join('')
      : '<div class="empty">Belum ada key buatan dev.</div>';
  }

  function syncDevKeyDurationField() {
    const isPermanent = devKeyForm.elements.permanent.checked;
    devKeyForm.elements.durationDays.disabled = isPermanent;
    devKeyForm.elements.durationDays.required = !isPermanent;
  }
  devKeyForm.elements.permanent.addEventListener('change', syncDevKeyDurationField);

  devKeyForm.addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    const makeResult = await YannApi.request('/panel/api/dev-keys', {
      method: 'POST',
      body: {
        key: devKeyForm.elements.key.value,
        note: devKeyForm.elements.note.value,
        tier: devKeyForm.elements.tier.value,
        durationDays: Number(devKeyForm.elements.durationDays.value),
        permanent: devKeyForm.elements.permanent.checked
      }
    });
    showFormMessage('dev-key-message', makeResult.ok, makeResult.ok ? `Key jadi: ${makeResult.data.apiKey}` : (makeResult.data.message || 'Gagal bikin key.'));
    if (makeResult.ok) {
      devKeyForm.reset();
      syncDevKeyDurationField();
      loadDevKeys();
    }
  });

  findPart('dev-key-list').addEventListener('click', async (clickEvent) => {
    const keyButton = clickEvent.target.closest('[data-key-action]');
    if (!keyButton) return;
    const keyItem = keyButton.closest('[data-dev-key]');
    const keyAction = keyButton.dataset.keyAction;
    if (keyAction === 'copy') {
      try {
        await navigator.clipboard.writeText(keyItem.dataset.plainKey);
        YannApi.showToast('API key udah disalin');
      } catch {
        YannApi.showToast('Gagal nyalin');
      }
      return;
    }
    // kolom hari kosong jangan dianggap 0 (key langsung mati)
    if (keyAction === 'duration' && !keyItem.querySelector('[data-key-permanent]').checked && keyItem.querySelector('[data-key-days]').value === '') {
      return YannApi.showToast('Isi jumlah harinya dulu, atau centang Permanen.');
    }
    if (keyAction === 'revoke' && !(await YannApi.askConfirm('Yang pakai key ini langsung nggak bisa akses endpoint Premium lagi.', { title: 'Cabut key ini?', confirmText: 'Cabut', danger: true }))) return;
    keyButton.disabled = true;
    const keyResult = keyAction === 'revoke'
      ? await YannApi.request(`/panel/api/dev-keys/${encodeURIComponent(keyItem.dataset.devKey)}/revoke`, { method: 'POST', body: {} })
      : await YannApi.request(`/panel/api/dev-keys/${encodeURIComponent(keyItem.dataset.devKey)}/duration`, {
        method: 'POST',
        body: { durationDays: Number(keyItem.querySelector('[data-key-days]').value), permanent: keyItem.querySelector('[data-key-permanent]').checked }
      });
    keyButton.disabled = false;
    if (!keyResult.ok) return YannApi.showToast(keyResult.data.message || 'Gagal. Coba lagi.');
    YannApi.showToast(keyAction === 'revoke' ? 'Key-nya udah dicabut.' : 'Masa berlaku udah diubah, dihitung dari sekarang.');
    loadDevKeys();
  });

  // ---------- Endpoint ----------
  // Endpoint dari file plugin/. Edit, plan, sembunyiin & hapus disimpan di database, file-nya nggak berubah.
  let panelEndpoints = [];
  let endpointFilter = 'all';
  let editingEndpointPath = '';

  function planLabel(requiredTier) {
    return requiredTier ? (requiredTier === 'PREMIUM' ? 'Premium' : `${TIER_NAMES[requiredTier] || requiredTier}+`) : 'Gratis';
  }

  function isEndpointShown(endpoint) {
    const searchText = findPart('endpoint-search').value.trim().toLowerCase();
    const searchTarget = [endpoint.name, endpoint.fileName, endpoint.path, endpoint.category, endpoint.source].join(' ').toLowerCase();
    if (searchText && !searchTarget.includes(searchText)) return false;
    if (endpointFilter === 'deleted') return endpoint.deleted;
    if (endpoint.deleted) return endpointFilter === 'all';
    if (endpointFilter === 'hidden') return endpoint.hidden;
    if (endpointFilter === 'free') return !endpoint.requiredTier;
    if (endpointFilter === 'premium') return Boolean(endpoint.requiredTier);
    if (endpointFilter === 'nexray') return endpoint.source === 'nexray';
    if (endpointFilter === 'theresav') return endpoint.source === 'theresav';
    if (endpointFilter === 'local') return endpoint.source === 'local';
    return true;
  }

  function endpointEditForm(endpoint) {
    const planOptions = [
      ['', `Ikut file (${planLabel(endpoint.fileRequiredTier)})`],
      ['FREE', 'Gratis'], ['PREMIUM', 'Premium']
    ];
    return `
      <form class="endpoint-edit" data-form="endpoint-edit">
        <label class="field">Nama<input class="input" name="name" maxlength="60" value="${YannApi.escapeText(endpoint.customName)}" placeholder="${YannApi.escapeText(endpoint.fileName)}"></label>
        <label class="field">Kategori<input class="input" name="category" maxlength="30" value="${YannApi.escapeText(endpoint.customCategory)}" placeholder="${YannApi.escapeText(endpoint.fileCategory)}"></label>
        <label class="field">Deskripsi<textarea class="input" name="description" maxlength="300" rows="3" placeholder="${YannApi.escapeText(endpoint.fileDescription || 'Belum ada deskripsi')}">${YannApi.escapeText(endpoint.customDescription)}</textarea></label>
        <div class="field">Plan (siapa yang boleh pakai)
          <div class="choice-row">${planOptions.map(([tierValue, labelText]) => `<label class="choice"><input type="radio" name="requiredTier" value="${tierValue}"${endpoint.customRequiredTier === tierValue ? ' checked' : ''}><span>${labelText}</span></label>`).join('')}</div>
        </div>
        <p class="muted small-text">Kolom yang dikosongin balik ke isi file.</p>
        <div class="row actions">
          <button type="submit" class="button small">Simpan</button>
          <button type="button" class="button small secondary" data-endpoint-action="cancel-edit">Batal</button>
        </div>
      </form>`;
  }

  function makeEndpointCard(endpoint) {
    const hasCustom = endpoint.customName || endpoint.customCategory || endpoint.customDescription || endpoint.customRequiredTier || endpoint.hidden || endpoint.deleted;
    const sourceBadge = endpoint.source && endpoint.source !== 'local' ? `<span class="badge accent-blue">${YannApi.escapeText(endpoint.source)}</span>` : '';
    const stateBadges = [
      sourceBadge,
      endpoint.deleted ? '<span class="badge danger">Dihapus</span>' : '',
      endpoint.hidden ? '<span class="badge">Disembunyiin</span>' : '',
      endpoint.lockedAtSource ? '<span class="badge danger" title="Muncul lagi sendiri begitu apikey kyzz udah premium">Butuh apikey premium di sumber</span>' : '',
      hasCustom && !endpoint.deleted && !endpoint.hidden ? '<span class="badge">Diedit</span>' : ''
    ].join('');
    const isEditing = editingEndpointPath === endpoint.path;
    const actionButtons = endpoint.deleted
      ? `<button type="button" class="button small" data-endpoint-action="restore">Pulihin</button>`
      : `<button type="button" class="button small" data-endpoint-action="edit">Edit</button>
         <button type="button" class="button small secondary" data-endpoint-action="${endpoint.hidden ? 'show' : 'hide'}">${endpoint.hidden ? 'Munculin' : 'Sembunyiin'}</button>
         <button type="button" class="button small danger" data-endpoint-action="delete">Hapus</button>`;
    return `
      <article class="card section endpoint-admin${endpoint.deleted ? ' is-deleted' : ''}" data-endpoint-path="${YannApi.escapeText(endpoint.path)}">
        <div class="row space-between">
          <span class="row"><span class="method ${endpoint.method === 'POST' ? 'post' : ''}">${endpoint.method}</span><span class="list-title">${YannApi.escapeText(endpoint.name)}</span></span>
          <span class="row">${stateBadges}<span class="badge ${endpoint.requiredTier ? 'accent' : ''}">${planLabel(endpoint.requiredTier)}</span></span>
        </div>
        <div class="endpoint-path">${YannApi.escapeText(endpoint.path)}</div>
        <div class="muted small-text">${YannApi.escapeText(endpoint.category)}${endpoint.description ? ' · ' + YannApi.escapeText(endpoint.description) : ''}</div>
        ${isEditing ? endpointEditForm(endpoint) : `<div class="row actions">${actionButtons}${hasCustom ? '<button type="button" class="link-button" data-endpoint-action="reset">Balikin ke file</button>' : ''}</div>`}
      </article>`;
  }

  function renderEndpoints() {
    const shownEndpoints = panelEndpoints.filter(isEndpointShown);
    findPart('endpoint-count').textContent = `${shownEndpoints.length} dari ${panelEndpoints.length}`;
    findPart('endpoint-list').innerHTML = shownEndpoints.length
      ? shownEndpoints.map(makeEndpointCard).join('')
      : `<div class="card section empty">${panelEndpoints.length ? 'Nggak ada endpoint yang cocok.' : 'Belum ada endpoint. Tambahin file .js di folder plugin/.'}</div>`;
  }

  async function loadEndpoints() {
    const endpointResult = await YannApi.request('/panel/api/endpoints');
    if (!endpointResult.ok) return YannApi.showToast(endpointResult.data.message || 'Endpoint gagal diambil.');
    panelEndpoints = endpointResult.data.endpoints;
    renderEndpoints();
  }

  // daftar endpoint panjang: digambar ulang abis jeda ngetik, bukan tiap huruf
  let endpointSearchTimer = null;
  findPart('endpoint-search').addEventListener('input', () => {
    clearTimeout(endpointSearchTimer);
    endpointSearchTimer = setTimeout(() => requestAnimationFrame(renderEndpoints), 150);
  });
  findPart('endpoint-filter').addEventListener('click', (clickEvent) => {
    const filterButton = clickEvent.target.closest('[data-filter]');
    if (!filterButton) return;
    endpointFilter = filterButton.dataset.filter;
    for (const button of findPart('endpoint-filter').querySelectorAll('[data-filter]')) button.classList.toggle('active', button === filterButton);
    renderEndpoints();
  });

  findPart('endpoint-list').addEventListener('click', async (clickEvent) => {
    const actionButton = clickEvent.target.closest('[data-endpoint-action]');
    if (!actionButton) return;
    const endpointPath = actionButton.closest('[data-endpoint-path]').dataset.endpointPath;
    const endpointAction = actionButton.dataset.endpointAction;
    if (endpointAction === 'edit' || endpointAction === 'cancel-edit') {
      editingEndpointPath = endpointAction === 'edit' ? endpointPath : '';
      return renderEndpoints();
    }
    const confirmTexts = {
      delete: ['Hapus endpoint ini?', 'Endpoint-nya mati & hilang dari Docs. Yang manggil dapet "Endpoint ini udah dihapus". Bisa dipulihin dari filter Dihapus.', 'Hapus', true],
      hide: ['Sembunyiin endpoint ini?', 'Hilang dari Docs, tapi tetap jalan buat yang udah tau URL-nya.', 'Sembunyiin', false],
      reset: ['Balikin ke isi file?', 'Edit, plan, sembunyi & hapus dari Panel buat endpoint ini dibuang semua.', 'Balikin', true]
    };
    if (confirmTexts[endpointAction]) {
      const [titleText, questionText, confirmText, isDanger] = confirmTexts[endpointAction];
      if (!(await YannApi.askConfirm(questionText, { title: titleText, confirmText, danger: isDanger }))) return;
    }
    actionButton.disabled = true;
    const stateResult = await YannApi.request('/panel/api/endpoints/state', { method: 'POST', body: { path: endpointPath, state: endpointAction } });
    const doneTexts = { delete: 'Endpoint dihapus.', restore: 'Endpoint dipulihin.', hide: 'Endpoint disembunyiin.', show: 'Endpoint dimunculin lagi.', reset: 'Endpoint balik ke isi file.' };
    YannApi.showToast(stateResult.ok ? doneTexts[endpointAction] : (stateResult.data.message || 'Gagal.'));
    loadEndpoints();
  });

  findPart('endpoint-list').addEventListener('submit', async (submitEvent) => {
    if (!submitEvent.target.matches('[data-form="endpoint-edit"]')) return;
    submitEvent.preventDefault();
    const editForm = submitEvent.target;
    const endpointPath = editForm.closest('[data-endpoint-path]').dataset.endpointPath;
    const saveResult = await YannApi.request('/panel/api/endpoints/edit', {
      method: 'POST',
      body: {
        path: endpointPath,
        name: editForm.elements.name.value,
        category: editForm.elements.category.value,
        description: editForm.elements.description.value,
        requiredTier: editForm.elements.requiredTier.value
      }
    });
    if (!saveResult.ok) return YannApi.showToast(saveResult.data.message || 'Gagal nyimpen.');
    YannApi.showToast('Endpoint udah disimpan.');
    editingEndpointPath = '';
    loadEndpoints();
  });

  // ---------- Kesehatan API ----------
  // Hasil cek otomatis tiap 12 jam + error dari user asli. Pesan error di sini yang asli, user cuma lihat pesan umum.
  let healthEndpoints = [];
  let healthFilter = 'problem';
  let isHealthRunning = false;

  function hasCheckError(endpoint) {
    return endpoint.checkStatus === 'error';
  }

  function hasUserError(endpoint) {
    return endpoint.lastErrorFrom === 'user';
  }

  function isHealthShown(endpoint) {
    const searchText = findPart('health-search').value.trim().toLowerCase();
    const searchTarget = [endpoint.name, endpoint.path, endpoint.source, endpoint.checkMessage, endpoint.lastErrorMessage].join(' ').toLowerCase();
    if (searchText && !searchTarget.includes(searchText)) return false;
    if (healthFilter === 'problem') return hasCheckError(endpoint) || hasUserError(endpoint);
    if (healthFilter === 'check') return hasCheckError(endpoint);
    if (healthFilter === 'user') return hasUserError(endpoint);
    if (healthFilter === 'ok') return endpoint.checkStatus === 'ok';
    if (healthFilter === 'untested') return !endpoint.checkStatus;
    return true;
  }

  function makeHealthCard(endpoint) {
    const statusBadge = endpoint.checkStatus === 'ok'
      ? '<span class="badge good">Sehat</span>'
      : endpoint.checkStatus === 'error' ? '<span class="badge danger">Error</span>' : `<span class="badge">${endpoint.testable ? 'Belum dicek' : 'Nggak dites'}</span>`;
    const checkLine = endpoint.checkedAt
      ? `<div class="muted small-text">Cek terakhir ${YannApi.escapeText(YannApi.formatTime(endpoint.checkedAt))}${endpoint.checkMs ? ` · ${endpoint.checkMs} ms` : ''}</div>`
      : '';
    const errorLine = endpoint.lastErrorAt
      ? `<div class="health-error"><b>${endpoint.lastErrorFrom === 'user' ? 'Error dari user' : 'Error pas dicek'}</b> · kode ${YannApi.escapeText(String(endpoint.lastErrorCode || '-'))} · ${YannApi.escapeText(YannApi.formatTime(endpoint.lastErrorAt))}${endpoint.userErrorCount ? ` · ${endpoint.userErrorCount}x dari user` : ''}<br><code>${YannApi.escapeText(endpoint.lastErrorMessage || '-')}</code></div>`
      : '';
    return `
      <article class="card section">
        <div class="row space-between">
          <span class="list-title">${YannApi.escapeText(endpoint.name)}</span>
          <span class="row"><span class="badge accent-blue">${YannApi.escapeText(endpoint.source)}</span>${statusBadge}</span>
        </div>
        <div class="endpoint-path">${YannApi.escapeText(endpoint.path)}</div>
        ${checkLine}${errorLine}
      </article>`;
  }

  function renderHealth() {
    const shownEndpoints = healthEndpoints.filter(isHealthShown);
    findPart('health-count').textContent = `${shownEndpoints.length} endpoint`;
    // daftar dibatasi biar halaman nggak berat, sisanya pakai cari
    findPart('health-list').innerHTML = shownEndpoints.length
      ? shownEndpoints.slice(0, 200).map(makeHealthCard).join('')
      : '<div class="card section empty">Nggak ada endpoint di sini.</div>';
  }

  async function loadHealth() {
    const healthResult = await YannApi.request('/panel/api/health');
    if (!healthResult.ok) return YannApi.showToast(healthResult.data.message || 'Data kesehatan gagal diambil.');
    const healthData = healthResult.data;
    healthEndpoints = healthData.endpoints;
    const statTiles = [
      ['Sehat', healthData.summary.ok],
      ['Error pas dicek', healthData.summary.error],
      ['Error dari user', healthData.summary.userErrors],
      ['Nggak dites', healthData.summary.notTested]
    ];
    findPart('health-stats').innerHTML = statTiles.map(([labelText, numberValue]) =>
      `<div class="tile"><div class="stat-number">${Number(numberValue) || 0}</div><div class="stat-label">${labelText}</div></div>`).join('');
    if (!isHealthRunning) {
      findPart('health-state').textContent = healthData.lastCheckedAt ? `Cek terakhir: ${YannApi.formatTime(healthData.lastCheckedAt)}` : 'Belum pernah dicek.';
    }
    const kyzzQuota = healthData.kyzzQuota;
    findPart('kyzz-quota').textContent = kyzzQuota && kyzzQuota.dailyLimit
      ? `Jatah apikey kyzz (${kyzzQuota.role || 'free'}): sisa ${kyzzQuota.remaining} dari ${kyzzQuota.dailyLimit} request hari ini, reset ${YannApi.formatTime(kyzzQuota.resetAt)}.`
      : 'Jatah apikey kyzz nggak bisa dicek sekarang.';
    renderHealth();
  }

  // ---------- Provider ----------
  async function loadProviders() {
    const providerResult = await YannApi.request('/panel/api/providers');
    if (!providerResult.ok) return YannApi.showToast(providerResult.data.message || 'Daftar provider gagal diambil.');
    const providers = providerResult.data.providers;
    findPart('provider-count').textContent = `${providers.length} provider`;
    findPart('provider-list').innerHTML = providers.map((provider) => {
      const keyBadge = provider.keySet === null
        ? '<span class="badge">Tanpa apikey</span>'
        : provider.keySet ? '<span class="badge good">Apikey terisi</span>' : '<span class="badge danger">Apikey kosong</span>';
      return `
      <article class="card section">
        <div class="row space-between">
          <span class="list-title">${YannApi.escapeText(provider.name)}</span>
          <span class="row"><span class="badge accent-blue">${YannApi.escapeText(provider.source)}</span>${keyBadge}</span>
        </div>
        <div class="endpoint-path">${YannApi.escapeText(provider.baseUrl)}</div>
        <div class="muted small-text">${provider.endpointCount} endpoint · ${provider.shownCount} tampil di Docs · ${provider.endpointCount - provider.shownCount} cadangan/disembunyiin</div>
        <div class="muted small-text">Sehat ${provider.ok} · error pas dicek ${provider.error} · error dari user ${provider.userErrors}</div>
      </article>`;
    }).join('');
  }

  // cek dijalanin per batch (maks ~40 detik per batch) sampai semua kelar
  findPart('health-run').addEventListener('click', async () => {
    if (isHealthRunning) return;
    isHealthRunning = true;
    const runButton = findPart('health-run');
    runButton.disabled = true;
    let runStartedAt = 0;
    let checkedTotal = 0;
    try {
      for (;;) {
        findPart('health-state').textContent = `Lagi ngecek… ${checkedTotal} endpoint udah dicek.`;
        const runResult = await YannApi.request('/panel/api/health/run', { method: 'POST', body: { runStartedAt } });
        if (!runResult.ok) {
          YannApi.showToast(runResult.data.message || 'Cek gagal. Coba lagi ya.');
          break;
        }
        runStartedAt = runResult.data.runStartedAt;
        checkedTotal += runResult.data.checked;
        if (runResult.data.remaining === 0 || runResult.data.checked === 0) {
          YannApi.showToast(`Cek selesai, ${checkedTotal} endpoint dicek.`);
          break;
        }
      }
    } finally {
      isHealthRunning = false;
      runButton.disabled = false;
      loadHealth();
    }
  });

  let healthSearchTimer = null;
  findPart('health-search').addEventListener('input', () => {
    clearTimeout(healthSearchTimer);
    healthSearchTimer = setTimeout(() => requestAnimationFrame(renderHealth), 150);
  });
  findPart('health-filter').addEventListener('click', (clickEvent) => {
    const filterButton = clickEvent.target.closest('[data-filter]');
    if (!filterButton) return;
    healthFilter = filterButton.dataset.filter;
    for (const button of findPart('health-filter').querySelectorAll('[data-filter]')) button.classList.toggle('active', button === filterButton);
    renderHealth();
  });

  // ---------- Pengaturan ----------
  async function loadSettings() {
    const summary = summaryData || await readSummary();
    if (!summary) return;
    findPart('maintenance-enabled').checked = summary.maintenance.enabled;
    findPart('maintenance-message').value = summary.maintenance.message;
    findPart('announce-message').value = summary.announcement || '';
  }

  document.querySelector('[data-action="save-settings"]').addEventListener('click', async (clickEvent) => {
    const saveButton = clickEvent.currentTarget;
    const settingsMessage = findPart('settings-message');
    saveButton.disabled = true;
    const saveResult = await YannApi.request('/panel/api/settings', {
      method: 'POST',
      body: {
        maintenanceEnabled: findPart('maintenance-enabled').checked,
        maintenanceMessage: findPart('maintenance-message').value,
        announceMessage: findPart('announce-message').value
      }
    });
    saveButton.disabled = false;
    settingsMessage.textContent = saveResult.ok ? 'Tersimpan.' : (saveResult.data.message || 'Gagal nyimpen.');
    settingsMessage.className = 'message ' + (saveResult.ok ? 'success' : 'error');
    if (saveResult.ok) summaryData = null;
  });

  window.addEventListener('hashchange', () => {
    const hashTab = location.hash.slice(1);
    if (['summary', 'users', 'activity', 'premium', 'endpoints', 'health', 'settings'].includes(hashTab)) openTab(hashTab);
  });
  YannApi.renderInfoCards(findPart('info-cards'));
  const startTab = location.hash.slice(1);
  openTab(['summary', 'users', 'activity', 'premium', 'endpoints', 'health', 'settings'].includes(startTab) ? startTab : 'summary');
})();
