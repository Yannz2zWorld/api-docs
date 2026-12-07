'use strict';
// Fungsi bareng semua halaman: request, kartu info (IP, lokasi, baterai, koneksi),
// presence buat Dev Panel, toast, logout, animasi masuk.
window.YannApi = (function () {
  // ---------- Bahasa (EN / Indo) ----------
  // Teks asli web bahasa Indonesia. Kalau user pilih EN, teks yang ada di kamus diganti ke Inggris,
  // termasuk yang muncul belakangan (toast, hasil request). Pilihan disimpan di localStorage.
  const LANGUAGE_STORAGE_KEY = 'yannz_language';
  const ENGLISH_TEXTS = {
    // menu & umum
    'Profil': 'Profile', 'Masuk': 'Log in', 'Keluar': 'Log out', 'Halo': 'Hello', 'Daftar': 'Sign up',
    'Salin': 'Copy', 'Coba': 'Try', 'Cek': 'Check', 'Acak': 'Random', 'Kembali': 'Back', 'atau': 'or',
    'Batal': 'Cancel', 'Oke': 'OK', 'Yakin?': 'Are you sure?', 'Nggak jadi': 'Never mind', 'Coba lagi': 'Try again',
    'Bentar ya…': 'One moment…', 'Bentar…': 'One moment…', 'Bentar, lagi dicek…': 'Checking…', 'Beres.': 'Done.',
    'Nggak ketahuan': 'Unknown', 'baru saja': 'just now', 'Nggak didukung': 'Not supported', 'Seluler': 'Cellular',
    'Lokasi': 'Location', 'Baterai': 'Battery', 'Koneksi': 'Connection', 'Pengumuman': 'Announcement',
    'menunggu respon…': 'waiting for response…',
    'API simpel buat bot dan project kamu': 'A simple API for your bots and projects',
    'Bentar ya, lagi nyiapin dashboard kamu': 'Hang on, getting your dashboard ready',
    'Nggak bisa nyambung ke server. Cek internet kamu ya.': "Can't reach the server. Please check your internet.",
    'Gagal keluar. Coba lagi ya.': "Couldn't log out. Please try again.",
    'Gambarnya nggak kebaca.': "Couldn't read the image.",
    'Pilih file gambar ya (JPG, PNG, atau WEBP).': 'Please choose an image file (JPG, PNG or WEBP).',
    'Gambarnya nggak bisa dibuka. Coba foto lain.': "Couldn't open the image. Try another one.",
    // judul tab
    'Home · Yannz API': 'Home · Yannz API', 'Docs · Yannz API': 'Docs · Yannz API', 'Price · Yannz API': 'Pricing · Yannz API',
    'Profil · Yannz API': 'Profile · Yannz API', 'Masuk · Yannz API': 'Log in · Yannz API',
    'Nggak ketemu · Yannz API': 'Not found · Yannz API', 'Price': 'Pricing',
    // home
    'Perangkat kamu': 'Your device', 'IP, lokasi, baterai, sama koneksi kamu sekarang.': 'Your current IP, location, battery and connection.',
    'Lihat paket': 'See plans', 'Buat API key': 'Create API key', 'Mulai': 'Get started', 'endpoint tersedia.': 'endpoints available.',
    'Dipakai buat endpoint Premium di luar browser (bot, script). Di Docs udah otomatis kepasang. Jangan dikasih ke orang lain ya.':
      "Used for Premium endpoints outside the browser (bots, scripts). It's filled in automatically on Docs. Don't share it with anyone.",
    'Semua endpoint, bisa langsung dicoba': 'Every endpoint, ready to try', 'Kelola web API': 'Manage the web API',
    'Status Premium belum bisa dicek.': "Couldn't check your Premium status.",
    'Kamu developer, semua endpoint Premium udah kebuka.': "You're the developer, every Premium endpoint is unlocked.",
    'Mau buka endpoint Premium? Ambil paketnya di sini.': 'Want Premium endpoints? Get a plan here.',
    'Belum punya API key.': "You don't have an API key yet.", 'Buat ulang': 'Regenerate', 'Bikin baru': 'Create new',
    'Bikin API key baru?': 'Create a new API key?', 'Acak API key baru?': 'Generate a new random API key?',
    'Key yang lama langsung nggak kepake lagi. Bot atau script yang masih pakai key lama harus diganti.':
      'The old key stops working right away. Bots or scripts still using it need the new one.',
    'Key yang lama langsung nggak kepake lagi.': 'The old key stops working right away.',
    'Key ini versi lama, isinya nggak bisa ditampilin. Klik Buat ulang sekali aja.': "This is an old key and can't be shown. Click Regenerate once.",
    'API key-nya gagal dibuat. Coba lagi ya.': "Couldn't create the API key. Please try again.",
    'API key gagal dibuat. Coba lagi ya.': "Couldn't create the API key. Please try again.",
    'API key baru udah jadi': 'New API key is ready', 'API key udah disalin': 'API key copied', 'Gagal nyalin': "Couldn't copy",
    // docs
    'Total': 'Total', 'endpoint di': 'endpoints in', 'kategori. Pilih endpoint, isi parameternya, terus tekan': 'categories. Pick an endpoint, fill in its parameters, then press',
    '. Contoh cURL ada di tiap endpoint.': '. Every endpoint has a cURL example.', 'Cari endpoint…': 'Search endpoints…', 'Cari endpoint': 'Search endpoints',
    'Semua': 'All', 'Nggak ada parameter.': 'No parameters.', 'Locked buat user biasa. Kamu Developer, jadi tetap bisa akses.': "Locked for regular users. You're the Developer, so you still have access.", 'Unduh file': 'Download file', 'Salin URL': 'Copy URL', 'Salin kode': 'Copy code',
    'Belum ada endpoint.': 'No endpoints yet.', 'Endpoint baru akan muncul di sini.': 'New endpoints will show up here.',
    'Nggak ada yang cocok.': 'No matches.', 'Kodenya udah disalin': 'Code copied', 'URL-nya udah disalin': 'URL copied',
    'Masuk dulu buat lihat daftar endpoint.': 'Log in to see the endpoint list.', 'Daftarnya cuma kebuka buat yang udah login.': 'The list is only available after logging in.',
    // price
    'Lagi mode tes, jadi pembayaran QRIS otomatis belum beneran.': "Test mode is on, so automatic QRIS payments aren't real yet.",
    'Pilih paket': 'Choose a plan', 'Bisa bayar pakai QRIS, GoPay, atau DANA. Abis bayar, Premium langsung kepake.': 'Pay with QRIS, GoPay or DANA. Premium is active right after payment.',
    'Pesanan kamu': 'Your orders', 'Cek invoice': 'Check invoice', 'Masukin kode pesanan buat lihat rincian & status pembayarannya.': 'Enter an order code to see its details and payment status.',
    'QRIS otomatis': 'Automatic QRIS', 'Scan, bayar, beres. Langsung aktif.': 'Scan, pay, done. Active instantly.',
    'Scan QRIS, lalu kirim bukti bayarnya.': 'Scan the QRIS, then send your proof of payment.',
    'Transfer ke GoPay, lalu kirim buktinya.': 'Transfer to GoPay, then send the proof.', 'Transfer ke DANA, lalu kirim buktinya.': 'Transfer to DANA, then send the proof.',
    'Belum dibayar': 'Unpaid', 'Lagi dicek': 'Being checked', 'Lunas': 'Paid', 'Ditolak': 'Rejected', 'Kedaluwarsa': 'Expired', 'Dibatalin': 'Cancelled',
    'Kamu belum Premium. Pilih paket di bawah buat buka endpoint Premium.': "You're not Premium yet. Pick a plan below to unlock Premium endpoints.",
    'Semua endpoint Premium': 'All Premium endpoints', 'Semua endpoint kebuka': 'Every endpoint unlocked', 'Request tanpa batas': 'Unlimited requests',
    'Prioritas server': 'Server priority', 'Badge Premium di profil': 'Premium badge on your profile',
    'Badge Kontolodon 🥶 di profil': 'Kontolodon 🥶 badge on your profile', 'Badge yare-yare😎 di profil': 'yare-yare😎 badge on your profile',
    '1.000 request / hari': '1,000 requests / day', '10.000 request / hari': '10,000 requests / day',
    'Cocok buat yang baru mulai.': 'Great for getting started.', 'Kuota gede, 10.000 request sehari.': 'Big quota, 10,000 requests a day.',
    'Tanpa batas, semua kebuka.': 'No limits, everything unlocked.', 'Atur hari': 'Set days', 'Permanen': 'Permanent',
    'MASA AKTIF': 'DURATION', 'FITUR': 'FEATURES', 'Pembayaran belum dibuka. Cek lagi nanti ya.': "Payments aren't open yet. Check back later.",
    'Paketnya belum ada.': 'No plans yet.', 'Belum ada pesanan.': 'No orders yet.', 'Mau bayar pakai apa?': 'How do you want to pay?',
    'Selesaikan atau batalin pesanan kamu yang sekarang dulu ya.': 'Please finish or cancel your current order first.',
    'QR-nya belum ada. Coba bikin pesanan lagi.': 'No QR code yet. Try making the order again.', 'Salin nomor': 'Copy number',
    'Kode': 'Code', 'Paket': 'Plan', 'Rank': 'Rank', 'Durasi': 'Duration', 'Cara bayar': 'Payment method', 'Harga': 'Price', 'Biaya': 'Fee',
    'Dibuat': 'Created', 'Pembayaran masuk!': 'Payment received!', 'Pesanannya kedaluwarsa': 'The order expired',
    'Santai, tinggal pilih paket lagi buat bikin pesanan baru.': 'No worries, just pick a plan again to make a new order.',
    'Pesanannya dibatalin': 'The order was cancelled', 'Sekarang kamu bisa pilih paket lagi.': 'You can pick a plan again now.',
    'Keburu bayar QRIS-nya? Tenang, tekan Cek status. Pembayarannya tetap masuk.': 'Already paid the QRIS? Relax, press Check status. The payment still goes through.',
    'Cek status': 'Check status', 'Bukti udah dikirim': 'Proof sent',
    'Tunggu bentar ya, lagi dicek. Kalau udah diterima, Premium langsung aktif.': "Hang on, it's being checked. Premium activates as soon as it's approved.",
    'Scan QRIS buat bayar': 'Scan the QRIS to pay', 'Transfer pas sesuai nominal di atas, biar gampang dicek.': 'Transfer the exact amount above so it is easy to verify.',
    'Nunggu pembayaran, dicek sendiri tiap beberapa detik.': 'Waiting for payment, checked automatically every few seconds.',
    'Udah bayar? Cek status': 'Paid already? Check status', 'Batalin pesanan': 'Cancel order', 'Lihat invoice': 'View invoice',
    'Waktunya habis': "Time's up", 'Gagal ngecek pesanan.': "Couldn't check the order.", 'Buktinya masih dicek. Sabar bentar ya.': 'The proof is still being checked. Please wait a bit.',
    'Belum ada pembayaran masuk buat pesanan ini.': 'No payment has come in for this order yet.',
    'Pembayarannya belum masuk nih. Tunggu sebentar lagi ya.': "The payment hasn't arrived yet. Please wait a little longer.",
    'Batalin pesanan?': 'Cancel the order?', 'Batalin': 'Cancel order', 'Gagal batalin pesanan.': "Couldn't cancel the order.",
    'Pesanannya udah dibatalin.': 'The order has been cancelled.', 'Gagal ngambil data. Coba refresh.': "Couldn't load data. Try refreshing.",
    'Pesanannya nggak kebuka.': "Couldn't open the order.", 'Pesanannya gagal dibuat.': "Couldn't create the order.", 'Udah disalin.': 'Copied.',
    'Kodenya huruf & angka aja, contoh YPZL3BVPQKS6.': 'The code is letters and numbers only, e.g. YPZL3BVPQKS6.',
    'Invoice dengan kode itu nggak ada di akun kamu.': "There's no invoice with that code on your account.", 'Gagal ngecek invoice.': "Couldn't check the invoice.",
    'Bukti bayar (screenshot)': 'Proof of payment (screenshot)', 'Kirim bukti': 'Send proof', 'Lagi ngirim…': 'Sending…',
    'Buktinya gagal dikirim. Coba lagi.': "Couldn't send the proof. Try again.", 'Waktunya habis.': "Time's up.",
    // profil
    'Nama': 'Name', 'Nama yang tampil di web, 2–24 huruf.': 'The name shown on the site, 2–24 characters.', 'Nama baru': 'New name', 'Simpan nama': 'Save name',
    'Tulis sendiri (8–40 karakter: huruf, angka, - dan _) atau acak. Key lama langsung nggak berlaku.':
      'Type your own (8–40 characters: letters, numbers, - and _) or randomize. The old key stops working right away.',
    'API key custom': 'Custom API key', 'contoh: yannz-botku-2026': 'e.g. yannz-mybot-2026', 'Pakai key ini': 'Use this key',
    'Kode verifikasi dikirim ke email baru. Email baru aktif setelah kodenya dimasukin.': 'A verification code is sent to the new email. It becomes active once you enter the code.',
    'Email baru': 'New email', 'Sandi sekarang': 'Current password', 'Kirim kode': 'Send code', 'Kode dari email': 'Code from email', 'Ganti email': 'Change email',
    'Sandi': 'Password', 'Min. 8 karakter, ada huruf dan angka. Abis diganti, perangkat lain otomatis logout.': 'At least 8 characters with letters and numbers. Other devices are logged out after the change.',
    'Akun kamu belum punya sandi. Minta kode ke email dulu buat bikin sandi.': "Your account has no password yet. Request a code by email to create one.",
    'Sandi baru': 'New password', 'Simpan sandi': 'Save password', 'Profil gagal dimuat. Coba lagi ya.': "Couldn't load your profile. Please try again.",
    'Gagal. Coba lagi ya.': 'Failed. Please try again.', 'Email udah diganti': 'Email changed', 'Gagal kirim kode.': "Couldn't send the code.",
    'Email owner diatur dari env OWNER_EMAIL, nggak bisa diganti di sini.': "The owner email is set by the OWNER_EMAIL env and can't be changed here.",
    'Ganti email belum bisa, pengiriman email belum diatur.': "Changing email isn't available yet, email sending isn't set up.",
    // login
    'Masuk dulu buat lanjut': 'Log in to continue', 'Lupa sandi?': 'Forgot password?', 'Sandi (min. 8, ada huruf dan angka)': 'Password (min. 8, letters and numbers)',
    'Ketik 6 angka yang dikirim ke': 'Enter the 6 digits sent to', 'Kode verifikasi': 'Verification code', 'Kirim ulang kode': 'Resend code',
    'Kodenya kami kirim ke email kamu, buat bikin sandi baru.': "We'll email you a code to set a new password.", 'Balik ke halaman masuk': 'Back to log in',
    'Kodenya udah dikirim ke': 'The code was sent to', 'Masuk dengan Google': 'Continue with Google',
    'Buat akun': 'Create account', 'Buat akun baru': 'Create a new account', 'Verifikasi': 'Verify', 'Verifikasi email': 'Verify email',
    'Lupa sandi': 'Forgot password', 'Simpan sandi baru': 'Save new password', 'Buat sandi baru': 'Create a new password',
    'Login Google dibatalkan.': 'Google login was cancelled.', 'Sesi login Google kedaluwarsa. Coba lagi ya.': 'The Google login session expired. Please try again.',
    'Email akun Google kamu belum terverifikasi.': "Your Google account email isn't verified.", 'Login Google gagal. Coba lagi ya.': 'Google login failed. Please try again.',
    'Login Google belum diatur.': "Google login isn't set up yet.", 'Webnya lagi maintenance.': 'The site is under maintenance.',
    'Akun ini lagi diblokir.': 'This account is blocked.', 'Selesaikan verifikasi keamanan dulu.': 'Please complete the security check first.',
    // 404 & maintenance
    'Halamannya nggak ada': "This page doesn't exist", 'Link-nya salah atau udah dihapus.': 'The link is wrong or was removed.',
    'Lagi Maintenance, server badmood': 'Under maintenance, the server is in a bad mood',
    'Melakukan verifikasi keamanan': 'Performing security verification',
    'Situs web menggunakan layanan keamanan untuk melindungi dari bot jahat. Halaman ini ditampilkan selama kami memverifikasi bahwa Anda bukan bot.':
      'This website uses a security service to protect against malicious bots. This page is shown while we verify you are not a bot.',
    'Verifikasi keamanan lagi nggak bisa dimuat. Coba muat ulang halaman ya.': "The security check couldn't load. Please reload the page.",
    // pesan dari server
    'API key harus 8–40 karakter, cuma huruf, angka, - dan _.': 'The API key must be 8–40 characters: letters, numbers, - and _ only.',
    'API key itu udah pernah dipakai. Coba yang lain.': 'That API key was already used. Try another one.',
    'API key udah diganti. Key lama udah nggak berlaku.': 'API key changed. The old key no longer works.',
    'Ada masalah di server. Coba lagi bentar ya.': 'Something went wrong on the server. Please try again shortly.',
    'Ada masalah di server. Coba lagi sebentar ya.': 'Something went wrong on the server. Please try again shortly.',
    'Akun ini lagi nggak aktif. Hubungi developer kalau menurut kamu ini salah.': 'This account is inactive. Contact the developer if you think this is a mistake.',
    'Akun ini lagi nggak aktif.': 'This account is inactive.', 'Bukti bayarnya lagi dicek, tunggu hasilnya ya.': 'Your proof of payment is being checked, please wait.',
    'Cara bayar ini lagi nggak tersedia.': "This payment method isn't available right now.",
    'Daftar pakai email belum bisa. Pakai login Google aja ya.': "Email sign-up isn't available yet. Please use Google login.",
    'Data yang dikirim kegedean.': 'The data sent is too large.', 'Datanya nggak sesuai.': "The data isn't valid.",
    'Email atau sandi salah.': 'Wrong email or password.', 'Email gagal dikirim. Coba lagi bentar ya.': "Couldn't send the email. Please try again shortly.",
    'Email ini udah dipakai akun lain.': 'This email is used by another account.', 'Email ini udah terdaftar. Login aja, atau pakai Lupa sandi.': 'This email is already registered. Log in, or use Forgot password.',
    'Email udah diganti.': 'Email changed.', 'Endpoint ini belum siap. Coba lagi nanti ya.': "This endpoint isn't ready yet. Please try again later.",
    'Endpoint ini lagi nggak tersedia. Coba lagi nanti ya.': "This endpoint isn't available right now. Please try again later.",
    'Endpoint kelamaan jawab. Coba lagi nanti ya.': 'The endpoint took too long to respond. Please try again later.',
    'Endpoint-nya nggak ada.': "That endpoint doesn't exist.", 'Endpoint lagi error. Coba lagi nanti ya.': 'The endpoint is having errors. Please try again later.',
    'Format JSON-nya salah.': 'Invalid JSON format.', 'Format email-nya nggak valid.': 'Invalid email format.', 'Itu email kamu yang sekarang.': "That's already your current email.",
    'Kebanyakan bikin pesanan. Tunggu sejam lagi ya.': 'Too many orders. Please wait an hour.',
    'Kebanyakan percobaan gagal. Coba lagi 15 menit lagi, atau reset sandi kamu.': 'Too many failed attempts. Try again in 15 minutes, or reset your password.',
    'Kebanyakan percobaan login. Coba lagi nanti ya.': 'Too many login attempts. Please try again later.',
    'Kebanyakan request dari IP kamu. Coba lagi sebentar lagi ya.': 'Too many requests from your IP. Please try again shortly.',
    'Kebanyakan salah sandi. Coba lagi 15 menit lagi.': 'Too many wrong passwords. Try again in 15 minutes.',
    'Kodenya salah atau udah kedaluwarsa. Minta kode baru aja kalau perlu.': 'The code is wrong or expired. Request a new one if needed.',
    'Kodenya salah atau udah kedaluwarsa.': 'The code is wrong or expired.', 'Layanan akun lagi nggak tersedia. Coba lagi bentar ya.': 'Account service is unavailable. Please try again shortly.',
    'Layanannya lagi nggak bisa dipakai. Coba lagi bentar ya.': 'The service is unavailable right now. Please try again shortly.',
    'Login dulu ya.': 'Please log in first.', 'Logout belum tersimpan di server. Coba lagi ya.': "Logout wasn't saved on the server. Please try again.",
    'Nama harus 2–24 huruf.': 'Name must be 2–24 characters.', 'Nama harus 2–80 karakter.': 'Name must be 2–80 characters.', 'Nama udah diganti.': 'Name changed.',
    'Paketnya nggak ketemu.': 'Plan not found.', 'Pengiriman email belum diatur.': "Email sending isn't set up yet.",
    'Pesanan ini ternyata udah dibayar, jadi nggak dibatalin. Rank kamu udah aktif.': "This order was already paid, so it wasn't cancelled. Your rank is active.",
    'Pesanan ini udah nggak bisa dikirimi bukti.': "This order can't receive proof anymore.", 'Pesanan ini udah selesai, nggak bisa dibatalin.': "This order is finished and can't be cancelled.",
    'Pesanannya nggak ketemu.': 'Order not found.', 'Pesanannya udah kedaluwarsa. Bikin pesanan baru ya.': 'The order expired. Please make a new one.',
    'Pilih cara bayarnya dulu.': 'Please choose a payment method first.', 'Pilihan itu nggak tersedia.': "That option isn't available.",
    'QRIS otomatis lagi gangguan. Coba bentar lagi, atau pilih cara bayar lain.': 'Automatic QRIS is having problems. Try again shortly, or choose another method.',
    'QRIS otomatis nggak perlu bukti, statusnya dicek sendiri.': "Automatic QRIS doesn't need proof, its status is checked automatically.",
    'Request dari situs ini nggak diizinkan.': "Requests from this site aren't allowed.", 'Reset sandi lewat email belum diatur. Hubungi developer ya.': "Password reset by email isn't set up. Please contact the developer.",
    'Sandi sekarang salah.': 'Current password is wrong.', 'Sandi udah diganti, tapi akun ini lagi nggak aktif.': 'Password changed, but this account is inactive.',
    'Sandi udah diganti. Perangkat lain udah otomatis logout.': 'Password changed. Other devices were logged out.',
    'Sandi udah diganti. Semua perangkat lain udah otomatis logout.': 'Password changed. All other devices were logged out.',
    'Status pesanannya baru aja berubah. Refresh dulu ya.': 'The order status just changed. Please refresh.',
    'Tunggu sebentar sebelum minta kode lagi ya.': 'Please wait a moment before requesting another code.',
    'Waktunya habis. Minta kode baru ya.': "Time's up. Please request a new code."
  };
  // teks yang ada angka/nama di dalamnya. Urutan [pola, terjemahan].
  const ENGLISH_PATTERNS = [
    [/^(\d+) menit lalu$/, '$1 min ago'], [/^(\d+) jam lalu$/, '$1 h ago'], [/^(\d+) hari lalu$/, '$1 days ago'],
    [/^(\d+) hari$/, '$1 days'], [/^\/ (\d+) hari$/, '/ $1 days'], [/^\/ permanen$/, '/ permanent'],
    [/^Min (\d+), maks (\d+) hari\.$/, 'Min $1, max $2 days.'], [/^Halo, (.+)!$/, 'Hello, $1!'],
    [/^Upgrade ke (.+)$/, 'Upgrade to $1'], [/^Mengisi$/, 'Charging'], [/^(\d+)% · Mengisi$/, '$1% · Charging'], [/^Seluler · (.+)$/, 'Cellular · $1'],
    [/^Server lagi error \((\d+)\)\. Coba lagi ya\.$/, 'Server error ($1). Please try again.'],
    [/^Rank (.+) kamu aktif permanen\.$/, 'Your $1 rank is active permanently.'],
    [/^Rank (.+) kamu aktif sampai (.+), abis itu balik ke (.+) permanen\.$/, 'Your $1 rank is active until $2, then goes back to permanent $3.'],
    [/^Rank (.+) kamu aktif sampai (.+)\.$/, 'Your $1 rank is active until $2.'],
    [/^Rank (.+), aktif sampai (.+), (.+) request \/ hari\.$/, 'Rank $1, active until $2, $3 requests / day.'],
    [/^Rank (.+), aktif sampai (.+), request tanpa batas\.$/, 'Rank $1, active until $2, unlimited requests.'],
    [/^Rank (.+), aktif permanen, (.+) request \/ hari\.$/, 'Rank $1, active permanently, $2 requests / day.'],
    [/^Rank (.+), aktif permanen, request tanpa batas\.$/, 'Rank $1, active permanently, unlimited requests.'],
    [/^Khusus member Premium\. Masuk dulu ya\.$/, 'Premium members only. Please log in first.'],
    [/^Khusus member Premium\.$/, 'Premium members only.'], [/^Khusus rank (.+) ke atas\.( Masuk dulu ya\.)?$/, '$1 rank and above only.'],
    [/^Endpoint ini khusus (.+)\. Masuk dulu ya\.$/, 'This endpoint is for $1 only. Please log in first.'],
    [/^Endpoint ini khusus (.+)\. Ambil paketnya di \/price\.$/, 'This endpoint is for $1 only. Get a plan at /price.'],
    [/^Endpoint ini khusus (.+)\.$/, 'This endpoint is for $1 only.'],
    [/^Sisa waktu (.+)$/, 'Time left $1'], [/^Bayar lewat (.+)$/, 'Pay with $1'], [/^a\.n\. (.+)$/, 'name: $1'],
    [/^Buktinya ditolak: (.+)\. Kirim ulang yang benar ya\.$/, 'The proof was rejected: $1. Please send a correct one.'],
    [/^(.+) udah aktif\. Makasih ya\.$/, '$1 is active now. Thank you!'],
    [/^Harga (.+) \+ biaya (.+)$/, 'Price $1 + fee $2'],
    [/^Pesanan (\S+) bakal dibatalin\. Kalau udah telanjur bayar, jangan dibatalin ya, tekan Cek status aja\.$/,
      "Order $1 will be cancelled. If you've already paid, don't cancel it, just press Check status."],
    [/^Kamu udah punya (.+) permanen, pilih plan yang lebih tinggi ya\.$/, 'You already have permanent $1, please choose a higher plan.'],
    [/^Durasi (.+) (\d+)–(\d+) hari\.$/, '$1 duration is $2–$3 days.'],
    [/^Kamu masih punya pesanan(.*) yang belum beres\. Bayar atau batalin dulu ya\.$/, 'You still have an unfinished order$1. Please pay or cancel it first.'],
    [/^Jatah (.+) request hari ini udah habis\. Reset jam 00\.00 WIB, atau naik rank di \/price\.$/, "Today's quota of $1 requests is used up. It resets at 00:00 WIB, or upgrade at /price."],
    [/^Kode udah dikirim ke (.+)\. Masukin di bawah ya\.$/, 'The code was sent to $1. Enter it below.'],
    [/^Kode (verifikasi )?udah dikirim ke (.+)\.$/, 'The code was sent to $2.'],
    [/^Parameter wajib belum diisi: (.+)$/, 'Required parameters missing: $1'],
    [/^Dibuat (.+) · dipakai (.+)$/, 'Created $1 · used $2']
  ];
  const TRANSLATED_ATTRIBUTES = ['placeholder', 'aria-label', 'title'];
  // bagian yang isinya data (kode, hasil request, API key) nggak diterjemahin
  const SKIP_SELECTOR = 'script, style, textarea, pre, code, .code, .key-text, [data-no-translate]';
  let currentLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY) === 'en' ? 'en' : 'id';
  // node teks yang udah diganti: { original: teks Indonesia, shown: teks Inggris }
  const translatedTexts = new WeakMap();
  const translatedAttributes = new WeakMap();
  let originalTitle = document.title;

  function toEnglish(originalText) {
    const trimmedText = originalText.trim();
    if (!trimmedText) return null;
    // teks dari HTML bisa ada enter/spasi dobel di tengah, disamain dulu sebelum dicari di kamus
    const searchText = trimmedText.replace(/\s+/g, ' ');
    let englishText = ENGLISH_TEXTS[searchText];
    if (englishText === undefined) {
      const matchedPattern = ENGLISH_PATTERNS.find(([pattern]) => pattern.test(searchText));
      if (!matchedPattern) return null;
      englishText = searchText.replace(matchedPattern[0], matchedPattern[1]);
    }
    return originalText.replace(trimmedText, () => englishText);
  }

  function isSkipped(element) {
    return Boolean(element && element.closest(SKIP_SELECTOR));
  }

  function translateTextNode(textNode) {
    const savedText = translatedTexts.get(textNode);
    if (savedText && textNode.nodeValue === savedText.shown) return;
    if (isSkipped(textNode.parentElement)) return;
    const englishText = toEnglish(textNode.nodeValue);
    if (englishText === null) return translatedTexts.delete(textNode);
    translatedTexts.set(textNode, { original: textNode.nodeValue, shown: englishText });
    textNode.nodeValue = englishText;
  }

  function translateAttributes(element) {
    if (isSkipped(element)) return;
    const savedAttributes = translatedAttributes.get(element) || {};
    for (const attributeName of TRANSLATED_ATTRIBUTES) {
      const attributeValue = element.getAttribute(attributeName);
      if (!attributeValue || (savedAttributes[attributeName] && savedAttributes[attributeName].shown === attributeValue)) continue;
      const englishText = toEnglish(attributeValue);
      if (englishText === null) continue;
      savedAttributes[attributeName] = { original: attributeValue, shown: englishText };
      element.setAttribute(attributeName, englishText);
    }
    translatedAttributes.set(element, savedAttributes);
  }

  function translateTree(rootNode) {
    if (rootNode.nodeType === Node.TEXT_NODE) return translateTextNode(rootNode);
    if (rootNode.nodeType !== Node.ELEMENT_NODE) return;
    const treeWalker = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT);
    while (treeWalker.nextNode()) translateTextNode(treeWalker.currentNode);
    translateAttributes(rootNode);
    for (const element of rootNode.querySelectorAll('[placeholder], [aria-label], [title]')) translateAttributes(element);
  }

  // balik ke teks Indonesia asli, cuma yang belum diubah sama halaman
  function restoreTree() {
    const treeWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (treeWalker.nextNode()) {
      const savedText = translatedTexts.get(treeWalker.currentNode);
      if (savedText && treeWalker.currentNode.nodeValue === savedText.shown) treeWalker.currentNode.nodeValue = savedText.original;
      translatedTexts.delete(treeWalker.currentNode);
    }
    for (const element of document.body.querySelectorAll('[placeholder], [aria-label], [title]')) {
      const savedAttributes = translatedAttributes.get(element) || {};
      for (const [attributeName, savedAttribute] of Object.entries(savedAttributes)) {
        if (element.getAttribute(attributeName) === savedAttribute.shown) element.setAttribute(attributeName, savedAttribute.original);
      }
      translatedAttributes.delete(element);
    }
  }

  const languageObserver = new MutationObserver((mutationList) => {
    if (currentLanguage !== 'en') return;
    for (const mutation of mutationList) {
      if (mutation.type === 'childList') mutation.addedNodes.forEach(translateTree);
      else if (mutation.type === 'characterData') translateTextNode(mutation.target);
      else translateAttributes(mutation.target);
    }
  });

  function applyLanguage() {
    document.documentElement.lang = currentLanguage;
    if (currentLanguage === 'en') {
      translateTree(document.body);
      document.title = toEnglish(originalTitle) || originalTitle;
    } else {
      restoreTree();
      document.title = originalTitle;
    }
    for (const languageButton of document.querySelectorAll('[data-language]')) {
      languageButton.classList.toggle('active', languageButton.dataset.language === currentLanguage);
      languageButton.setAttribute('aria-pressed', String(languageButton.dataset.language === currentLanguage));
    }
  }

  function setLanguage(languageCode) {
    currentLanguage = languageCode === 'en' ? 'en' : 'id';
    try { localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLanguage); } catch { /* mode private, cukup buat halaman ini */ }
    applyLanguage();
  }

  // tombol EN / Indo: di topbar kalau ada, kalau nggak (login, 404) nempel di pojok kanan atas
  function addLanguageSwitch() {
    // halaman verifikasi keamanan dibiarin polos, tanpa tombol bahasa
    if (document.documentElement.dataset.verify) return;
    const languageSwitch = document.createElement('div');
    languageSwitch.className = 'language-switch';
    languageSwitch.setAttribute('role', 'group');
    languageSwitch.setAttribute('data-no-translate', '');
    languageSwitch.innerHTML = '<button type="button" data-language="en">EN</button><button type="button" data-language="id">Indo</button>';
    languageSwitch.addEventListener('click', (clickEvent) => {
      const languageButton = clickEvent.target.closest('[data-language]');
      if (languageButton) setLanguage(languageButton.dataset.language);
    });
    const navElement = document.querySelector('.topbar .nav');
    if (navElement) navElement.appendChild(languageSwitch);
    else {
      languageSwitch.classList.add('floating');
      document.body.appendChild(languageSwitch);
    }
  }

  addLanguageSwitch();
  applyLanguage();
  languageObserver.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: TRANSLATED_ATTRIBUTES });


  async function request(url, options) {
    const requestOptions = Object.assign({ credentials: 'same-origin', headers: {} }, options || {});
    if (requestOptions.body && typeof requestOptions.body !== 'string') {
      requestOptions.headers['Content-Type'] = 'application/json';
      requestOptions.body = JSON.stringify(requestOptions.body);
    }
    let serverResponse;
    try {
      serverResponse = await fetch(url, requestOptions);
    } catch {
      return { ok: false, status: 0, data: { message: 'Nggak bisa nyambung ke server. Cek internet kamu ya.' } };
    }
    const responseData = await serverResponse.json().catch(() => ({ message: `Server lagi error (${serverResponse.status}). Coba lagi ya.` }));
    return { ok: serverResponse.ok, status: serverResponse.status, data: responseData };
  }

  function escapeText(value) {
    return String(value === null || value === undefined ? '' : value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  }

  function countryName(countryCode) {
    if (!countryCode) return '';
    try {
      return new Intl.DisplayNames(['id'], { type: 'region' }).of(countryCode) || countryCode;
    } catch {
      return countryCode;
    }
  }

  function locationText(visitor) {
    if (!visitor || !visitor.country) return 'Nggak ketahuan';
    return [visitor.city, visitor.region, countryName(visitor.country)].filter(Boolean).join(', ');
  }

  function formatTime(timeValue) {
    if (!timeValue) return '-';
    const date = new Date(timeValue);
    if (Number.isNaN(date.getTime())) return '-';
    return date.toLocaleString(currentLanguage === 'en' ? 'en-GB' : 'id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  function timeAgo(timeValue) {
    if (!timeValue) return '-';
    const secondsAgo = Math.max(0, Math.round((Date.now() - new Date(timeValue).getTime()) / 1000));
    if (secondsAgo < 60) return 'baru saja';
    if (secondsAgo < 3600) return `${Math.floor(secondsAgo / 60)} menit lalu`;
    if (secondsAgo < 86400) return `${Math.floor(secondsAgo / 3600)} jam lalu`;
    return `${Math.floor(secondsAgo / 86400)} hari lalu`;
  }

  // baterai cuma ada di Chrome/Edge/Android -> { level 0-100, charging } atau null
  let batteryManager = null;
  async function readBattery() {
    try {
      if (!batteryManager && navigator.getBattery) batteryManager = await navigator.getBattery();
      if (!batteryManager) return null;
      return { level: Math.round(batteryManager.level * 100), charging: batteryManager.charging };
    } catch {
      return null;
    }
  }

  function batteryText(battery) {
    if (!battery) return 'Nggak didukung';
    return `${battery.level}%${battery.charging ? ' · Mengisi' : ''}`;
  }

  function connectionText() {
    const connection = navigator.connection;
    if (!navigator.onLine) return 'Offline';
    if (!connection) return 'Online';
    if (connection.type === 'wifi') return 'Wi-Fi';
    if (connection.type === 'cellular') return `Seluler${connection.effectiveType ? ' · ' + connection.effectiveType.toUpperCase() : ''}`;
    return connection.effectiveType ? connection.effectiveType.toUpperCase() : 'Online';
  }

  // kartu IP / lokasi / baterai / koneksi, baterai & koneksi update sendiri
  async function renderInfoCards(containerElement) {
    if (!containerElement) return;
    containerElement.className = 'info-cards';
    containerElement.innerHTML = `
      <div class="card info-card"><div class="info-label">IP</div><div class="info-value" data-info="ip">…</div></div>
      <div class="card info-card"><div class="info-label">Lokasi</div><div class="info-value" data-info="location">…</div></div>
      <div class="card info-card"><div class="info-label">Baterai</div><div class="info-value" data-info="battery">…</div><div class="battery-bar"><div class="battery-fill" data-info="battery-fill"></div></div></div>
      <div class="card info-card"><div class="info-label">Koneksi</div><div class="info-value" data-info="connection">…</div></div>`;
    const findPart = (partName) => containerElement.querySelector(`[data-info="${partName}"]`);

    const visitorResult = await request('/account/visitor');
    const visitor = visitorResult.ok ? visitorResult.data.visitor : null;
    findPart('ip').textContent = visitor && visitor.ip ? visitor.ip : 'Nggak ketahuan';
    findPart('location').textContent = locationText(visitor);

    async function refreshBattery() {
      const battery = await readBattery();
      findPart('battery').textContent = batteryText(battery);
      const batteryFill = findPart('battery-fill');
      batteryFill.style.width = battery ? `${battery.level}%` : '0';
      batteryFill.className = 'battery-fill' + (battery && battery.level <= 20 ? ' low' : battery && battery.level <= 50 ? ' medium' : '') + (battery && battery.charging ? ' charging' : '');
    }
    function refreshConnection() {
      findPart('connection').textContent = connectionText();
    }
    await refreshBattery();
    refreshConnection();
    setInterval(refreshBattery, 30000);
    window.addEventListener('online', refreshConnection);
    window.addEventListener('offline', refreshConnection);
    if (navigator.connection) navigator.connection.addEventListener('change', refreshConnection);
  }

  // kirim IP/lokasi/baterai ke server buat Dev Panel, sekarang lalu tiap 2 menit
  function startPresence() {
    async function sendPresence() {
      if (document.visibilityState === 'hidden') return;
      await request('/account/presence', { method: 'POST', body: { battery: await readBattery() } });
    }
    sendPresence();
    setInterval(sendPresence, 120000);
  }

  let toastTimer = null;
  function showToast(messageText) {
    let toastElement = document.querySelector('.toast');
    if (!toastElement) {
      toastElement = document.createElement('div');
      toastElement.className = 'toast card';
      toastElement.setAttribute('role', 'status');
      document.body.appendChild(toastElement);
    }
    toastElement.textContent = messageText;
    toastElement.hidden = false;
    // Ulang animasi masuk tiap ada toast baru.
    toastElement.classList.remove('show');
    void toastElement.offsetWidth;
    toastElement.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastElement.hidden = true; }, 2600);
  }

  async function logout() {
    const logoutResult = await request('/auth/logout', { method: 'POST' });
    if (!logoutResult.ok) return showToast(logoutResult.data.message || 'Gagal keluar. Coba lagi ya.');
    location.href = '/';
  }

  // Halaman verifikasi keamanan (tiap 30 menit): Cloudflare Turnstile dicek server,
  // lolos -> server ngasih tiket -> halaman aslinya dimuat ulang.
  const verifySiteKey = document.documentElement.dataset.verify;
  if (verifySiteKey) {
    const verifyBox = document.querySelector('[data-part="verify-box"]');
    const verifyMessage = document.querySelector('[data-part="verify-message"]');
    const showVerifyMessage = (messageText) => {
      verifyMessage.textContent = messageText;
      verifyMessage.hidden = !messageText;
    };
    window.onVerifyReady = function () {
      window.turnstile.render(verifyBox, {
        sitekey: verifySiteKey,
        theme: 'dark',
        language: 'id',
        callback: async (turnstileToken) => {
          showVerifyMessage('');
          const verifyResult = await request('/auth/verify', { method: 'POST', body: { turnstileToken } });
          if (verifyResult.ok) return location.reload();
          showVerifyMessage(verifyResult.data.message || 'Verifikasi keamanan gagal atau udah kedaluwarsa. Coba lagi ya.');
          window.turnstile.reset(verifyBox);
        },
        'error-callback': () => showVerifyMessage('Verifikasi keamanan lagi nggak bisa dimuat. Coba muat ulang halaman ya.')
      });
    };
    const turnstileScript = document.createElement('script');
    turnstileScript.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onVerifyReady';
    turnstileScript.async = true;
    document.head.appendChild(turnstileScript);
  }

  // Animasi masuk 5 detik: alamat API diketik, respon JSON muncul baris per baris, lalu logo + judul.
  // Dipakai buat pembuka web (lagi tiap lewat 10 detik) dan abis login. Nggak bisa dilewati.
  const ENTRANCE_MILLISECONDS = 5000;
  let entranceScreen = null;

  function closeEntrance() {
    if (!entranceScreen) return;
    const closingScreen = entranceScreen;
    entranceScreen = null;
    closingScreen.classList.add('closing');
    document.documentElement.classList.remove('intro', 'entrance-playing');
    setTimeout(() => closingScreen.remove(), 320);
  }

  function playEntrance(titleText, taglineText) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.remove('intro');
      return;
    }
    if (entranceScreen) entranceScreen.remove();
    document.documentElement.classList.add('entrance-playing');
    entranceScreen = document.createElement('div');
    entranceScreen.className = 'entrance-screen';
    entranceScreen.setAttribute('role', 'status');
    entranceScreen.innerHTML = `
      <div class="entrance-window" aria-hidden="true">
        <div class="entrance-address-row">
          <span class="entrance-method">GET</span>
          <div class="entrance-address"><span class="entrance-url">apiz2z.web.id/api/information/gempa</span><span class="entrance-caret"></span></div>
          <span class="entrance-status">200 OK</span>
        </div>
        <div class="entrance-body"><div class="entrance-wait">menunggu respon…</div><div class="entrance-line">{</div><div class="entrance-line">  <span class="entrance-key">"status"</span>: <span class="entrance-bool">true</span>,</div><div class="entrance-line">  <span class="entrance-key">"creator"</span>: <span class="entrance-string">"Yannz2z"</span>,</div><div class="entrance-line">  <span class="entrance-key">"result"</span>: {</div><div class="entrance-line">    <span class="entrance-key">"Tanggal"</span>: <span class="entrance-string">"07 Des 2026"</span>,</div><div class="entrance-line">    <span class="entrance-key">"Jam"</span>: <span class="entrance-string">"14:10:25 WIB"</span>,</div><div class="entrance-line">    <span class="entrance-key">"Magnitude"</span>: <span class="entrance-string">"4.7"</span>,</div><div class="entrance-line">    <span class="entrance-key">"Kedalaman"</span>: <span class="entrance-string">"95 km"</span>,</div><div class="entrance-line">    <span class="entrance-key">"Wilayah"</span>: <span class="entrance-string">"77 km Selatan Bone Bolango"</span></div><div class="entrance-line">  }</div><div class="entrance-line">}</div></div>
      </div>
      <div class="entrance-end">
        <img src="/assets/favicon.png" alt="" width="112" height="112">
        <div>
          <div class="entrance-title">${escapeText(titleText)}</div>
          <div class="entrance-tagline">${escapeText(taglineText)}</div>
        </div>
      </div>`;
    document.body.appendChild(entranceScreen);
    document.documentElement.classList.remove('intro');
    const playingScreen = entranceScreen;
    setTimeout(() => { if (entranceScreen === playingScreen) closeEntrance(); }, ENTRANCE_MILLISECONDS);
  }

  // Pembuka web: server ngasih class "intro" di <html> kalau udah lewat 10 detik dari animasi terakhir.
  // Kalau barusan login, yang diputar animasi "Halo, nama!" aja (di setupTopbar).
  if (document.documentElement.classList.contains('intro') && !/(?:^|;\s*)yannz_welcome=1/.test(document.cookie)) {
    playEntrance('Yannz API', 'API simpel buat bot dan project kamu');
  }
  // Jaga-jaga: kalau animasi "Halo" nggak jadi diputar, halaman jangan ketahan.
  setTimeout(() => { if (!entranceScreen) document.documentElement.classList.remove('intro'); }, 2500);

  // topbar: link Panel cuma buat owner, pasang tombol logout, cek animasi "Halo"
  async function setupTopbar() {
    const logoutButton = document.querySelector('[data-action="logout"]');
    if (logoutButton) logoutButton.addEventListener('click', logout);
    const meResult = await request('/account/me');
    const account = meResult.ok ? meResult.data.user : null;
    const panelLink = document.querySelector('[data-link="panel"]');
    if (panelLink) panelLink.hidden = !(account && account.isOwner);
    const homeLink = document.querySelector('[data-link="home"]');
    const loginLink = document.querySelector('[data-link="login"]');
    if (homeLink) homeLink.hidden = !account;
    if (logoutButton) logoutButton.hidden = !account;
    if (loginLink) loginLink.hidden = Boolean(account);
    if (account && /(?:^|;\s*)yannz_welcome=1/.test(document.cookie)) {
      document.cookie = 'yannz_welcome=; Max-Age=0; Path=/; Secure; SameSite=Lax';
      const firstName = String(account.accountName || account.name || '').split(' ')[0] || 'kamu';
      playEntrance(`Halo, ${firstName}!`, 'Bentar ya, lagi nyiapin dashboard kamu');
    } else if (!entranceScreen) {
      document.documentElement.classList.remove('intro');
    }
    return account;
  }

  async function showAnnouncement(containerElement) {
    if (!containerElement) return;
    const announcementResult = await request('/account/announcement');
    const announcement = announcementResult.ok ? announcementResult.data.announcement : null;
    if (!announcement || !announcement.message) return;
    containerElement.innerHTML = `<div class="info-label">Pengumuman</div><div>${escapeText(announcement.message)}</div>`;
    containerElement.hidden = false;
  }

  // gambar buat upload (bukti bayar, QRIS manual). Kecil dikirim apa adanya,
  // gede dikecilin ke JPEG max 1280px biar di bawah 1 MB.
  const UPLOAD_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      fileReader.onload = () => resolve(fileReader.result);
      fileReader.onerror = () => reject(new Error('Gambarnya nggak kebaca.'));
      fileReader.readAsDataURL(file);
    });
  }
  async function readImageForUpload(file) {
    if (!file || !file.type.startsWith('image/')) throw new Error('Pilih file gambar ya (JPG, PNG, atau WEBP).');
    if (UPLOAD_IMAGE_TYPES.includes(file.type) && file.size <= 900 * 1024) return readFileAsDataUrl(file);
    const imageBitmap = await createImageBitmap(file).catch(() => null);
    if (!imageBitmap) throw new Error('Gambarnya nggak bisa dibuka. Coba foto lain.');
    const scale = Math.min(1, 1280 / Math.max(imageBitmap.width, imageBitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(imageBitmap.width * scale);
    canvas.height = Math.round(imageBitmap.height * scale);
    const canvasContext = canvas.getContext('2d');
    canvasContext.fillStyle = '#fff';
    canvasContext.fillRect(0, 0, canvas.width, canvas.height);
    canvasContext.drawImage(imageBitmap, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.85);
  }

  // Angka di .stat-number (dan elemen lain yang dikasih) naik dari 0 ke nilainya.
  // Teks kayak "Rp10.000" atau "12" dibaca: awalan, angka (titik ribuan), akhiran.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function countUp(containerElement) {
    if (!containerElement || reduceMotion) return;
    const numberElements = containerElement.matches('.stat-number, [data-count-up]')
      ? [containerElement]
      : containerElement.querySelectorAll('.stat-number, [data-count-up]');
    for (const numberElement of numberElements) {
      const numberParts = numberElement.textContent.trim().match(/^(\D*)([\d.]+)(\D*)$/);
      if (!numberParts) continue;
      const [, prefixText, digitText, suffixText] = numberParts;
      const targetNumber = Number(digitText.replace(/\./g, ''));
      if (!targetNumber) continue;
      const startTime = performance.now();
      const durationMilliseconds = 700;
      function drawFrame(now) {
        const progress = Math.min(1, (now - startTime) / durationMilliseconds);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        numberElement.textContent = prefixText + Math.round(targetNumber * easedProgress).toLocaleString('id-ID') + suffixText;
        if (progress < 1) requestAnimationFrame(drawFrame);
      }
      requestAnimationFrame(drawFrame);
    }
  }

  // Dialog konfirmasi bergaya web (pengganti confirm() bawaan browser yang polos).
  // Hasil: Promise<boolean>. Esc / klik di luar = batal.
  function askConfirm(questionText, options) {
    const dialogOptions = Object.assign({ confirmText: 'Oke', cancelText: 'Batal', danger: false, title: 'Yakin?' }, options || {});
    return new Promise((resolve) => {
      const previousFocus = document.activeElement;
      const dialogBackdrop = document.createElement('div');
      dialogBackdrop.className = 'dialog-backdrop';
      dialogBackdrop.innerHTML = `
        <div class="dialog card" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
          <div class="dialog-title" id="dialog-title">${escapeText(dialogOptions.title)}</div>
          <p class="dialog-text">${escapeText(questionText)}</p>
          <div class="dialog-actions">
            <button type="button" class="button small secondary" data-dialog="cancel">${escapeText(dialogOptions.cancelText)}</button>
            <button type="button" class="button small${dialogOptions.danger ? ' danger' : ''}" data-dialog="confirm">${escapeText(dialogOptions.confirmText)}</button>
          </div>
        </div>`;
      function closeDialog(answer) {
        document.removeEventListener('keydown', handleKey);
        dialogBackdrop.classList.add('closing');
        setTimeout(() => dialogBackdrop.remove(), 180);
        if (previousFocus && previousFocus.focus) previousFocus.focus();
        resolve(answer);
      }
      function handleKey(keyEvent) {
        if (keyEvent.key === 'Escape') closeDialog(false);
      }
      dialogBackdrop.addEventListener('click', (clickEvent) => {
        const dialogButton = clickEvent.target.closest('[data-dialog]');
        if (dialogButton) return closeDialog(dialogButton.dataset.dialog === 'confirm');
        if (clickEvent.target === dialogBackdrop) closeDialog(false);
      });
      document.addEventListener('keydown', handleKey);
      document.body.appendChild(dialogBackdrop);
      dialogBackdrop.querySelector('[data-dialog="confirm"]').focus();
    });
  }

  return {
    askConfirm,
    readImageForUpload, countUp,
    request, escapeText, countryName, locationText, formatTime, timeAgo, readBattery, batteryText,
    renderInfoCards, startPresence, showToast, logout, setupTopbar, showAnnouncement
  };
})();
