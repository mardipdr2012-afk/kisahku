/* beranda.js — halaman depan KisahKu untuk pengunjung yang belum masuk. Dimuat index.html setelah isi-panggung.js; panggung.js menyusul dari sini.
 * Teks benda, warna, dan nomor WhatsApp ada di isi-panggung.js. */
(function () {
  'use strict';
  var V = document.getElementById('view-beranda'), K = window.PANGGUNG, ver = '?v=2.4.0'; if (!V || !K) return;
  var panah = function (d, arah, nama) { return '<button type="button" class="pg-btn pg-ikon" data-putar="' + arah + '" aria-label="' + nama + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg></button>'; };
  var nomor = String(K.wa || '').replace(/\D/g, ''), pesan = nomor ? '<a class="br-wa" target="_blank" rel="noopener" href="https://wa.me/' + nomor + '?text=' + encodeURIComponent(K.waPesan || '') + '">Pesan lewat WhatsApp</a>' : '<span class="br-kosong">[ISI: nomor WhatsApp di js/isi-panggung.js]</span>';
  V.innerHTML = '<header class="br-kepala" data-pg-kepala><span class="br-merek">KisahKu</span><a class="br-masuk" data-pg-tetap href="?masuk">Masuk</a></header><main>' +
    '<section class="panggung" id="panggung" data-fase="0" data-mesin="js/panggung3d.js' + ver + '" data-gambar="img/3d/" aria-label="Fitur KisahKu"><div class="pg-layar">' +
    '<div class="pg-latar" aria-hidden="true"><div class="pg-sapuan"></div></div><div class="pg-nama" aria-hidden="true"></div><img class="pg-foto" alt="" width="1400" height="640"><canvas></canvas>' +
    '<div class="pg-atas" data-f="0"><div><h1>Undangan pernikahan digital, lengkap sampai buku tamu</h1></div><p class="pg-teks">Kirim undangan lewat WhatsApp, terima jawaban kehadiran, lalu sambut tamu dengan tiket QR. Semuanya dari satu aplikasi.</p></div>' +
    '<div class="pg-bawah" data-f="0"><div class="pg-harga" hidden aria-live="polite"></div><div class="pg-putar">' + panah('m15 18-6-6 6-6', -1, 'Sebelumnya') + '<div class="pg-pilihan" role="tablist" aria-label="Fitur di panggung"></div>' + panah('m9 18 6-6-6-6', 1, 'Berikutnya') + '</div>' +
    '<div class="pg-aksi"><a class="pg-btn pg-utama" href="#pesan">Pesan Undangan</a><button type="button" class="pg-btn" data-buka>Lihat Isinya</button></div></div>' +
    '<div class="pg-cerita" id="panggung-isi" data-f="1"><p class="pg-kalimat"></p><p class="pg-catatan">Ilustrasi. Nama dan nomor hanya contoh.</p></div><img class="pg-foto-isi" alt="" width="1500" height="950" loading="lazy"><svg class="pg-garis" aria-hidden="true"></svg><ul class="pg-label"></ul><div class="pg-panel" data-f="2"></div></div></section>' +
    '<section class="br-pesan" id="pesan"><div><h2>Pesan undangan Anda</h2><p>Ceritakan tanggal acara dan perkiraan jumlah tamu. Kami siapkan akun untuk mengisi undangannya.</p>' + pesan + '</div>' +
    '<ol class="br-langkah"><li>Hubungi kami dan dapatkan akun pengantin.</li><li>Isi nama, jadwal, lokasi, foto, dan daftar tamu.</li><li>Kirim link pribadi ke setiap tamu lewat WhatsApp.</li></ol></section></main>' +
    '<footer class="br-kaki">KisahKu, undangan digital pernikahan</footer>';
  V.hidden = false;
  /* panggung.js mengukur layar, jadi baru dimuat setelah gaya halaman siap; layar pembuka hilang bersamaan */
  var sisa = 2, siap = function () { if (--sisa) return; var s = document.getElementById('splash'); if (s) s.remove(); var j = document.createElement('script'); j.src = 'js/panggung.js' + ver; document.body.appendChild(j); };
  ['panggung', 'beranda'].forEach(function (n) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'css/' + n + '.css' + ver; l.onload = l.onerror = siap; document.head.appendChild(l); });
})();
