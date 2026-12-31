/* isi-panggung.js — teks, warna, dan nomor WhatsApp halaman depan 3D KisahKu. Boleh diubah langsung di sini.
 * Yang TIDAK boleh diubah tanpa merakit ulang model 3D: nama benda ('Undangan', 'RSVP', ...) dan isi `bagian`. */
window.PANGGUNG = {
  wa: '6285179700694',                                      // nomor WhatsApp pemesanan, angka saja diawali 62. Contoh: '6281234567890'
  waPesan: 'Halo KisahKu, saya ingin memesan undangan digital.',
  awal: 'Undangan',
  merek: 'KisahKu',
  font: "700 60px 'KisahKu Judul'",
  fontBerkas: 'font/judul.woff2',
  tujuan: '#pesan',
  tujuanSemua: '#pesan',
  tanpaData: true,                             // harga belum ada di aplikasi, jadi panel memakai `poin`
  teks: { panel: '{nama}', lain: 'Pesan undangan' },
  daftar: {
    'Undangan': {
      latar: '#0F766E', teks: '#FFFFFF', kalimat: 'Setiap tamu menerima undangan dengan namanya sendiri',
      bagian: ['Nama tamu', 'Foto pasangan', 'Tanggal dan jam', 'Halaman undangan', 'Musik latar'],
      poin: ['Link pribadi untuk setiap tamu, dikirim lewat WhatsApp', 'Galeri foto, jadwal acara, peta lokasi, dan musik', 'Tema warna dan huruf bisa dipilih']
    },
    'RSVP': {
      latar: '#9F1239', teks: '#FFFFFF', kalimat: 'Tahu lebih awal berapa orang yang akan datang',
      bagian: ['Ucapan dan doa', 'Hadir atau tidak', 'Jumlah orang', 'Kartu balasan'],
      poin: ['Tamu menjawab langsung dari halaman undangan', 'Jumlah orang yang hadir direkap otomatis', 'Ucapan dan doa tampil di undangan']
    },
    'Buku Tamu': {
      latar: '#1E3A5F', teks: '#FFFFFF', kalimat: 'Tamu cukup menunjukkan tiket QR di meja penerima',
      bagian: ['Tiket QR tamu', 'HP pemindai', 'Daftar hadir', 'Meja penerima tamu'],
      poin: ['Petugas memindai tiket dengan kamera HP', 'Nama tamu juga bisa dicari tanpa tiket', 'Tamu di luar daftar tetap bisa dicatat']
    },
    'Amplop': {
      latar: '#92400E', teks: '#FFFFFF', kalimat: 'Tamu yang jauh tetap bisa mengirim hadiah',
      bagian: ['Kartu ucapan', 'Nomor rekening', 'Tombol salin', 'Amplop digital'],
      poin: ['Nomor rekening tampil di halaman undangan', 'Tamu menyalin nomor dengan sekali ketuk', 'Hadiah dikirim langsung ke rekening pengantin']
    }
  }
};
