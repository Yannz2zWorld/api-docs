'use strict';
// Halaman login: Masuk, Daftar (kode verifikasi email), Lupa sandi, dan login Google.
(function () {
  const loginCard = document.querySelector('.login-card');
  const submitButton = loginCard.querySelector('[data-action="submit"]');
  const messageElement = loginCard.querySelector('[data-part="message"]');
  const turnstileBox = loginCard.querySelector('[data-part="turnstile"]');
  const googleButton = loginCard.querySelector('[data-action="google"]');
  const nextPage = new URLSearchParams(location.search).get('next') || '';

  const MODE_SETTINGS = {
    login: { buttonText: 'Masuk', subtitle: 'Masuk dulu buat lanjut', showTabs: true },
    register: { buttonText: 'Buat akun', subtitle: 'Buat akun baru', showTabs: true },
    verify: { buttonText: 'Verifikasi', subtitle: 'Verifikasi email', showTabs: false },
    forgot: { buttonText: 'Kirim kode', subtitle: 'Lupa sandi', showTabs: false },
    reset: { buttonText: 'Simpan sandi baru', subtitle: 'Buat sandi baru', showTabs: false }
  };
  const LOGIN_NOTICES = {
    google_denied: 'Login Google dibatalkan.',
    google_state: 'Sesi login Google kedaluwarsa. Coba lagi ya.',
    google_email: 'Email akun Google kamu belum terverifikasi.',
    google_error: 'Login Google gagal. Coba lagi ya.',
    google_not_ready: 'Login Google belum diatur.',
    maintenance: 'Webnya lagi maintenance.',
    restricted: 'Akun ini lagi diblokir.',
    turnstile: 'Selesaikan verifikasi keamanan dulu.'
  };

  let currentMode = 'login';
  let savedEmail = '';
  let turnstileSiteKey = null;
  let turnstileWidgetId = null;

  function showMessage(messageText, messageType) {
    messageElement.textContent = messageText || '';
    messageElement.className = 'message' + (messageType ? ' ' + messageType : '');
  }

  function switchMode(newMode) {
    currentMode = newMode;
    const modeSetting = MODE_SETTINGS[newMode];
    for (const formElement of loginCard.querySelectorAll('[data-form]')) formElement.hidden = formElement.dataset.form !== newMode;
    for (const tabButton of loginCard.querySelectorAll('[data-mode]')) tabButton.classList.toggle('active', tabButton.dataset.mode === newMode);
    loginCard.querySelector('[data-part="mode-tabs"]').hidden = !modeSetting.showTabs;
    loginCard.querySelector('[data-part="subtitle"]').textContent = modeSetting.subtitle;
    loginCard.querySelector('[data-part="verify-email"]').textContent = savedEmail;
    loginCard.querySelector('[data-part="reset-email"]').textContent = savedEmail;
    submitButton.textContent = modeSetting.buttonText;
    showMessage('');
    const firstInput = loginCard.querySelector(`[data-form="${newMode}"] input`);
    if (firstInput && savedEmail && firstInput.name === 'email') firstInput.value = savedEmail;
  }

  function readForm(modeName) {
    const formElement = loginCard.querySelector(`[data-form="${modeName}"]`);
    const formValues = {};
    for (const inputElement of formElement.querySelectorAll('input')) formValues[inputElement.name] = inputElement.value.trim();
    return formValues;
  }

  function readTurnstileToken() {
    if (!turnstileSiteKey || !window.turnstile || turnstileWidgetId === null) return undefined;
    return window.turnstile.getResponse(turnstileWidgetId) || '';
  }

  function resetTurnstile() {
    if (window.turnstile && turnstileWidgetId !== null) window.turnstile.reset(turnstileWidgetId);
  }

  async function sendForm(url, formValues) {
    const turnstileToken = readTurnstileToken();
    if (turnstileToken === '') {
      showMessage('Selesaikan verifikasi keamanan dulu.', 'error');
      return null;
    }
    const result = await YannApi.request(url, { method: 'POST', body: Object.assign({}, formValues, { turnstileToken }) });
    resetTurnstile();
    return result;
  }

  // Login berhasil: kartu login keluar dulu, baru pindah halaman.
  function leaveLoginPage(targetUrl) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return location.assign(targetUrl);
    document.querySelector('.login-wrap').classList.add('leaving');
    setTimeout(() => location.assign(targetUrl), 380);
  }

  async function submitCurrentMode() {
    submitButton.disabled = true;
    try {
      if (currentMode === 'login') {
        const formValues = readForm('login');
        savedEmail = formValues.email;
        const result = await sendForm('/auth/login', formValues);
        if (!result) return;
        if (result.ok) return leaveLoginPage(nextPage || result.data.redirect || '/home');
        if (result.data.verificationRequired) return switchMode('verify');
        return showMessage(result.data.message, 'error');
      }
      if (currentMode === 'register') {
        const formValues = readForm('register');
        savedEmail = formValues.email;
        const result = await sendForm('/auth/register', formValues);
        if (!result) return;
        if (result.ok || result.data.verificationRequired) {
          switchMode('verify');
          return showMessage(result.data.message, result.ok ? 'success' : 'error');
        }
        return showMessage(result.data.message, 'error');
      }
      if (currentMode === 'verify') {
        const result = await sendForm('/auth/email/verify', { email: savedEmail, code: readForm('verify').code });
        if (!result) return;
        if (result.ok) return leaveLoginPage(nextPage || '/home');
        return showMessage(result.data.message, 'error');
      }
      if (currentMode === 'forgot') {
        savedEmail = readForm('forgot').email;
        const result = await sendForm('/auth/password/forgot', { email: savedEmail });
        if (!result) return;
        if (!result.ok) return showMessage(result.data.message, 'error');
        switchMode('reset');
        return showMessage(result.data.message, 'success');
      }
      if (currentMode === 'reset') {
        const formValues = readForm('reset');
        const result = await sendForm('/auth/password/reset', { email: savedEmail, code: formValues.code, password: formValues.password });
        if (!result) return;
        if (result.ok) return leaveLoginPage('/home');
        return showMessage(result.data.message, 'error');
      }
    } finally {
      submitButton.disabled = false;
    }
  }

  async function resendCode() {
    const result = await sendForm('/auth/email/resend', { email: savedEmail });
    if (result) showMessage(result.data.message, result.ok ? 'success' : 'error');
  }

  function loadTurnstile() {
    window.onTurnstileReady = function () {
      turnstileWidgetId = window.turnstile.render(turnstileBox, { sitekey: turnstileSiteKey, theme: 'light' });
    };
    const turnstileScript = document.createElement('script');
    turnstileScript.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileReady';
    turnstileScript.async = true;
    document.head.appendChild(turnstileScript);
  }

  // Login Google: kalau Turnstile aktif, tokennya ikut dikirim ke /auth/google.
  googleButton.addEventListener('click', (clickEvent) => {
    clickEvent.preventDefault();
    const turnstileToken = readTurnstileToken();
    if (turnstileToken === '') return showMessage('Selesaikan verifikasi keamanan dulu.', 'error');
    const googleParameters = new URLSearchParams();
    if (turnstileToken) googleParameters.set('ts', turnstileToken);
    if (nextPage) googleParameters.set('next', nextPage);
    location.assign('/auth/google' + (googleParameters.toString() ? '?' + googleParameters : ''));
  });

  for (const tabButton of loginCard.querySelectorAll('[data-mode]')) tabButton.addEventListener('click', () => switchMode(tabButton.dataset.mode));
  for (const modeLink of loginCard.querySelectorAll('[data-mode-link]')) modeLink.addEventListener('click', () => switchMode(modeLink.dataset.modeLink));
  loginCard.querySelector('[data-action="resend"]').addEventListener('click', resendCode);
  submitButton.addEventListener('click', submitCurrentMode);
  for (const formElement of loginCard.querySelectorAll('[data-form]')) {
    formElement.addEventListener('submit', (submitEvent) => { submitEvent.preventDefault(); submitCurrentMode(); });
    formElement.addEventListener('keydown', (keyEvent) => { if (keyEvent.key === 'Enter') { keyEvent.preventDefault(); submitCurrentMode(); } });
  }

  const loginNotice = new URLSearchParams(location.search).get('login');
  if (loginNotice && LOGIN_NOTICES[loginNotice]) showMessage(LOGIN_NOTICES[loginNotice], 'error');

  YannApi.request('/auth/config').then((configResult) => {
    const loginConfig = configResult.ok ? configResult.data : {};
    loginCard.querySelector('[data-part="google-area"]').hidden = loginConfig.googleReady === false;
    turnstileSiteKey = loginConfig.turnstileSiteKey || null;
    if (turnstileSiteKey) loadTurnstile();
  });
  YannApi.showAnnouncement(document.querySelector('[data-part="announcement"]'));
  YannApi.renderInfoCards(document.querySelector('[data-part="info-cards"]'));
})();
