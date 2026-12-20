# KisahKu v2: Panduan Instalasi (Frontend GitHub Pages + Backend Google Apps Script)

Undangan digital pernikahan dengan **frontend statis** (HTML/CSS/JS di GitHub Pages) dan **backend REST API** di Google Apps Script. Data tetap di Google Sheets + Google Drive milik akun Anda.

Versi 2.2.0 · 10 sheet (sama dengan v1, data lama tetap bisa dipakai) · tanpa iframe, tanpa `google.script.run`

---

## 0. Peta berkas yang Anda terima

| Yang Anda terima | Dipakai untuk |
|---|---|
| `Kode.gs` | Backend. Ditempel ke Apps Script (bagian A) |
| `appsscript.json` | Pengaturan proyek Apps Script (bagian A) |
| `kisahku-frontend.zip` | Frontend. **Akar ZIP = akar repository GitHub** (bagian B) |
| `PANDUAN-INSTALASI.md` | Dokumen ini (salinannya juga ada di dalam ZIP) |
| `contoh-impor-tamu.csv` | Contoh berkas impor daftar tamu |
| `sumber-pengembangan/` | Opsional: modul, skrip build, server uji (tidak perlu diunggah) |

Isi `kisahku-frontend.zip` setelah diekstrak:

```
kisahku-frontend/        ← folder INI yang nanti di-git init
├── index.html
├── favicon.svg
├── .nojekyll
├── README.md
├── PANDUAN-INSTALASI.md
├── css/style.css
└── js/
    ├── config.js        ← satu-satunya berkas yang Anda edit (alamat server)
    └── app.js
```

Tidak ada berkas `.gs` di dalam ZIP, dan memang tidak boleh ada.

---

## A. Backend (Google Apps Script), ±10 menit

1. Masuk ke akun Google yang akan menjadi pemilik aplikasi (spreadsheet, folder Drive, dan email notifikasi memakai akun ini).
2. Buka **https://script.google.com** → **Proyek baru**. Ganti judul menjadi `KisahKu Backend`.
3. Klik ⚙ **Setelan proyek** → centang **Tampilkan file manifes "appsscript.json" di editor**. Kembali ke **Editor**.
4. Buka `appsscript.json`, hapus isinya, tempel isi berkas `appsscript.json` dari paket ini, simpan.
5. Klik tombol ⋮ di samping `Code.gs` → **Ganti nama** → `Kode`. Hapus isinya, tempel seluruh isi `Kode.gs`, simpan (Ctrl+S).
6. Pilih fungsi **`setup`** di bilah atas → **▶ Jalankan** → **Tinjau izin** → pilih akun → **Lanjutan → Buka KisahKu Backend (tidak aman) → Izinkan**. Peringatan itu wajar untuk skrip buatan sendiri.
7. Buka **Log eksekusi** dan **catat** (sandi hanya tampil sekali):
   - `🔑 Admin → username: admin | sandi: Adm-xxxxxx`
   - tautan Spreadsheet `KisahKu_Database` dan folder Drive `UNDANGAN_DATA`
8. **Deploy → Deployment baru** → ikon roda → **Aplikasi web**:
   - Jalankan sebagai: **Saya**
   - Yang memiliki akses: **Siapa saja** (wajib; keamanan dijaga token sesi dan pemeriksaan peran di server)
   - **Deploy** → salin **URL aplikasi web** (berakhiran `/exec`).
9. **Tes**: tempel URL itu di tab baru. Harus tampil tulisan yang diawali `{"ok":true`. Bila diminta login Google atau muncul halaman error, akses belum "Siapa saja".

`setup` aman dijalankan ulang (tidak menggandakan data). Rahasia (kunci tanda tangan sesi, ID spreadsheet, ID folder) dibangkitkan otomatis dan disimpan di **Script Properties**, tidak pernah di kode, Sheets, atau frontend.

