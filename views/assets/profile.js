'use strict';
// Halaman Profil: ganti nama, API key custom, email (pakai kode), sandi.
(async function () {
  const account = await YannApi.setupTopbar();
  if (!account) return location.assign('/?next=/profile');
  for (const panelLink of document.querySelectorAll('[data-link="panel"]')) panelLink.hidden = !account.isOwner;
  YannApi.startPresence();

  const profileResult = await YannApi.request('/account/profile');
  if (!profileResult.ok) return YannApi.showToast(profileResult.data.message || 'Profil gagal dimuat. Coba lagi ya.');
  const profile = profileResult.data.profile;
  let shownApiKey = profile.apiKey || '';

  function readForm(formName) {
    return document.querySelector(`[data-form="${formName}"]`);
  }

  function showMessage(formElement, messageText, isSuccess) {
    const messageElement = formElement.querySelector('[data-part="message"]');
    messageElement.textContent = messageText || '';
    messageElement.className = 'message ' + (isSuccess ? 'success' : 'error');
  }

  // kirim form, tombol dikunci selama nunggu biar nggak kekirim dobel
  async function sendForm(formElement, url, body) {
    const submitButton = formElement.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    showMessage(formElement, '', true);
    const result = await YannApi.request(url, { method: 'POST', body });
    submitButton.disabled = false;
    showMessage(formElement, result.data.message || (result.ok ? 'Beres.' : 'Gagal. Coba lagi ya.'), result.ok);
    return result;
  }

  function renderHeader() {
    document.querySelector('[data-part="account-name"]').textContent = profile.accountName;
    document.querySelector('[data-part="account-email"]').textContent = profile.email;
    document.querySelector('[data-part="login-with"]').textContent = profile.provider === 'password' ? 'Email' : 'Google';
    if (profile.picture) {
      const avatarElement = document.querySelector('[data-part="avatar"]');
      avatarElement.referrerPolicy = 'no-referrer';
      avatarElement.src = profile.picture;
    }
  }

  function renderApiKey() {
    document.querySelector('[data-part="api-key"]').textContent = shownApiKey || 'Belum punya API key.';
    document.querySelector('[data-action="copy-key"]').hidden = !shownApiKey;
  }

  // akun tanpa sandi (Google): nggak perlu sandi buat ganti email, bikin sandi pakai kode email
  function renderPasswordFields() {
    for (const passwordField of document.querySelectorAll('[data-part="needs-password"]')) passwordField.hidden = !profile.hasPassword;
    document.querySelector('[data-part="needs-code"]').hidden = profile.hasPassword;
  }

  function showEmailCodeForm(pendingEmail) {
    readForm('email-code').hidden = !pendingEmail;
    document.querySelector('[data-part="pending-email"]').textContent = pendingEmail ? `(${pendingEmail})` : '';
  }

  renderHeader();
  renderApiKey();
  renderPasswordFields();
  showEmailCodeForm(profile.pendingEmail);
  readForm('name').elements.name.value = profile.accountName;
  if (profile.isOwner) {
    document.querySelector('[data-part="email-note"]').textContent = 'Email owner diatur dari env OWNER_EMAIL, nggak bisa diganti di sini.';
    readForm('email').hidden = true;
  } else if (!profileResult.data.emailReady) {
    document.querySelector('[data-part="email-note"]').textContent = 'Ganti email belum bisa, pengiriman email belum diatur.';
    readForm('email').hidden = true;
  }

  readForm('name').addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    const result = await sendForm(submitEvent.target, '/account/profile/name', { name: submitEvent.target.elements.name.value });
    if (!result.ok) return;
    profile.accountName = result.data.accountName;
    renderHeader();
  });

  readForm('api-key').addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    const result = await sendForm(submitEvent.target, '/account/profile/api-key', { apiKey: submitEvent.target.elements.apiKey.value.trim() });
    if (!result.ok) return;
    shownApiKey = result.data.apiKey;
    submitEvent.target.elements.apiKey.value = '';
    renderApiKey();
  });

  document.querySelector('[data-action="random-key"]').addEventListener('click', async (clickEvent) => {
    if (shownApiKey && !(await YannApi.askConfirm('Key yang lama langsung nggak kepake lagi.', { title: 'Acak API key baru?', confirmText: 'Acak' }))) return;
    clickEvent.target.disabled = true;
    const result = await YannApi.request('/account/api-key', { method: 'POST' });
    clickEvent.target.disabled = false;
    if (!result.ok) return YannApi.showToast(result.data.message || 'API key gagal dibuat. Coba lagi ya.');
    shownApiKey = result.data.apiKey;
    renderApiKey();
    YannApi.showToast('API key baru udah jadi');
  });

  document.querySelector('[data-action="copy-key"]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(shownApiKey);
      YannApi.showToast('API key udah disalin');
    } catch {
      YannApi.showToast('Gagal nyalin');
    }
  });

  readForm('email').addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    const newEmail = submitEvent.target.elements.email.value.trim();
    const result = await sendForm(submitEvent.target, '/account/profile/email/request', { email: newEmail, password: submitEvent.target.elements.password.value });
    if (!result.ok) return;
    submitEvent.target.elements.password.value = '';
    showEmailCodeForm(newEmail.toLowerCase());
    readForm('email-code').elements.code.focus();
  });

  readForm('email-code').addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    const result = await sendForm(submitEvent.target, '/account/profile/email/confirm', { code: submitEvent.target.elements.code.value.trim() });
    if (!result.ok) return;
    profile.email = result.data.email;
    submitEvent.target.elements.code.value = '';
    readForm('email').elements.email.value = '';
    renderHeader();
    showEmailCodeForm('');
    YannApi.showToast('Email udah diganti');
  });

  document.querySelector('[data-action="password-code"]').addEventListener('click', async (clickEvent) => {
    clickEvent.target.disabled = true;
    const result = await YannApi.request('/account/profile/password/code', { method: 'POST' });
    clickEvent.target.disabled = false;
    showMessage(readForm('password'), result.data.message || 'Gagal kirim kode.', result.ok);
  });

  readForm('password').addEventListener('submit', async (submitEvent) => {
    submitEvent.preventDefault();
    const formFields = submitEvent.target.elements;
    const result = await sendForm(submitEvent.target, '/account/profile/password', {
      currentPassword: formFields.currentPassword.value, code: formFields.code.value.trim(), newPassword: formFields.newPassword.value
    });
    if (!result.ok) return;
    formFields.currentPassword.value = '';
    formFields.code.value = '';
    formFields.newPassword.value = '';
    profile.hasPassword = true;
    renderPasswordFields();
  });
})();
