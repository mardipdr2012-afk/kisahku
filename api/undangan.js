// KisahKu — kartu pratinjau link (foto + judul) untuk WhatsApp, Telegram, Facebook, dll. Hanya berjalan di Vercel.
// Perayap WhatsApp tidak menjalankan JavaScript, jadi tag Open Graph harus sudah ada di HTML dari server.
// vercel.json mengarahkan HANYA perayap ke sini; tamu biasa tetap menerima index.html statis seperti semula.
//   /?u=slug&to=KODE (perayap)      → index.html + tag Open Graph milik undangan itu
//   /api/undangan?data=1&u=slug     → data kartu (JSON), disimpan di cache CDN
//   /api/undangan?foto=1&u=slug&v=… → foto kartu 1200×630
// Alamat server dibaca dari js/config.js, jadi tidak ada pengaturan tambahan. Tidak ada rahasia di berkas ini.
'use strict';

const JUDUL_UMUM = 'Undangan Pernikahan';
const DESKRIPSI = 'Tanpa Mengurangi Rasa Hormat. Kami Bermaksud Mengundang Bapak/Ibu/Saudara/i, Pada Acara Pernikahan Kami';
const MAKS_FOTO = 600 * 1024; // batas og:image WhatsApp

const esc = s => String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ambil = (url, ms) => fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(ms) });
const idDrive = u => { const m = /^https:\/\/(?:drive|docs|lh3)\.google(?:usercontent)?\.com\//.test(u || '') && String(u).match(/(?:[?&]id=|\/d\/)([\w-]{15,})/); return m ? m[1] : ''; };

async function alamatServer(asal) {
  const r = await ambil(asal + '/js/config.js', 3000);
  const m = r.ok && (await r.text()).match(/^\s*GAS_URL\s*:\s*['"](https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec)['"]/m);
  if (!m) throw new Error('GAS_URL tidak terbaca dari js/config.js');
  return m[1];
}

// Ambil data undangan dari Apps Script (tanpa kode tamu, jadi tidak tercatat sebagai "dibuka")
async function dataKartu(asal, slug) {
  const r = await ambil(await alamatServer(asal) + '?u=' + encodeURIComponent(slug), 8000);
  const j = await r.json();
  if (!j.ok) throw new Error(j.error || 'Undangan tidak tersedia');
  const a = j.data.acara, galeri = j.data.galeri || [];
  const nama = [a.panggilan_wanita || a.nama_wanita, a.panggilan_pria || a.nama_pria].filter(Boolean).join(' & ');
  const foto = [a.foto_sampul, galeri[0] && galeri[0].url, a.foto_pria, a.foto_wanita].find(x => /^https:\/\//.test(x || '')) || '';
  return { nama, foto, id: idDrive(foto) };
}
// Lewat cache CDN: satu undangan = satu panggilan ke Apps Script, walau link tiap tamu berbeda
async function dataTersimpan(asal, slug) {
  const r = await ambil(`${asal}/api/undangan?data=1&u=${encodeURIComponent(slug)}`, 8500);
  if (!r.ok) throw new Error('data ' + r.status);
  return r.json();
}

async function kirimFoto(res, asal, slug, v) {
  const d = await dataTersimpan(asal, slug);
  if (!d.id) {
    if (!d.foto) { res.statusCode = 404; return res.end(); }
    res.statusCode = 302; res.setHeader('Location', d.foto); return res.end();
  }
  // Pangkas ke 1200×630 dengan wajah di tengah; bila gagal, pakai gambar kecil dari Drive
  const pilihan = [`https://lh3.googleusercontent.com/d/${d.id}=w1200-h630-p-rj`, `https://drive.google.com/thumbnail?id=${d.id}&sz=w1000`, `https://drive.google.com/thumbnail?id=${d.id}&sz=w600`];
  for (const url of pilihan) {
    try {
      const r = await ambil(url, 5000), tipe = r.headers.get('content-type') || '';
      if (!r.ok || !/^image\/(jpeg|png|webp)/.test(tipe)) continue;
      const isi = Buffer.from(await r.arrayBuffer());
      if (isi.length > MAKS_FOTO) continue;
      res.setHeader('Content-Type', tipe);
      // Simpan lama hanya bila versi cocok, supaya foto yang baru diganti tidak tertahan
      res.setHeader('Cache-Control', v === d.id.slice(-8) ? 'public, max-age=3600, s-maxage=604800' : 'no-store');
      return res.end(isi);
    } catch (e) { /* coba pilihan berikutnya */ }
  }
  res.statusCode = 404; res.setHeader('Cache-Control', 'no-store'); res.end();
}

module.exports = async (req, res) => {
  const lokal = new URL(req.url, 'https://x').searchParams, q = k => String((req.query && req.query[k]) || lokal.get(k) || '').trim();
  const asal = 'https://' + (req.headers['x-forwarded-host'] || req.headers.host);
  const slug = q('u').toLowerCase(), sah = /^[a-z0-9-]{1,60}$/.test(slug);

  if (q('data')) {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    try {
      if (!sah) throw new Error('slug tidak sah');
      const d = await dataKartu(asal, slug);
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=604800');
      return res.end(JSON.stringify(d));
    } catch (e) {
      console.warn('kartu:', e.message);
      res.statusCode = 502; res.setHeader('Cache-Control', 'no-store'); return res.end('{}');
    }
  }
  if (q('foto')) {
    try { if (!sah) throw new Error('slug tidak sah'); return await kirimFoto(res, asal, slug, q('v')); }
    catch (e) { res.statusCode = 404; res.setHeader('Cache-Control', 'no-store'); return res.end(); }
  }

  const [html, d] = await Promise.all([
    ambil(asal + '/index.html', 5000).then(r => r.text()).catch(() => '<!DOCTYPE html><html lang="id"><head><!--OG--><!--/OG--></head><body></body></html>'),
    sah ? dataTersimpan(asal, slug).catch(e => { console.warn('kartu:', e.message); return null; }) : null
  ]);
  const judul = d && d.nama ? 'The Wedding Of ' + d.nama : JUDUL_UMUM;
  const link = `${asal}/?u=${encodeURIComponent(slug)}${q('to') ? '&to=' + encodeURIComponent(q('to')) : ''}`;
  const foto = d && d.id ? `${asal}/api/undangan?foto=1&u=${slug}&v=${d.id.slice(-8)}` : (d && d.foto) || '';
  const og = [['og:type', 'website'], ['og:title', judul], ['og:description', DESKRIPSI], ['og:url', link], ['og:locale', 'id_ID']];
  if (foto) og.push(['og:image', foto], ['og:image:alt', judul]);
  const tag = `<title>${esc(judul)}</title>\n  <meta name="description" content="${esc(DESKRIPSI)}">\n  ` +
    og.map(([p, c]) => `<meta property="${p}" content="${esc(c)}">`).join('\n  ') +
    `\n  <meta name="twitter:card" content="${foto ? 'summary_large_image' : 'summary'}">`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(html.replace(/<!--OG-->[\s\S]*?<!--\/OG-->/, () => tag));
};