### Memperbarui backend tanpa mengubah URL
Setelah mengganti isi `Kode.gs`: **Deploy → Kelola deployment → ✏ → Versi: Versi baru → Deploy**. Jangan pilih "Deployment baru" karena itu menghasilkan URL baru.

### Memperbarui dari v2.1.x ke v2.2.0 (pilihan zona waktu WIB / WITA / WIT)
1. **Backend**: ganti isi `Kode.gs` dengan yang baru, lalu jalankan fungsi `setup` **sekali lagi** (menambah kolom `zona_waktu` pada sheet Acara; data tidak berubah). Terakhir **Deploy → Kelola deployment → ✏ → Versi baru → Deploy**.
2. **Frontend**: timpa `index.html`, `css/style.css`, dan `js/app.js` (**jangan** `js/config.js`), lalu `git add .` → `git commit -m "v2.2.0"` → `git push`.
3. **Pilih zona**: menu **Data Acara → Zona waktu acara**, pilih WIB, WITA, atau WIT, lalu **Simpan**. Acara lama otomatis WIB sampai Anda mengubahnya. Zona ini dipakai untuk jam di undangan, hitung mundur, tombol Simpan ke kalender, pesan WhatsApp, dan tiket.

### Memperbarui dari v2.0.0 ke v2.1.0 (10 tema animasi, musik, gulir otomatis)
1. **Backend**: ganti isi `Kode.gs` dengan yang baru (hapus semua isi lama, tempel yang baru, simpan). Lalu jalankan fungsi `setup` **sekali lagi** (aman, data tidak berubah). Ini menambah kolom `efek` pada sheet Tema dan 6 tema baru (total 10). Terakhir **Deploy → Kelola deployment → ✏ → Versi baru → Deploy**.
2. **Frontend**: salin tiga berkas baru ke folder repo Anda: `index.html`, `css/style.css`, dan `js/app.js` (timpa yang lama). **Jangan menimpa `js/config.js`**, karena berisi URL `/exec` Anda. Lalu `git add .` → `git commit -m "v2.1.0"` → `git push`. Tekan **Ctrl+Shift+R** di browser.
3. **Musik**: unggah ulang tidak diperlukan. Musik lama (tautan Drive) otomatis dimuat lewat API. Di menu **Data Acara** ada tombol **Uji putar**. Saran: MP3 ≤ 3 MB agar cepat terbuka di HP tamu (maks 8 MB).
4. **Tema & animasi**: menu **Data Acara → Tema** (klien) atau **Tema Undangan** (admin). Tiap tema punya efek sendiri (daun, hati, bintang, debu emas, kupu-kupu, bokeh, kunang-kunang, sakura, gelembung, konfeti); admin bisa mengganti efek tiap tema.
5. **Gulir otomatis**: setelah tamu menekan **Buka Undangan**, halaman bergulir pelan ke bawah. Sentuh layar atau gulir sendiri untuk berhenti. Pengguna yang mengaktifkan "kurangi gerakan" di perangkatnya tidak melihat animasi maupun gulir otomatis.

### Fungsi tambahan dari editor
| Fungsi | Kegunaan |
|---|---|
| `nonaktifkanDemo` | **Jalankan setelah selesai mencoba.** Menonaktifkan akun contoh (`rinadimas`, `petugas1`) dan menutup acara contoh. API ini publik, sedangkan sandi contoh sudah diketahui umum |
| `pasangKeepWarm` / `hentikanKeepWarm` | Opsional: menjaga cache server tetap hangat tiap 5 menit agar buka pertama lebih cepat (memakai kuota pemicu) |
| `pasangTriggerHarian` | Ringkasan RSVP harian ke email klien |
| `panaskanCache` | Isi cache semua acara terbit sebelum link disebar |
| `resetSandiAdmin` | Bila sandi admin lupa; sandi baru muncul di log |
| `rotasiSecretSesi` | Mengeluarkan semua pengguna (token lama tidak berlaku); sandi tidak berubah |

