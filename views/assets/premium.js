'use strict';
// Halaman Premium: status, pilih paket, bayar QRIS Meldapay, cek pembayaran otomatis.
(async function () {
  const account = await YannApi.setupTopbar();
  if (!account) return location.assign('/?next=/premium');
  YannApi.startPresence();

  const findPart = (partName) => document.querySelector(`[data-part="${partName}"]`);
  const STATUS_NAMES = { pending: 'Menunggu bayar', paid: 'Lunas', expired: 'Kedaluwarsa' };
  const STATUS_BADGES = { pending: 'accent', paid: 'good', expired: 'danger' };
  let checkTimer = null;
  let countdownTimer = null;

  function formatRupiah(amount) {
    return 'Rp' + Number(amount || 0).toLocaleString('id-ID');
  }

  function premiumText(premium) {
    if (premium.isOwner) return 'Kamu developer: semua endpoint Premium terbuka.';
    if (premium.isPremium) return `Premium aktif sampai ${YannApi.formatTime(premium.expiresAt)}.`;
    return 'Kamu belum Premium.';
  }

  function renderPackages(packages, paymentReady) {
    const packageContainer = findPart('packages');
    if (!paymentReady) {
      packageContainer.innerHTML = '<div class="empty">Pembayaran belum diatur developer.</div>';
      return;
    }
    packageContainer.innerHTML = packages.length
      ? packages.map((premiumPackage) => `
          <div class="tile package-card">
            <div class="list-title">${YannApi.escapeText(premiumPackage.name)}</div>
            <div class="package-price">${formatRupiah(premiumPackage.price)}</div>
            <div class="muted small-text">${premiumPackage.durationDays} hari</div>
            <button type="button" class="button small" data-package-id="${premiumPackage.id}">Beli</button>
          </div>`).join('')
      : '<div class="empty">Belum ada paket.</div>';
  }

  function renderHistory(invoices) {
    findPart('history').innerHTML = invoices.length
      ? invoices.map((invoice) => `
          <div class="activity">
            <span><b>${YannApi.escapeText(invoice.packageName)}</b> · ${formatRupiah(invoice.total)}<br><span class="muted small-text">${YannApi.formatTime(invoice.createdAt)}</span></span>
            <span>${invoice.status === 'pending' ? `<button type="button" class="link-button" data-open-invoice="${YannApi.escapeText(invoice.invoiceId)}">Bayar</button> ` : ''}<span class="badge ${STATUS_BADGES[invoice.status]}">${STATUS_NAMES[invoice.status]}</span></span>
          </div>`).join('')
      : '<div class="empty">Belum ada tagihan.</div>';
  }

  function stopTimers() {
    clearInterval(checkTimer);
    clearInterval(countdownTimer);
  }

  function renderInvoice(invoice) {
    const invoiceSection = findPart('invoice');
    invoiceSection.hidden = false;
    stopTimers();
    if (invoice.status === 'paid') {
      invoiceSection.innerHTML = `<div class="qris-box"><div class="status-code">✓</div><h2 class="section-title">Pembayaran berhasil</h2><p class="muted">${YannApi.escapeText(invoice.packageName)} aktif. Terima kasih!</p></div>`;
      return;
    }
    if (invoice.status === 'expired') {
      invoiceSection.innerHTML = '<div class="qris-box"><h2 class="section-title">Tagihan kedaluwarsa</h2><p class="muted">Pilih paket lagi untuk membuat tagihan baru.</p></div>';
      return;
    }
    invoiceSection.innerHTML = `
      <div class="qris-box">
        <h2 class="section-title">Scan QRIS untuk bayar</h2>
        <div class="muted small-text">${YannApi.escapeText(invoice.packageName)} · ${invoice.durationDays} hari</div>
        ${invoice.qrisImage ? `<img class="qris-image" src="${YannApi.escapeText(invoice.qrisImage)}" alt="QRIS" referrerpolicy="no-referrer">` : ''}
        <div class="total-amount">${formatRupiah(invoice.total)}</div>
        ${invoice.fee ? `<div class="muted small-text">Harga ${formatRupiah(invoice.amount)} + biaya ${formatRupiah(invoice.fee)}</div>` : ''}
        <div class="small-text" data-part="countdown"></div>
        <div class="row">
          ${invoice.paymentLink ? `<a class="button small secondary" href="${YannApi.escapeText(invoice.paymentLink)}" target="_blank" rel="noopener">Buka halaman bayar</a>` : ''}
          <button type="button" class="button small" data-action="check-invoice">Cek pembayaran</button>
        </div>
        <div class="muted small-text">Status dicek otomatis. Jangan tutup halaman ini sampai lunas.</div>
      </div>`;
    invoiceSection.dataset.invoiceId = invoice.invoiceId;
    function refreshCountdown() {
      const countdownElement = findPart('countdown');
      if (!countdownElement || !invoice.expiredAt) return;
      const secondsLeft = Math.max(0, Math.round((new Date(invoice.expiredAt).getTime() - Date.now()) / 1000));
      countdownElement.textContent = secondsLeft > 0 ? `Berlaku ${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, '0')}` : 'Waktu habis';
    }
    refreshCountdown();
    countdownTimer = setInterval(refreshCountdown, 1000);
    checkTimer = setInterval(() => { if (document.visibilityState === 'visible') checkInvoice(invoice.invoiceId, false); }, 5000);
    invoiceSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function checkInvoice(invoiceId, showWaiting) {
    const checkResult = await YannApi.request('/account/premium/invoices/' + encodeURIComponent(invoiceId));
    if (!checkResult.ok) return YannApi.showToast(checkResult.data.message || 'Gagal cek pembayaran.');
    const invoice = checkResult.data.invoice;
    if (invoice.status !== 'pending') {
      renderInvoice(invoice);
      findPart('premium-state').textContent = premiumText(checkResult.data.premium);
      loadPage(false);
    } else if (showWaiting) {
      YannApi.showToast('Belum dibayar.');
    }
  }

  async function loadPage(openPending) {
    const premiumResult = await YannApi.request('/account/premium');
    if (!premiumResult.ok) {
      findPart('premium-state').textContent = premiumResult.data.message || 'Gagal memuat.';
      return;
    }
    const premiumData = premiumResult.data;
    findPart('premium-state').textContent = premiumText(premiumData.premium);
    findPart('sandbox-note').hidden = !premiumData.sandbox;
    renderPackages(premiumData.packages, premiumData.paymentReady);
    renderHistory(premiumData.invoices);
    if (openPending) {
      const pendingInvoice = premiumData.invoices.find((invoice) => invoice.status === 'pending' && (!invoice.expiredAt || new Date(invoice.expiredAt) > new Date()));
      if (pendingInvoice) renderInvoice(pendingInvoice);
    }
  }

  document.addEventListener('click', async (clickEvent) => {
    const buyButton = clickEvent.target.closest('[data-package-id]');
    if (buyButton) {
      buyButton.disabled = true;
      const invoiceResult = await YannApi.request('/account/premium/invoices', { method: 'POST', body: { packageId: buyButton.dataset.packageId } });
      buyButton.disabled = false;
      if (!invoiceResult.ok) return YannApi.showToast(invoiceResult.data.message || 'Tagihan gagal dibuat.');
      renderInvoice(invoiceResult.data.invoice);
      return loadPage(false);
    }
    const openButton = clickEvent.target.closest('[data-open-invoice]');
    if (openButton) return checkInvoice(openButton.dataset.openInvoice, false).then(async () => {
      const premiumResult = await YannApi.request('/account/premium');
      const invoice = premiumResult.ok && premiumResult.data.invoices.find((item) => item.invoiceId === openButton.dataset.openInvoice);
      if (invoice) renderInvoice(invoice);
    });
    if (clickEvent.target.closest('[data-action="check-invoice"]')) {
      checkInvoice(findPart('invoice').dataset.invoiceId, true);
    }
  });

  loadPage(true);
})();