---

## B. Frontend (GitHub Pages), ±15 menit

### B1. Ekstrak dan isi alamat server
1. Klik kanan `kisahku-frontend.zip` → **Extract All / Ekstrak Semua**.
2. Buka folder `kisahku-frontend` → `js` → klik kanan `config.js` → **Buka dengan Notepad**.
3. Ganti seluruh tulisan `https://script.google.com/macros/s/GANTI_DENGAN_ID_DEPLOYMENT/exec` dengan URL `/exec` dari langkah A8. Simpan.

   ```js
   window.APP_CONFIG = {
     GAS_URL: 'https://script.google.com/macros/s/XXXX/exec'   // ← ganti dengan URL Anda
   };
   ```
   Jika masih berisi `GANTI…`/`XXXX`, aplikasi menampilkan "Konfigurasi belum lengkap".

### B2. Siapkan Git dan GitHub
1. Buat akun di **https://github.com/signup** bila belum ada. Username Anda menjadi bagian alamat situs (`username.github.io`).
2. Pasang Git: **https://git-scm.com/download/win** (Windows, Next sampai selesai). Mac: ketik `git --version` di Terminal.
3. Buka **PowerShell** (Mac: Terminal), jalankan sekali saja dengan nama dan email Anda:
   ```bash
   git config --global user.name "Nama Lengkap Anda"
   git config --global user.email "email@akun-github-anda.com"
   ```
4. Buka **https://github.com/new** → *Repository name* `kisahku` → pilih **Public** (wajib untuk GitHub Pages gratis; aman karena frontend tidak memuat rahasia) → **jangan** centang README/.gitignore/license → **Create repository**.

### B3. Kirim folder ke GitHub

> **Folder kerja = `kisahku-frontend`**, yaitu folder yang langsung berisi `index.html`. Bukan folder induknya.

1. Buka folder `kisahku-frontend` di File Explorer, klik kolom alamat di atas, ketik `powershell`, tekan Enter. (Mac: klik kanan folder → *New Terminal at Folder*.)
2. **Periksa dulu** sebelum apa pun:
   ```powershell
   dir
   ```
   Harus terlihat `index.html`, folder `css` dan `js`. Bila yang terlihat justru folder lain (mis. `kisahku-frontend` lagi), Anda berada satu level terlalu tinggi: `cd kisahku-frontend` lalu `dir` ulang. Jangan lanjut sebelum `index.html` terlihat.
3. Jalankan **satu per satu** (ganti `USERNAME` dengan username GitHub Anda):
   ```bash
   git init
   git add .
   git commit -m "KisahKu v2.2.0"
   git branch -M main
   git remote add origin https://github.com/USERNAME/kisahku.git
   git push -u origin main
   ```
   - Perintah `git add .` memang diakhiri **titik**, dan tidak ada balasan = berhasil.
   - Tulisan `LF will be replaced by CRLF` hanya peringatan, abaikan.
4. Saat `git push` meminta login: pilih **Sign in with your browser**. Bila diminta *Password*, GitHub tidak menerima kata sandi akun. Buat **Personal Access Token**:
   `https://github.com/settings/tokens` → **Generate new token (classic)** → centang **repo** → **Generate** → salin token `ghp_…` (hanya tampil sekali) → tempel sebagai password. Layar tidak menampilkan apa pun saat Anda menempel, itu normal; tekan Enter.
5. Berhasil bila muncul `Writing objects: 100%` dan `* [new branch] main -> main`. Buka `https://github.com/USERNAME/kisahku`: harus terlihat `index.html`, folder `css` dan `js`, tanpa berkas `.gs`.

### B4. Aktifkan GitHub Pages
Repository → **Settings** → **Pages** → *Source*: **Deploy from a branch** → *Branch*: **main** dan **/ (root)** → **Save**. Tunggu 1–2 menit, muncul "Your site is live at `https://USERNAME.github.io/kisahku/`". Centang **Enforce HTTPS** (wajib, terutama agar kamera pemindai QR boleh dipakai).

### B5. Hubungkan alamat undangan
1. Buka alamat Pages Anda → login `admin` → **Pengaturan** → ganti sandi admin.
2. Di **Pengaturan → Alamat undangan publik**, isi alamat Pages Anda (mis. `https://USERNAME.github.io/kisahku/`) → Simpan. Link WhatsApp, link umum, dan QR tiket akan memakai alamat ini.
3. Coba undangan contoh: `https://USERNAME.github.io/kisahku/?u=rina-dimas&to=ANDI2026`.
4. Jalankan `nonaktifkanDemo` di editor Apps Script setelah selesai mencoba.

### B6. Mengubah/memperbarui frontend
Dari folder `kisahku-frontend`:
```bash
git add .
git commit -m "Deskripsi singkat perubahan"
git push
```
Situs diperbarui dalam 1–2 menit. Bila masih tampil versi lama: **Ctrl+Shift+R** atau jendela Incognito.

---

## C. Pindah dari KisahKu v1 (versi HtmlService)

Spreadsheet dan folder Drive v1 tetap dipakai. Ada dua jalur:

**Jalur 1, disarankan (app lama tidak disentuh):** lakukan bagian A di proyek Apps Script **baru** pada akun Google yang **sama**, lalu login admin → **Migrasi & Data** → tempel URL/ID spreadsheet lama → **Pindai (dry-run)** → **Jalankan impor**. Foto dan musik tidak disalin, hanya ID Drive-nya, sehingga tetap tampil. Aman diulang; jalankan sekali lagi sesaat sebelum pindah untuk menangkap data terbaru. Akun admin lama tidak diimpor; sesi login tidak ikut pindah.

**Jalur 2, cepat (proyek yang sama):** di proyek v1, ganti isi `Kode.gs`, hapus berkas `Index`, `Stylesheet`, `JavaScript`, ganti isi `appsscript.json`, lalu **Deploy → Kelola deployment → ✏ → Versi baru**. URL `/exec` tidak berubah dan data tetap. Konsekuensi: alamat `/exec` yang dulu membuka halaman kini membalas JSON, jadi link undangan lama harus diganti ke alamat GitHub Pages (dan halaman Blogger iframe tidak dipakai lagi).

---

## D. Alur kerja aplikasi (tidak berubah dari v1)

- **Admin**: ringkasan bisnis, klien + acara baru, daftar acara, akun klien, tema, migrasi/skema/arsip.
- **Klien**: data acara, galeri (≤30 foto), daftar tamu (impor `.xlsx`/`.csv`), bagikan WhatsApp, RSVP & ucapan, buku tamu, amplop digital, akun petugas, laporan.
- **Petugas (hari H)**: login PIN, scan QR (kamera), Foto QR, ketik kode, cari nama, walk-in; tetap jalan saat sinyal hilang dan menyinkron otomatis.
- **Tamu**: link pribadi → sampul → undangan → RSVP → QR tiket.

**Kamera pemindai.** Di v1 kamera sering diblokir karena aplikasi berjalan di dalam bingkai Google. Di v2 halaman berjalan langsung di GitHub Pages (HTTPS), sehingga izin kamera seharusnya normal. Belum diuji di ponsel sungguhan: uji sehari sebelum acara. Jalur cadangan (Foto QR, Ketik kode, Cari Nama) tetap ada.

---

## E. Keamanan

- **Frontend hanya memuat alamat `/exec`** (publik). Tidak ada kunci, sandi, atau ID spreadsheet di GitHub.
- Rahasia di **Script Properties** (`SESSION_SECRET`, ID spreadsheet/folder, hash PIN). Jangan menambah editor proyek Apps Script sembarangan: editor bisa melihat Script Properties.
- Sandi disimpan sebagai hash bergaram (SHA-256 berulang); sesi 12 jam bertanda tangan HMAC dikirim di **isi permintaan** (bukan di URL); login dikunci 15 menit setelah salah berkali-kali; RSVP dibatasi per perangkat; setiap klien hanya bisa mengakses acaranya.
- Hanya 15 aksi di daftar putih (`ROUTES`) yang bisa dipanggil lewat API; fungsi internal tidak terjangkau.
- **Rotasi**: ganti sandi admin setelah login pertama; jalankan `nonaktifkanDemo`; PIN petugas diganti setelah acara. Untuk mengeluarkan semua pengguna (mis. curiga token bocor), jalankan `rotasiSecretSesi` di editor.
- Jangan bagikan spreadsheet database ke banyak orang.

---

## F. Jika ada masalah

| Gejala | Penyebab & solusi |
|---|---|
| "Konfigurasi belum lengkap" | `js/config.js` masih berisi `GANTI…`/`XXXX`. Isi URL `/exec`, lalu `git add .` → `git commit` → `git push` |
| "Tidak dapat terhubung ke server" / "Failed to fetch" | Deployment belum **Siapa saja**, atau URL bukan yang berakhiran `/exec`. Tes URL di tab baru (harus `{"ok":true`) |
| "Balasan server tidak valid" | URL mengarah ke halaman login Google/halaman error. Atur akses ke **Siapa saja**, deploy versi baru |
| Perubahan backend tidak berlaku | Deploy → Kelola deployment → ✏ → **Versi baru** (bukan Deployment baru) |
| Halaman 404 di GitHub Pages | `git init` dijalankan di folder yang salah. Buka repo di GitHub: bila yang terlihat folder `kisahku-frontend/` bukan `index.html`, jalankan dari dalam folder itu: `git init`, `git add .`, `git commit -m "perbaiki"`, `git branch -M main`, `git remote add origin …`, `git push -u origin main --force` (`--force` menimpa isi repo dengan versi lokal; aman karena isi lama memang salah) |
| Tampilan tanpa gaya (teks polos) | Struktur folder rata. Pastikan ada folder `css/` dan `js/` di repo |
| `Password authentication is not supported` | Pakai Personal Access Token (B3 langkah 4) |
| Buka pertama terasa 1–3 detik | Wajar untuk Apps Script saat "dingin". Aplikasi menghangatkan server saat halaman dibuka; aktifkan `pasangKeepWarm` bila perlu |
| Musik tidak bunyi | (1) Pastikan backend sudah v2.1.0 dan diperbarui lewat **Versi baru**. (2) Di Data Acara tekan **Uji putar**. (3) Berkas harus MP3 ≤ 8 MB; bila besar, kompres dulu. (4) Sebagian HP baru membunyikan musik setelah sentuhan pertama: ketuk tombol musik bulat di pojok kanan bawah |
| Tema baru/efek tidak muncul | Jalankan `setup` sekali lagi di Apps Script lalu deploy **Versi baru** (lihat bagian pembaruan v2.1.0) |
| Foto tidak tampil bagi tamu | Domain Google Workspace melarang berbagi publik |

---

## G. Untuk pengembang

```bash
node dev/build.js          # modules/*.js + ikon Lucide → web/js/app.js
node dev/test_backend.js   # 58 uji backend di tiruan Apps Script
PORT=8080 LAT=250 node dev/server.js   # API tiruan :8080/exec (CORS seperti GAS) + situs statis :8081
```
Kontrak API: `POST /exec`, `Content-Type: text/plain;charset=utf-8`, isi `{action, token, payload}`, balasan `{ok, data, error, code?, ms, v}`. `GET /exec` = ping; `?w=` = hangatkan cache; `?u=slug&to=kode` = undangan publik. Aksi baca digabung lewat `multi`. Hanya aksi baca dan `SERVER_BUSY` yang diulang otomatis; aksi tulis tidak pernah diulang saat jaringan putus (antrean offline menjaga data).
