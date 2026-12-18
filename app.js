'use strict';
/* KEUANGAN KELUARGAKU: tampilan.
   Semua halaman digambar dari data di HP, jadi berpindah menu tidak menunggu server.
   Catatan disimpan di HP dulu, lalu dikirim di belakang layar. */

// ── Gambar dan ikon ─────────────────────────────────────────
const IKON = {
  rumah: '<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>', riwayat: '<path d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3"/>', tambah: '<path d="M12 5v14M5 12h14"/>',
  celengan: '<path d="M4 12a6 5.500 0 016-5h4l3-2v3.500a5 5 0 012 2.500h2v4h-2.500a6 6 0 01-1.500 1.700V20h-3v-2h-4v2H7v-3.300A5.500 5.500 0 014 12zM10 10h3"/><circle cx="16" cy="11.500" r=".6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', utang: '<path d="M4 5h16v14H4zM4 10h16M8 15h3"/>', grafik: '<path d="M4 20h16M7 20v-7M12 20V6M17 20v-10"/>', orang: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
  ibu: '<path d="M12 3c-4 0-6 3-6 7 0 3-1 5-3 7 3 3 15 3 18 0-2-2-3-4-3-7 0-4-2-7-6-7z"/><circle cx="12" cy="9.500" r="3"/>', kelompok: '<circle cx="9" cy="8" r="3.500"/><path d="M2 20c.500-4.500 3-6.500 7-6.500s6.500 2 7 6.500M16 5a3.500 3.500 0 010 6.500M18.500 14c2 .8 3.200 2.800 3.500 6"/>',
  kutip: '<path d="M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5"/>', setelan: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>', turun: '<path d="M12 4v15M6 13l6 6 6-6"/>', naik: '<path d="M12 20V5M6 11l6-6 6 6"/>',
  perahu: '<path d="M3 15h18l-3 5H6zM12 15V3l7 9h-7M9 12V6"/>', ikan: '<path d="M3 12c3-5 9-6 13-2l5-3v10l-5-3c-4 4-10 3-13-2z"/><circle cx="8" cy="11" r=".6"/>', solar: '<path d="M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z"/>', es: '<path d="M12 3v18M4 7.500l16 9M20 7.500l-16 9"/>',
  umpan: '<path d="M15 3v11a5 5 0 01-10 0v-2l3 2"/><circle cx="15" cy="4" r="1"/>', bekal: '<path d="M5 8h14l-1 13H6zM9 8a3 3 0 016 0"/>', alat: '<path d="M14 7a4 4 0 015-4l-2.500 3 1.500 2 3-1.500A4.500 4.500 0 0115 11L7 20l-3-3 9-8z"/>', keluarga: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/><path d="M12 17l-3-3a1.800 1.800 0 013-2 1.800 1.800 0 013 2z"/>',
  sosial: '<path d="M12 20l-7-7a4.500 4.500 0 017-5.500A4.500 4.500 0 0119 13z"/>', toko: '<path d="M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-5h4v5"/>', kirim: '<path d="M21 3L3 11l7 3 3 7z"/>', hadiah: '<path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7c-5 0-5-5-2-4 1 .500 2 4 2 4zm0 0c5 0 5-5 2-4-1 .500-2 4-2 4z"/>',
  uang: '<path d="M3 6h18v12H3z"/><circle cx="12" cy="12" r="3"/>', awan: '<path d="M7 19a5 5 0 01-.500-10A6 6 0 0118 10a4.500 4.500 0 01-.500 9zM9 14l2 2 4-4"/>', awanmati: '<path d="M7 19a5 5 0 01-.500-10A6 6 0 0118 10a4.500 4.500 0 01-.500 9zM12 11v3M12 16.500v.01"/>', tutup: '<path d="M6 6l12 12M18 6L6 18"/>',
  centang: '<path d="M5 13l4 4L19 7"/>', awas: '<path d="M12 4l9 16H3zM12 10v4M12 17v.01"/>', kiri: '<path d="M15 5l-7 7 7 7"/>', kanan: '<path d="M9 5l7 7-7 7"/>', bulan: '<path d="M20 14A8 8 0 0110 4a8 8 0 1010 10z"/>', cetak: '<path d="M7 8V3h10v5M5 8h14v9h-3v4H8v-4H5zM8 14h8"/>', kunci: '<path d="M5 11h14v10H5zM8 11V7a4 4 0 018 0v4"/>',
  pintu: '<path d="M14 4H5v16h9M10 12h11M17 8l4 4-4 4"/>', pensil: '<path d="M4 20l1-5L16 4l4 4L9 19z"/>', hapus: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>', perisai: '<path d="M12 3l8 3v6c0 5-3 8-8 9-5-1-8-4-8-9V6zM9 12l2 2 4-4"/>', titik: '<circle cx="12" cy="12" r="1"/><circle cx="6" cy="12" r="1"/><circle cx="18" cy="12" r="1"/>'
};
const ik = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IKON[n] || IKON.titik}</svg>`;
const G = {
  perahu: '<svg class="g" viewBox="0 0 120 84" aria-hidden="true"><path d="M58 8v46" stroke="#12343b" stroke-width="3"/><path d="M61 10c16 10 24 24 25 38H61z" fill="#f5b83d"/><path d="M55 16c-12 9-19 20-21 32h21z" fill="#fff" stroke="#0f766e" stroke-width="2"/><path d="M18 54h84c-3 12-10 18-20 18H36c-9 0-15-6-18-18z" fill="#0f766e"/><path d="M22 60h76" stroke="#dcf2ec" stroke-width="3"/><path d="M2 74q10-7 20 0t20 0 20 0 20 0 20 0 16 0" fill="none" stroke="#3fa79c" stroke-width="4" stroke-linecap="round"/></svg>',
  celengan: '<svg class="g" viewBox="0 0 120 90" aria-hidden="true"><circle cx="66" cy="12" r="9" fill="#f5b83d" stroke="#b57a10" stroke-width="2"/><path d="M22 48c0-17 15-28 36-28 6 0 12 1 17 3l13-8-1 16c5 4 8 8 9 12h9v16h-11c-3 5-7 8-11 11v12H70v-7H48v7H35V69c-8-4-13-12-13-21z" fill="#0f766e"/><path d="M52 29h20" stroke="#dcf2ec" stroke-width="4" stroke-linecap="round"/><circle cx="84" cy="42" r="3" fill="#fff"/><path d="M22 46c-8 1-11-5-8-10" fill="none" stroke="#0f766e" stroke-width="4" stroke-linecap="round"/></svg>',
  laut: '<svg class="laut" viewBox="0 0 400 56" preserveAspectRatio="none" aria-hidden="true"><path d="M0 26q50-22 100 0t100 0 100 0 100 0v30H0z" fill="#2a8f86"/><path d="M0 40q50-18 100 0t100 0 100 0 100 0v16H0z" fill="#0b5c56"/></svg>',
  pantai: '<svg class="gambar" viewBox="0 0 800 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="560" cy="92" r="42" fill="#f5b83d"/><path d="M0 138q110-64 230-20t210 6 360-24v130H0z" fill="#b9e3da"/><path d="M0 160q50-16 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0v70H0z" fill="#3fa79c"/><g transform="translate(316 62) scale(1.25)"><path d="M58 8v46" stroke="#12343b" stroke-width="3"/><path d="M61 10c16 10 24 24 25 38H61z" fill="#f5b83d"/><path d="M55 16c-12 9-19 20-21 32h21z" fill="#fff"/><path d="M18 54h84c-3 12-10 18-20 18H36c-9 0-15-6-18-18z" fill="#12343b"/><path d="M22 60h76" stroke="#dcf2ec" stroke-width="3"/></g><path d="M0 184q50-16 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0v46H0z" fill="#0f766e"/></svg>'
};

// ── Daftar kategori ─────────────────────────────────────────
const KAT = {
  masuk: { hasil_melaut: ['Hasil melaut', 'ikan'], usaha_istri: ['Usaha istri', 'toko'], kiriman: ['Kiriman keluarga', 'kirim'], bantuan: ['Bantuan', 'hadiah'], masuk_lain: ['Lainnya', 'uang'] },
  keluar: { keluarga: ['Kebutuhan keluarga', 'keluarga'], suami: ['Pribadi suami', 'orang'], istri: ['Pribadi istri', 'ibu'], sosial: ['Kegiatan sosial', 'sosial'] },
  modal: { solar: ['Solar', 'solar'], es: ['Es', 'es'], umpan: ['Umpan', 'umpan'], perbekalan: ['Perbekalan', 'bekal'], perbaikan: ['Perbaikan alat', 'alat'] },
  saldo: { saldo_awal: ['Uang awal', 'uang'] }
};
const JENIS = { masuk: ['Pemasukan', 'turun'], keluar: ['Pengeluaran', 'naik'], modal: ['Modal melaut', 'perahu'], saldo: ['Uang awal', 'uang'], tabungan: ['Tabungan', 'celengan'], utang: ['Utang', 'utang'] };
const MOTIVASI = [{ teks: 'Sedikit demi sedikit, hasil laut hari ini jadi bekal anak esok hari.', situasi: 'umum' }];
const TABEL = ['Target', 'Mutasi', 'Utang', 'Bayar', 'Catatan'];

// ── Pembantu ────────────────────────────────────────────────
const $ = s => document.querySelector(s);
const e = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const titik = n => String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+$)/g, '.');
const rp = n => (n < 0 ? '−' : '') + 'Rp' + titik(n);
const ringkasRp = n => n >= 1e9 ? (n / 1e9).toFixed(1).replace('.', ',') + ' M' : n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',').replace(',0', '') + ' jt' : n >= 1e3 ? Math.round(n / 1e3) + ' rb' : String(n);
const angka = s => Number(String(s).replace(/\D/g, '')) || 0;
const dua = n => String(n).padStart(2, '0');
const tglIso = d => `${d.getFullYear()}-${dua(d.getMonth() + 1)}-${dua(d.getDate())}`;
const hariIni = () => tglIso(new Date());
const BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const BLP = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const namaBulan = b => `${BLN[+b.slice(5) - 1]} ${b.slice(0, 4)}`;
const geserBulan = (b, n) => tglIso(new Date(+b.slice(0, 4), +b.slice(5) - 1 + n, 1)).slice(0, 7);
const namaTgl = t => {
  if (!t) return '';
  const beda = Math.round((new Date(hariIni() + 'T12:00') - new Date(t + 'T12:00')) / 864e5);
  return beda === 0 ? 'Hari ini' : beda === 1 ? 'Kemarin' : `${+t.slice(8)} ${BLP[+t.slice(5, 7) - 1]} ${t.slice(0, 4)}`;
};
const idBaru = () => {
  const a = crypto.getRandomValues(new Uint8Array(16)); a[6] = a[6] & 15 | 64; a[8] = a[8] & 63 | 128;
  return [...a].map((x, i) => ([4, 6, 8, 10].includes(i) ? '-' : '') + x.toString(16).padStart(2, '0')).join('');
};
const jumlah = (arr, f) => arr.reduce((t, x) => t + f(x), 0);
const persen = (a, b) => b > 0 ? Math.max(0, Math.min(100, Math.floor(a / b * 100))) : 0;

// ── Keadaan aplikasi dan penyimpanan di HP ──────────────────
const kosong = () => ({ Target: {}, Mutasi: {}, Utang: {}, Bayar: {}, Catatan: {} });
const S = { token: '', user: null, d: kosong(), antre: [], meta: {}, kel: null, adm: null, hal: 'beranda', bulan: hariIni().slice(0, 7), tahun: hariIni().slice(0, 4),
  saring: { cari: '', jenis: '', dari: '', sampai: '', batas: 40 }, urut: 'persen', cariOrang: '', kelOrang: '', sesiHabis: false, mengirim: false, gagalKirim: 0, memoriPenuh: false, tanpaSinyal: false };
const ls = {
  get(k) { try { return JSON.parse(localStorage.getItem('kk_' + k)); } catch (x) { return null; } },
  set(k, v) { try { localStorage.setItem('kk_' + k, JSON.stringify(v)); return true; } catch (x) { return false; } },
  del(k) { try { localStorage.removeItem('kk_' + k); } catch (x) { /* abaikan */ } }
};
function simpanHp() {
  if (!S.user) return true;
  const ok = ls.set('data_' + S.user.id, { d: S.d, antre: S.antre, meta: S.meta, kel: S.kel });
  S.memoriPenuh = !ok; return ok;
}
function simpanSesi() { ls.set('sesi', { token: S.token, user: S.user }); }
function muatHp(user) {
  const x = ls.get('data_' + user.id) || {};
  S.d = Object.assign(kosong(), x.d); S.antre = x.antre || []; S.meta = x.meta || {}; S.kel = x.kel || null; S.adm = null;
}

// ── Hubungan ke server ──────────────────────────────────────
const online = () => !S.tanpaSinyal && navigator.onLine !== false;
function panggil(aksi, data = {}) {
  if (!online()) return Promise.reject(new Error('Tidak ada sinyal. Coba lagi saat sinyal ada.'));
  let janji;
  if (window.KK_CONTOH) janji = window.KK_CONTOH(aksi, S.token, data);
  else if (window.google && google.script && google.script.run) janji = new Promise((ya, tidak) => google.script.run.withSuccessHandler(ya).withFailureHandler(tidak).api(aksi, S.token, data));
  else if (window.KK_SERVER) {
    const henti = new AbortController(), jam = setTimeout(() => henti.abort(), 60000);
    janji = fetch(window.KK_SERVER, { method: 'POST', body: JSON.stringify({ aksi, token: S.token, data }), signal: henti.signal }).then(r => r.json()).finally(() => clearTimeout(jam));
  } else return Promise.reject(new Error('Alamat server belum diisi di setelan.js.'));
  return janji.catch(() => { throw new Error('Server belum bisa dihubungi. Coba lagi sebentar.'); }).then(r => {
    if (r && r.success) return r;
    const g = new Error(r && r.message || 'Ada gangguan. Coba lagi.'); g.kode = r && r.kode; g.dariServer = true;
    if (g.kode === 'SESI' && S.user) { S.sesiHabis = true; gambar(); }
    throw g;
  });
}

/** Simpan ke HP, perbarui layar, lalu kirim di belakang layar. */
function simpan(...daftar) {
  S.rev = (S.rev || 0) + 1;
  daftar.forEach(([tabel, rec]) => {
    const lama = S.d[tabel][rec.id];
    const baru = { dihapus: '', ...rec, versi: (lama ? +lama.versi : 0) + 1, waktu_ubah: new Date().toISOString() };
    S.d[tabel][rec.id] = baru;
    const a = S.antre.find(x => x.t === tabel && x.id === rec.id);
    if (a) a.tolak = ''; else S.antre.push({ t: tabel, id: rec.id, tolak: '' });
  });
  if (!simpanHp()) pesan('Memori HP penuh. Segera kirim catatan saat ada sinyal.', true);
  gambar(); jadwalKirim(600 + Math.random() * 1500);
}
let jamKirim;
function jadwalKirim(ms) { clearTimeout(jamKirim); if (online()) jamKirim = setTimeout(() => kirim(), ms); }
const belum = () => S.antre.filter(x => !x.tolak).length;

async function kirim(manual) {
  if (S.mengirim || !S.user || S.user.peran === 'admin') return;
  const siap = S.antre.filter(x => !x.tolak);
  if (!siap.length) return;
  if (S.sesiHabis) { if (manual) bukaMasukLagi(); return; }
  if (!online()) { if (manual) pesan('Belum ada sinyal. Catatan tetap aman di HP.', true); return; }
  S.mengirim = true; gambarStatus();
  const uid = S.user.id; let lanjut = false;
  try {
    // Induk (target, utang) dikirim bersama atau sebelum anaknya
    const paket = siap.slice().sort((a, b) => TABEL.indexOf(a.t) - TABEL.indexOf(b.t)).slice(0, 100);
    const item = paket.map(x => ({ tabel: x.t, data: S.d[x.t][x.id] }));
    const r = await panggil('sinkron', { item });
    if (!S.user || S.user.id !== uid) return;
    r.data.hasil.forEach(h => {
      const i = S.antre.findIndex(x => x.t === h.tabel && x.id === h.id);
      if (i < 0) return;
      if (!h.ok) S.antre[i].tolak = h.pesan || 'Perlu diperiksa';
      else if (+S.d[h.tabel][h.id].versi === +h.versi) { S.antre.splice(i, 1); if (S.d[h.tabel][h.id].dihapus) delete S.d[h.tabel][h.id]; }
    });
    S.gagalKirim = 0; simpanHp(); lanjut = belum() > 0;
    const tolak = S.antre.length - belum();
    if (tolak) pesan(`${tolak} catatan perlu diperbaiki. Tekan tanda merah di atas.`, true);
    else if (manual && !lanjut) pesan('Semua catatan sudah terkirim.');
  } catch (g) {
    S.gagalKirim++;
    if (manual && g.kode !== 'SESI') pesan(g.message + ' Catatan tetap aman di HP.', true);
    if (g.kode !== 'SESI') jadwalKirim([15, 60, 180, 300][Math.min(3, S.gagalKirim - 1)] * 1000 * (0.7 + Math.random() * 0.6));
  } finally { S.mengirim = false; }
  if (lanjut) jadwalKirim(300);
  gambar();
}

function terimaAwal(awal) {
  if (!awal) return;
  S.meta = { ...S.meta, lembaga: awal.lembaga, motivasi: awal.motivasi, tarik: Date.now() };
  if (awal.data) {
    const d = kosong();
    TABEL.forEach(t => awal.data[t].forEach(r => { d[t][r.id] = r; }));
    S.antre.forEach(x => { if (S.d[x.t][x.id]) d[x.t][x.id] = S.d[x.t][x.id]; });
    S.d = d;
  }
  simpanHp();
}
async function segarkan(manual) {
  if (!S.user || S.sesiHabis) return;
  try {
    if (S.user.peran === 'admin') S.adm = (await panggil('adminData')).data;
    else {
      if (S.user.peran === 'pengurus') S.kel = (await panggil('dasborKelompok')).data;
      if (!S.mengirim && (manual || !S.meta.tarik || Date.now() - S.meta.tarik > 864e5)) {
        const rev = S.rev, r = await panggil('ambilData'); S.user = r.data.user; simpanSesi();
        // Jika ada catatan baru sejak permintaan dikirim, jawaban ini sudah ketinggalan dan tidak boleh menimpa
        if (rev === S.rev) terimaAwal(r.data); else setTimeout(() => segarkan(manual), 4000);
      }
      simpanHp();
    }
    gambar(); if (manual) pesan('Data sudah diperbarui.');
  } catch (g) { if (manual || (S.user && S.user.peran === 'admin' && !S.adm)) pesan(g.message, true); }
}

// ── Hitungan (mengikuti PRD bagian 4.4) ─────────────────────
const semua = t => Object.values(S.d[t]).filter(x => x.dihapus !== 'ya');
const saldoTarget = id => jumlah(semua('Mutasi').filter(m => m.target_id === id), m => m.jenis === 'setor' ? m.jumlah : -m.jumlah);
const terbayar = id => jumlah(semua('Bayar').filter(b => b.utang_id === id), b => b.jumlah);
const sisaUtang = u => u.jumlah - terbayar(u.id);
function sisaUang() {
  return jumlah(semua('Catatan'), c => c.jenis === 'masuk' || c.jenis === 'saldo' ? c.jumlah : c.cara_bayar === 'utang' ? 0 : -c.jumlah)
    + jumlah(semua('Mutasi'), m => m.jenis === 'setor' ? -m.jumlah : m.jumlah)
    + jumlah(semua('Utang'), u => u.jenis === 'uang' ? u.jumlah : 0) - jumlah(semua('Bayar'), b => b.jumlah);
}
function ringkas(awalan) {
  const r = { masuk: 0, keluar: 0, modal: 0, melaut: 0, bagi: { keluarga: 0, suami: 0, istri: 0, sosial: 0 }, setor: 0 };
  semua('Catatan').forEach(c => {
    if (!c.tanggal.startsWith(awalan) || c.jenis === 'saldo') return;
    r[c.jenis] += c.jumlah;
    if (c.kategori === 'hasil_melaut') r.melaut += c.jumlah;
    if (c.jenis === 'keluar') r.bagi[c.kategori] += c.jumlah;
  });
  semua('Mutasi').forEach(m => { if (m.tanggal.startsWith(awalan)) r.setor += m.jenis === 'setor' ? m.jumlah : -m.jumlah; });
  r.bersih = r.melaut - r.modal; return r;
}
const daftarTarget = () => semua('Target').map(t => ({ ...t, saldo: saldoTarget(t.id) })).sort((a, b) => (a.batas || '9') < (b.batas || '9') ? -1 : 1);
function saran(t) {
  const kurang = t.jumlah - t.saldo;
  if (kurang <= 0 || !t.batas) return '';
  const minggu = Math.ceil((new Date(t.batas + 'T12:00') - Date.now()) / 6048e5);
  return minggu < 1 ? 'Batas waktunya sudah lewat. Ibu bisa mengubah tanggalnya.' : `Sisihkan sekitar ${rp(Math.ceil(kurang / minggu / 1000) * 1000)} per minggu.`;
}
function motivasi() {
  const t = daftarTarget(), akhir = semua('Catatan').reduce((m, c) => c.tanggal > m ? c.tanggal : m, '');
  const hari = Math.floor(new Date(hariIni() + 'T12:00') / 864e5);
  const situasi = akhir && (new Date(hariIni()) - new Date(akhir)) / 864e5 >= 4 ? 'lama' : hari % 2 ? 'umum' : t.some(x => x.saldo >= x.jumlah) ? 'tercapai' : t.some(x => persen(x.saldo, x.jumlah) >= 80) ? 'hampir' : 'umum';
  const m = S.meta.motivasi && S.meta.motivasi.length ? S.meta.motivasi : MOTIVASI, p = m.filter(x => x.situasi === situasi), q = p.length ? p : m;
  return q[hari % q.length].teks;
}
/** Semua kejadian uang dalam satu daftar untuk Riwayat. */
function kejadian() {
  const h = [];
  semua('Catatan').forEach(c => h.push({ t: 'Catatan', id: c.id, tgl: c.tanggal, w: c.waktu_ubah, jenis: c.jenis, judul: KAT[c.jenis][c.kategori][0], ikon: KAT[c.jenis][c.kategori][1], ket: c.keterangan, jml: c.jumlah, arah: c.cara_bayar === 'utang' ? 0 : c.jenis === 'masuk' || c.jenis === 'saldo' ? 1 : -1, bon: c.cara_bayar === 'utang' }));
  semua('Mutasi').forEach(m => h.push({ t: 'Mutasi', id: m.id, tgl: m.tanggal, w: m.waktu_ubah, jenis: 'tabungan', judul: m.jenis === 'setor' ? 'Setor tabungan' : 'Ambil tabungan', ikon: 'celengan', ket: (S.d.Target[m.target_id] || {}).nama, jml: m.jumlah, arah: m.jenis === 'setor' ? -1 : 1 }));
  semua('Utang').forEach(u => { if (u.jenis === 'uang') h.push({ t: 'Utang', id: u.id, tgl: u.tanggal, w: u.waktu_ubah, jenis: 'utang', judul: 'Terima pinjaman', ikon: 'utang', ket: u.pemberi, jml: u.jumlah, arah: 1 }); });
  semua('Bayar').forEach(b => h.push({ t: 'Bayar', id: b.id, tgl: b.tanggal, w: b.waktu_ubah, jenis: 'utang', judul: 'Bayar utang', ikon: 'utang', ket: (S.d.Utang[b.utang_id] || {}).pemberi, jml: b.jumlah, arah: -1 }));
  const st = {}; S.antre.forEach(a => { st[a.t + a.id] = a.tolak || 'tunggu'; });
  // Penolakan pada catatan utang bon ditampilkan di baris belanjanya
  h.forEach(x => { x.st = st[x.t + x.id] || ''; if (x.bon && !x.st) x.st = st['Utang' + S.d.Catatan[x.id].utang_id] || ''; });
  return h.sort((a, b) => a.tgl < b.tgl ? 1 : a.tgl > b.tgl ? -1 : a.w < b.w ? 1 : -1);
}

// ── Kerangka halaman ────────────────────────────────────────
const MENU = {
  anggota: [['beranda', 'Beranda', 'rumah'], ['riwayat', 'Riwayat', 'riwayat'], ['catat', 'Catat', 'tambah'], ['tabungan', 'Tabungan', 'celengan'], ['lainnya', 'Lainnya', 'menu', 1], ['utang', 'Utang', 'utang', 2], ['laporan', 'Laporan', 'grafik', 2], ['profil', 'Profil', 'orang', 2]],
  pengurus: [['kelompok', 'Kelompok', 'kelompok'], ['beranda', 'Beranda', 'rumah'], ['catat', 'Catat', 'tambah'], ['tabungan', 'Tabungan', 'celengan'], ['lainnya', 'Lainnya', 'menu', 1], ['riwayat', 'Riwayat', 'riwayat', 2], ['utang', 'Utang', 'utang', 2], ['laporan', 'Laporan', 'grafik', 2], ['profil', 'Profil', 'orang', 2]],
  admin: [['ringkasan', 'Ringkasan', 'grafik'], ['akelompok', 'Kelompok', 'perahu'], ['pengguna', 'Pengguna', 'kelompok'], ['amotivasi', 'Motivasi', 'kutip'], ['profil', 'Pengaturan', 'setelan']]
};
const JUDUL = { beranda: 'Keuangan keluarga', riwayat: 'Riwayat catatan', tabungan: 'Tabungan keluarga', lainnya: 'Menu lainnya', utang: 'Utang dan bon', laporan: 'Laporan tahunan', profil: 'Profil', kelompok: 'Dasbor kelompok', ringkasan: 'Ringkasan semua kelompok', akelompok: 'Kelola kelompok', pengguna: 'Kelola pengguna', amotivasi: 'Kata motivasi' };

function statusHtml() {
  if (!S.user || S.user.peran === 'admin') return '';
  const n = belum(), t = S.antre.length - n;
  if (S.sesiHabis) return `<button class="status gagal" data-a="masukLagi">${ik('kunci')}Masuk lagi</button>`;
  if (t) return `<button class="status gagal" data-a="status">${ik('awas')}${t} perlu diperbaiki</button>`;
  if (S.mengirim) return `<button class="status tunggu" data-a="status">${ik('kirim')}Mengirim…</button>`;
  if (n) return `<button class="status tunggu" data-a="status">${ik('awanmati')}${n} belum terkirim</button>`;
  return online() ? `<button class="status" data-a="status">${ik('awan')}Semua terkirim</button>` : `<button class="status tunggu" data-a="status">${ik('awanmati')}Tanpa sinyal</button>`;
}
function gambarStatus() { const x = $('#status'); if (x) x.innerHTML = statusHtml(); }

function gambar() {
  const app = $('#app');
  if (document.activeElement.closest('main [data-f=lembaga]')) return; // sedang mengetik, jangan digambar ulang
  if (!S.user || S.user.wajib_ganti) { app.className = ''; if (!app.querySelector('.gerbang') || app.dataset.g !== gerbang) { app.innerHTML = halGerbang(); app.dataset.g = gerbang; } return; }
  const u = S.user, aktif = ['cari', 'cariOrang', 'dari', 'sampai', 'urut', 'kelOrang'].includes(document.activeElement.id) ? document.activeElement : null, pos = aktif && [aktif.id, aktif.selectionStart];
  const menu = MENU[u.peran], induk = menu.some(m => m[0] === S.hal && m[3] === 2);
  app.className = 'masuk'; app.dataset.g = '';
  app.innerHTML = `<nav class="nav takcetak" aria-label="Menu utama"><div class="merek">${G.perahu}<span>Keuangan Keluargaku</span></div>${menu.map(([h, n, i, l]) =>
    `<button data-a="${h === 'catat' ? 'catat' : 'ke:' + h}" class="${h === 'catat' ? 'catat' : ''} ${l === 1 ? 'sempitsaja' : l === 2 ? 'lebarsaja' : ''}" ${h === S.hal || (l === 1 && induk) ? 'aria-current="page"' : ''}>${ik(i)}<span>${n}</span></button>`).join('')}</nav>
    <div><header class="kepala">${induk ? `<button class="btn kecilkan sempitsaja" data-a="ke:lainnya" aria-label="Kembali ke menu lainnya">${ik('kiri')}</button>` : ''}<div><h1>${S.hal === 'beranda' && u.peran === 'anggota' ? salam() + ', ' + e(u.nama) : JUDUL[S.hal]}</h1><small>${e(u.peran === 'admin' ? (S.adm && S.adm.lembaga) || 'Admin' : u.kelompok + ', ' + u.desa)}</small></div><span id="status">${statusHtml()}</span></header>
    <main class="isi">${S.memoriPenuh ? `<p class="info merah">${ik('awas')}Memori HP penuh atau tertutup. Jangan tutup aplikasi sebelum semua catatan terkirim.</p>` : ''}${HAL[S.hal]()}</main></div>`;
  if (pos) { const x = document.getElementById(pos[0]); if (x) { x.focus(); try { x.setSelectionRange(pos[1], pos[1]); } catch (y) { /* abaikan */ } } }
}
const salam = () => { const j = new Date().getHours(); return 'Selamat ' + (j < 11 ? 'pagi' : j < 15 ? 'siang' : j < 18 ? 'sore' : 'malam'); };
function ke(h) { S.hal = h; S.saring.batas = 40; gambar(); window.scrollTo(0, 0); const a = $('main'); if (a) { a.tabIndex = -1; a.style.outline = 'none'; a.focus({ preventScroll: true }); } if (['kelompok', 'ringkasan', 'akelompok', 'pengguna'].includes(h)) segarkan(); }

// ── Bagian yang dipakai berulang ────────────────────────────
const batang = (p, motif) => `<div class="batang" role="img" aria-label="${p} persen"><i class="${motif ? 'motif' : ''} ${p ? '' : 'nol'}" style="width:${p}%"></i></div>`;
const kosongHtml = (g, teks, tombol) => `<div class="kosong2">${G[g]}<p>${teks}</p>${tombol || ''}</div>`;
const pilihBulan = () => `<div class="bulan"><button class="btn" data-a="bulan:-1" aria-label="Bulan sebelumnya">${ik('kiri')}</button><h2 aria-live="polite">${namaBulan(S.bulan)}</h2><button class="btn" data-a="bulan:1" aria-label="Bulan berikutnya" ${S.bulan >= hariIni().slice(0, 7) ? 'disabled' : ''}>${ik('kanan')}</button></div>`;
const kpi = (ikon, kls, label, nilai, ket) => `<div class="kartu kpi"><span class="ikon ${kls}">${ik(ikon)}</span><div><small>${label}</small><span class="nilai angka">${nilai}</span>${ket ? `<small>${ket}</small>` : ''}</div></div>`;
function bagiHtml(r) {
  if (!r.keluar) return kosongHtml('perahu', 'Belum ada pengeluaran.');
  return `<ul class="bagi">${Object.entries(KAT.keluar).map(([k, [n, i]]) => { const p = Math.round(r.bagi[k] / r.keluar * 100); return `<li><div class="baris antara rapat"><span class="baris rapat">${ik(i)}<b>${n}</b></span><span class="angka"><b>${p}%</b> · ${rp(r.bagi[k])}</span></div>${batang(p)}</li>`; }).join('')}</ul>`;
}
const melautHtml = r => `<div class="hitung"><div><span>Hasil melaut</span><b class="angka">${rp(r.melaut)}</b></div>${batang(r.melaut ? 100 : 0)}<div><span>Modal melaut</span><b class="angka">− ${rp(r.modal)}</b></div>${batang(persen(r.modal, Math.max(r.melaut, r.modal)), 1)}<div class="hasil"><span>${r.bersih < 0 ? 'Rugi' : 'Hasil bersih'}</span><span class="angka">${rp(r.bersih)}</span></div></div>`;
function duaBatang(daftar) {
  const maks = Math.max(1, ...daftar.flatMap(x => [x.masuk, x.keluar]));
  return `<div class="kunci"><span><i></i>Pemasukan</span><span><i class="motif"></i>Pengeluaran rumah tangga</span></div><ul class="duabatang">${daftar.map(x => `<li><b>${x.nama}</b><div class="b">${[['masuk', ''], ['keluar', 'motif']].map(([k, m]) => `<div><i class="${m}" style="width:${x[k] / maks * 70}%"></i><span class="angka">${x[k] ? ringkasRp(x[k]) : '0'}</span></div>`).join('')}</div></li>`).join('')}</ul>`;
}
function targetHtml(t, penuh) {
  const p = persen(t.saldo, t.jumlah), sampai = t.saldo >= t.jumlah;
  return `<div class="target"><div class="baris antara"><b>${e(t.nama)}</b><span class="lencana ${sampai || p >= 80 ? 'kuning' : ''}">${sampai ? ik('centang') + 'Tercapai' : p >= 80 ? 'Hampir, ' + p + '%' : p + '%'}</span></div>${batang(p)}<div class="baris antara"><span class="angka"><b>${rp(t.saldo)}</b> dari ${rp(t.jumlah)}</span>${penuh ? '' : `<small>${t.saldo < t.jumlah ? 'Kurang ' + rp(t.jumlah - t.saldo) : ''}</small>`}</div>
    ${penuh ? `<small>${t.tempat === 'bank' ? 'Disimpan di bank' : 'Disimpan di rumah'}${t.batas ? ' · sampai ' + namaTgl(t.batas) : ''}${sampai ? '' : ' · kurang ' + rp(t.jumlah - t.saldo)}</small>${saran(t) ? `<p class="info">${saran(t)}</p>` : ''}${sampai ? `<p class="info kuning">Selamat, Bu! Target ini sudah tercapai.</p>` : ''}<div class="baris"><button class="btn utama" data-a="setor:${t.id}">${ik('turun')}Setor</button><button class="btn" data-a="ambil:${t.id}" ${t.saldo > 0 ? '' : 'disabled'}>${ik('naik')}Ambil</button><button class="btn" data-a="target:${t.id}">${ik('pensil')}Ubah</button></div>` : ''}</div>`;
}
const lencanaStatus = s => !s ? `<span class="lencana">${ik('centang')}Terkirim</span>` : s === 'tunggu' ? `<span class="lencana kuning">${ik('awanmati')}Belum terkirim</span>` : `<span class="lencana merah">${ik('awas')}${e(s)}</span>`;
function tabelRiwayat(h) {
  return `<table class="riwayat"><thead><tr><th>Tanggal</th><th>Catatan</th><th>Jenis</th><th class="kanan">Jumlah</th><th>Status</th><th class="kanan">Tindakan</th></tr></thead><tbody>${h.map(x => `<tr><td>${namaTgl(x.tgl)}<span class="hphanya"> · ${JENIS[x.jenis][0]}</span></td><td><div class="baris" style="flex-wrap:nowrap"><span class="ikon ${x.jenis === 'modal' ? 'modal' : x.jenis === 'keluar' ? 'keluar' : ''}">${ik(x.ikon)}</span><span><b>${x.judul}</b>${x.ket ? `<br><small>${e(x.ket)}</small>` : ''}</span></div></td><td>${x.st ? `<span class="sempitsaja">${lencanaStatus(x.st)}</span>` : ''}<span class="jns">${JENIS[x.jenis][0]}</span></td><td class="kanan angka ${x.arah > 0 ? 'masukan' : 'keluaran'}">${x.arah > 0 ? '+' : x.arah < 0 ? '−' : ''}${rp(x.jml)}${x.bon ? '<br><small>Bon</small>' : ''}</td><td>${lencanaStatus(x.st)}</td><td class="kanan"><button class="btn kecilkan" data-a="buka:${x.t}:${x.id}" aria-label="Buka ${x.judul} ${rp(x.jml)}">${ik('pensil')}Buka</button></td></tr>`).join('')}</tbody></table>`;
}

// ── Halaman ─────────────────────────────────────────────────
const HAL = {
  beranda() {
    const uang = sisaUang(), r = ringkas(S.bulan), t = daftarTarget(), h = kejadian(), ada = semua('Catatan').some(c => c.jenis === 'saldo');
    const enam = [5, 4, 3, 2, 1, 0].map(n => { const b = geserBulan(S.bulan, -n); return { nama: BLP[+b.slice(5) - 1], ...ringkas(b) }; });
    return `<div class="kisi dua lebarkiri"><div class="kisi"><section class="kartu saldo"><small>Sisa uang keluarga saat ini</small><p class="besar angka">${rp(uang)}</p><small>${uang < 0 ? 'Uang keluar lebih besar dari yang tercatat masuk. Periksa lagi catatannya, ya.' : 'Uang di tangan, belum termasuk tabungan.'}</small>${G.laut}</section>
      ${ada ? '' : `<p class="info kuning">${ik('uang')}<span>Berapa uang yang Ibu pegang sekarang? <button class="tautan" data-a="saldoAwal">Isi uang awal</button></span></p>`}
      <div class="cepat"><button class="btn" data-a="catat:masuk">${ik('turun')}Uang masuk</button><button class="btn" data-a="catat:keluar">${ik('naik')}Uang keluar</button><button class="btn" data-a="catat:modal">${ik('perahu')}Modal melaut</button></div><section class="kartu motivasi">${G.celengan}<p>${e(motivasi())}</p></section></div>
      <div class="kisi"><section class="kartu"><div class="baris antara judul"><h2>Target tabungan</h2><button class="tautan" data-a="ke:tabungan">Lihat semua</button></div>${t.length ? t.slice(0, 2).map(x => targetHtml(x)).join('') : kosongHtml('celengan', 'Belum ada target. Mulai dari yang kecil, misalnya seragam sekolah.', `<button class="btn" data-a="target">Buat target</button>`)}</section></div></div>
      ${pilihBulan()}
      <div class="tiga">${kpi('turun', '', 'Pemasukan', rp(r.masuk))}${kpi('naik', 'keluar', 'Pengeluaran rumah tangga', rp(r.keluar), 'Belum termasuk modal melaut')}${kpi('perahu', 'modal', 'Hasil melaut bersih', rp(r.bersih), 'Setelah dikurangi modal')}</div>
      <div class="kisi dua"><section class="kartu"><h2>Uang keluar untuk apa saja?</h2>${bagiHtml(r)}</section><section class="kartu"><h2>Hasil melaut dikurangi modal</h2>${melautHtml(r)}</section>
      <section class="kartu penuh"><h2>Pemasukan dan pengeluaran 6 bulan</h2>${duaBatang(enam)}</section>
      <section class="kartu penuh"><div class="baris antara judul"><h2>Catatan terakhir</h2><button class="tautan" data-a="ke:riwayat">Lihat riwayat</button></div>${h.length ? tabelRiwayat(h.slice(0, 5)) : kosongHtml('perahu', 'Belum ada catatan. Tekan <b>Catat</b> untuk memulai.')}</section></div>`;
  },
  riwayat() {
    const f = S.saring, q = f.cari.toLowerCase().trim();
    const h = kejadian().filter(x => (!f.jenis || (f.jenis === 'periksa' ? x.st && x.st !== 'tunggu' : x.jenis === f.jenis)) && (!f.dari || x.tgl >= f.dari) && (!f.sampai || x.tgl <= f.sampai) && (!q || `${x.judul} ${x.ket || ''} ${JENIS[x.jenis][0]} ${x.jml} ${titik(x.jml)}`.toLowerCase().includes(q)));
    const tolak = S.antre.length - belum();
    return `<section class="kartu saring"><div class="tgl"><label>Cari catatan<input id="cari" type="search" value="${e(f.cari)}" placeholder="Contoh: solar, tongkol, 50.000" autocomplete="off"></label><label>Dari tanggal<input id="dari" type="date" value="${f.dari}" max="${hariIni()}"></label><label>Sampai tanggal<input id="sampai" type="date" value="${f.sampai}" max="${hariIni()}"></label></div>
      <div class="pil" role="group" aria-label="Jenis catatan">${[['', 'Semua'], ...(tolak ? [['periksa', 'Perlu diperbaiki']] : []), ...['masuk', 'keluar', 'modal', 'tabungan', 'utang'].map(k => [k, JENIS[k][0]])].map(([k, n]) => `<button data-a="jenis:${k}" aria-pressed="${f.jenis === k}">${n}</button>`).join('')}</div></section>
      <section class="kartu"><div class="baris antara judul"><h2>${h.length} catatan</h2>${q || f.jenis || f.dari || f.sampai ? `<button class="tautan" data-a="bersihSaring">Hapus saringan</button>` : ''}</div>${h.length ? tabelRiwayat(h.slice(0, f.batas)) : kosongHtml('perahu', 'Tidak ada catatan yang cocok.')}${h.length > f.batas ? `<button class="btn lebar" data-a="lagi">Tampilkan lebih banyak</button>` : ''}</section>`;
  },
  tabungan() {
    const t = daftarTarget();
    return `<section class="kartu saldo"><small>Total tabungan keluarga</small><p class="besar angka">${rp(jumlah(t, x => x.saldo))}</p><small>${t.length} target tabungan</small>${G.laut}</section><button class="btn utama" data-a="target">${ik('tambah')}Tambah target baru</button>
      ${t.length ? `<div class="kisi dua">${t.map(x => `<section class="kartu">${targetHtml(x, 1)}</section>`).join('')}</div>` : `<section class="kartu">${kosongHtml('celengan', 'Apa yang ingin Ibu capai? Buat target pertama, lalu setor sedikit demi sedikit.')}</section>`}`;
  },
  utang() {
    const u = semua('Utang').map(x => ({ ...x, sisa: sisaUtang(x) })).sort((a, b) => (a.sisa > 0) === (b.sisa > 0) ? ((a.jatuh_tempo || '9') < (b.jatuh_tempo || '9') ? -1 : 1) : a.sisa > 0 ? -1 : 1), aktif = u.filter(x => x.sisa > 0);
    return `<section class="kartu saldo"><small>Sisa utang yang belum dibayar</small><p class="besar angka">${rp(jumlah(aktif, x => x.sisa))}</p><small>${aktif.length ? aktif.length + ' utang belum lunas' : 'Tidak ada utang. Alhamdulillah.'}</small>${G.laut}</section><div class="baris"><button class="btn utama" data-a="utangBaru">${ik('tambah')}Catat pinjaman uang</button><button class="btn" data-a="catat:keluar:utang">${ik('toko')}Catat bon belanja</button></div>
      <div class="kisi dua">${u.map(x => { const p = persen(x.jumlah - x.sisa, x.jumlah), lewat = x.sisa > 0 && x.jatuh_tempo && x.jatuh_tempo < hariIni(); return `<section class="kartu"><div class="baris antara"><div><b>${e(x.pemberi)}</b><br><small>${x.jenis === 'uang' ? 'Pinjaman uang' : 'Bon belanja'}${x.keterangan ? ' · ' + e(x.keterangan) : ''}</small></div><span class="lencana ${x.sisa <= 0 ? '' : lewat ? 'merah' : 'kuning'}">${x.sisa <= 0 ? ik('centang') + 'Lunas' : lewat ? 'Lewat tempo' : 'Belum lunas'}</span></div>${batang(p)}<div class="baris antara"><span>Sisa <b class="angka">${rp(x.sisa)}</b> dari ${rp(x.jumlah)}</span></div><small>${namaTgl(x.tanggal)}${x.jatuh_tempo ? ' · dibayar sebelum ' + namaTgl(x.jatuh_tempo) : ''}</small><div class="baris">${x.sisa > 0 ? `<button class="btn utama" data-a="bayar:${x.id}">${ik('uang')}Bayar</button>` : ''}<button class="btn" data-a="ubahUtang:${x.id}">${ik('pensil')}Ubah</button></div></section>`; }).join('')}</div>`;
  },
  laporan() {
    const r = ringkas(S.tahun), bl = BLP.map((n, i) => ({ nama: n, i, ...ringkas(`${S.tahun}-${dua(i + 1)}`) })).filter((x, i, a) => `${S.tahun}-${dua(x.i + 1)}` <= hariIni().slice(0, 7) && a.slice(0, i + 1).some(y => y.masuk || y.keluar)), t = daftarTarget();
    return `<div class="hanyacetak"><h1>Laporan keuangan keluarga ${S.tahun}</h1><p>${e(S.user.nama)}, ${e(S.user.kelompok)}. Dicetak ${namaTgl(hariIni()) === 'Hari ini' ? `${+hariIni().slice(8)} ${BLN[+hariIni().slice(5, 7) - 1]} ${hariIni().slice(0, 4)}` : ''}.</p></div>
      <div class="bulan"><button class="btn" data-a="tahun:-1" aria-label="Tahun sebelumnya">${ik('kiri')}</button><h2>Tahun ${S.tahun}</h2><button class="btn" data-a="tahun:1" aria-label="Tahun berikutnya" ${S.tahun >= hariIni().slice(0, 4) ? 'disabled' : ''}>${ik('kanan')}</button></div>
      <div class="tiga">${kpi('turun', '', 'Pemasukan', rp(r.masuk))}${kpi('naik', 'keluar', 'Pengeluaran rumah tangga', rp(r.keluar), 'Belum termasuk modal melaut')}${kpi('perahu', 'modal', 'Hasil melaut bersih', rp(r.bersih))}${kpi('celengan', '', 'Uang ditabung', rp(r.setor), 'Setoran dikurangi pengambilan')}</div>
      <div class="kisi dua"><section class="kartu penuh"><h2>Pemasukan dan pengeluaran per bulan</h2>${bl.length ? duaBatang(bl) : kosongHtml('perahu', 'Belum ada catatan di tahun ini.')}</section><section class="kartu"><h2>Uang keluar untuk apa saja?</h2>${bagiHtml(r)}</section><section class="kartu"><h2>Hasil melaut dikurangi modal</h2>${melautHtml(r)}</section>${t.length ? `<section class="kartu penuh"><h2>Target tabungan</h2>${t.map(x => targetHtml(x)).join('')}</section>` : ''}</div>${window.KK_CONTOH ? '' : `<button class="btn utama" data-a="cetak">${ik('cetak')}Cetak atau simpan PDF</button>`}`;
  },
  lainnya() {
    const m = MENU[S.user.peran].filter(x => x[3] === 2);
    return `<section class="kartu"><ul class="daftarmenu">${m.map(x => `<li><button data-a="ke:${x[0]}">${ik(x[2])}${x[1]}${ik('kanan')}</button></li>`).join('')}</ul></section>`;
  },
  profil() {
    const u = S.user, gelap = document.documentElement.dataset.theme === 'dark', adm = u.peran === 'admin';
    return `<section class="kartu"><div class="baris"><span class="ikon">${ik(adm ? 'perisai' : 'ibu')}</span><div><h2>${e(u.nama)}</h2><small>${{ anggota: 'Anggota', pengurus: 'Pengurus', admin: 'Admin' }[u.peran]}${u.kelompok ? ' · ' + e(u.kelompok) : ''}</small></div></div><p>Nomor HP: <b>+${e(u.no_hp)}</b><br>Email: <b>${e(u.email || 'belum diisi')}</b></p></section>
      ${adm ? `<section class="kartu"><h2>Nama lembaga</h2><form data-f="lembaga" class="tumpuk"><label>Nama yang tampil di aplikasi<input name="nama" maxlength="80" value="${e(S.adm && S.adm.lembaga)}"></label><p class="galat"></p><button class="btn utama">Simpan</button></form></section>` : ''}
      <section class="kartu"><ul class="daftarmenu">${adm ? '' : `<li><button data-a="saldoAwal">${ik('uang')}Ubah uang awal${ik('kanan')}</button></li>`}<li><button data-a="gelap" aria-pressed="${gelap}">${ik('bulan')}Mode gelap: ${gelap ? 'menyala' : 'mati'}</button></li><li><button data-a="muatUlang">${ik('awan')}Perbarui data dari server${ik('kanan')}</button></li><li><button data-a="sandi">${ik('kunci')}Ganti kata sandi${ik('kanan')}</button></li><li><button data-a="privasi">${ik('perisai')}Penjelasan privasi${ik('kanan')}</button></li>${S.adm && S.adm.kelompok.some(k => k.contoh) ? `<li><button data-a="hapusContoh">${ik('hapus')}Hapus data contoh${ik('kanan')}</button></li>` : ''}<li><button data-a="keluar">${ik('pintu')}Keluar dari aplikasi${ik('kanan')}</button></li></ul></section>`;
  },
  // Pengurus: tidak ada rupiah per anggota, karena server memang tidak mengirimnya
  kelompok() {
    const k = S.kel; if (!k) return `<p class="muat">${online() ? 'Memuat dasbor kelompok…' : 'Dasbor kelompok perlu sinyal saat pertama dibuka.'}</p>`;
    const maks = Math.max(1, ...k.tren.map(x => x.total || 0)), ada = k.tren.filter(x => x.total !== null), naik = ada.length > 1 ? ada[ada.length - 1].total - ada[ada.length - 2].total : 0;
    return `<div class="kisi dua lebarkiri"><section class="kartu saldo"><small>Total tabungan kelompok</small><p class="besar angka">${k.total === null ? 'Belum ditampilkan' : rp(k.total)}</p><small>${k.total === null ? 'Muncul setelah ada 5 penabung, supaya tabungan pribadi tidak bisa ditebak.' : naik > 0 ? `Bertambah ${rp(naik)} bulan ini` : naik < 0 ? `Berkurang ${rp(-naik)} bulan ini` : 'Belum berubah bulan ini'}</small>${G.laut}</section>
      <div class="kisi">${kpi('celengan', '', 'Capaian target kelompok', k.persen + '%')}${kpi('kelompok', '', 'Anggota yang menabung', `${k.penabung} dari ${k.anggota.length}`)}</div></div>
      ${k.menunggu.length ? `<section class="kartu"><div class="baris antara judul"><h2>Menunggu persetujuan</h2><span class="lencana kuning">${k.menunggu.length} orang</span></div>${k.menunggu.map(p => `<div class="baris antara"><div><b>${e(p.nama)}</b><br><small>+${e(p.no_hp)} · daftar ${namaTgl(tglIso(new Date(p.waktu))).toLowerCase()}</small></div><div class="baris"><button class="btn" data-a="setuju:${p.id}:0">Tolak</button><button class="btn utama" data-a="setuju:${p.id}:1">Setujui</button></div></div>`).join('')}</section>` : ''}
      <div class="kisi dua"><section class="kartu"><h2>Perkembangan tabungan</h2><div class="kolom">${k.tren.map(x => `<div><div class="k"><b>${x.total === null ? '–' : ringkasRp(x.total)}</b><i class="${x.total === null ? 'kosong' : ''}" style="${x.total === null ? '' : `height:${x.total / maks * 118}px`}"></i></div>${BLP[+x.bulan.slice(5) - 1]}</div>`).join('')}</div><small>Jumlah tabungan kelompok di akhir setiap bulan, dalam rupiah.</small></section>
      <section class="kartu"><h2>Ajak anggota baru</h2><p>Minta mereka mendaftar dengan kode ini:</p><p class="sandi">${e(k.kode)}</p><small>Pendaftar baru muncul di halaman ini untuk disetujui.</small></section></div>
      <section class="kartu"><div class="baris antara judul"><h2>Capaian setiap anggota</h2><span class="lencana">${ik('perisai')}Rupiah pribadi tidak ditampilkan</span></div><ul class="bagi dua kisi">${k.anggota.map(p => `<li><div class="baris antara"><b>${e(p.nama)}</b><span>${p.persen === null ? '<small>Belum punya target</small>' : `<b>${p.persen}%</b>`}</span></div>${batang(p.persen || 0)}</li>`).join('')}</ul><small>Urut nama, bukan peringkat. Persentase dihitung dari semua target milik anggota.</small></section>`;
  },
  ringkasan() {
    const a = S.adm; if (!a) return `<p class="muat">Memuat data semua kelompok…</p>`;
    const k = a.kelompok.filter(x => x.status === 'aktif').slice().sort((x, y) => S.urut === 'nama' ? x.nama.localeCompare(y.nama) : S.urut === 'total' ? (y.total || 0) - (x.total || 0) : y.persen - x.persen), org = jumlah(k, x => x.jumlah), pnb = jumlah(k, x => x.penabung);
    const tunggu = a.pengguna.filter(p => p.status === 'menunggu').length, rendah = k.filter(x => x.persen < 50);
    return `<div class="tiga">${kpi('perahu', '', 'Kelompok aktif', k.length)}${kpi('kelompok', '', 'Anggota aktif', org, tunggu ? tunggu + ' menunggu persetujuan' : '')}${kpi('celengan', '', 'Total tabungan', rp(jumlah(k, x => x.total || 0)), k.some(x => x.total === null) ? 'Kelompok dengan penabung kurang dari 5 tidak dihitung' : '')}${kpi('grafik', 'modal', 'Anggota yang menabung', `${persen(pnb, org)}%`, `${pnb} dari ${org} orang`)}</div>
      ${rendah.length ? `<p class="info kuning">${ik('awas')}<span><b>Perlu pendampingan:</b> ${rendah.map(x => e(x.nama)).join(', ')}. Capaian targetnya di bawah 50%.</span></p>` : ''}
      <section class="kartu"><div class="baris antara judul"><h2>Perbandingan capaian kelompok</h2><label class="baris">Urutkan<select id="urut" style="width:auto"><option value="persen" ${S.urut === 'persen' ? 'selected' : ''}>Capaian tertinggi</option><option value="total" ${S.urut === 'total' ? 'selected' : ''}>Tabungan terbesar</option><option value="nama" ${S.urut === 'nama' ? 'selected' : ''}>Nama kelompok</option></select></label></div><small>Persentase dibandingkan dengan target masing-masing kelompok, jadi adil untuk kelompok besar maupun kecil.</small>
      <ul class="bagi">${k.map(x => `<li><div class="baris antara"><span><b>${e(x.nama)}</b> <small>${e(x.desa)}</small></span><b>${x.persen}%</b></div>${batang(x.persen, x.persen < 50)}<div class="baris antara"><small>${x.penabung} dari ${x.jumlah} anggota menabung</small><small class="angka">${x.total === null ? 'Total belum ditampilkan' : rp(x.total)}</small></div></li>`).join('') || kosongHtml('perahu', 'Belum ada kelompok.')}</ul><div class="kunci"><span><i></i>50% atau lebih</span><span><i class="motif"></i>Di bawah 50%</span></div></section>`;
  },
  akelompok() {
    const a = S.adm; if (!a) return `<p class="muat">Memuat…</p>`;
    return `<button class="btn utama" data-a="aKelompok">${ik('tambah')}Tambah kelompok</button><div class="kisi dua">${a.kelompok.map(k => `<section class="kartu"><div class="baris antara"><div><h2>${e(k.nama)}</h2><small>${e(k.desa)}</small></div><span>${k.contoh ? '<span class="lencana kuning">Contoh</span> ' : ''}${k.status === 'aktif' ? '<span class="lencana">Aktif</span>' : '<span class="lencana abu">Nonaktif</span>'}</span></div><p>Pengurus: <b>${e(k.pengurus.join(', ')) || 'belum ditunjuk'}</b><br>Anggota aktif: <b>${k.jumlah}</b><br>Kode daftar: <b>${e(k.kode)}</b></p><div class="baris"><button class="btn" data-a="aKelompok:${k.id}">${ik('pensil')}Ubah</button><button class="btn" data-a="lihatOrang:${k.id}">${ik('kelompok')}Lihat anggota</button></div></section>`).join('')}</div>`;
  },
  pengguna() {
    const a = S.adm; if (!a) return `<p class="muat">Memuat…</p>`;
    const q = S.cariOrang.toLowerCase(), nk = Object.fromEntries(a.kelompok.map(k => [k.id, k.nama])), o = a.pengguna.filter(p => (!S.kelOrang || p.kelompok_id === S.kelOrang) && (!q || (p.nama + p.no_hp).toLowerCase().includes(q))).sort((x, y) => (y.status === 'menunggu') - (x.status === 'menunggu') || x.nama.localeCompare(y.nama)), tampil = o.slice(0, S.saring.batas);
    return `<button class="btn utama" data-a="akunBaru">${ik('tambah')}Buat akun</button><section class="kartu saring"><div class="tgl" style="grid-template-columns:1fr"><label>Cari nama atau nomor HP<input id="cariOrang" type="search" value="${e(S.cariOrang)}" autocomplete="off"></label><label>Kelompok<select id="kelOrang"><option value="">Semua kelompok</option>${a.kelompok.map(k => `<option value="${k.id}" ${S.kelOrang === k.id ? 'selected' : ''}>${e(k.nama)}</option>`).join('')}</select></label></div></section>
      <section class="kartu"><h2>${o.length} pengguna</h2><table class="orang"><thead><tr><th>Nama</th><th>Kelompok</th><th>Peran</th><th>Status</th><th class="kanan">Tindakan</th></tr></thead><tbody>${tampil.map(p => `<tr><td><b>${e(p.nama)}</b><br><small>+${e(p.no_hp)}</small></td><td>${e(nk[p.kelompok_id] || 'Lembaga')}</td><td>${{ anggota: 'Anggota', pengurus: 'Pengurus', admin: 'Admin' }[p.peran]}</td><td><span class="lencana ${p.status === 'aktif' ? '' : p.status === 'menunggu' ? 'kuning' : 'abu'}">${{ aktif: 'Aktif', menunggu: 'Menunggu', nonaktif: 'Nonaktif' }[p.status]}</span></td><td class="kanan">${p.id === S.user.id ? '<small>Akun Anda</small>' : `<button class="btn kecilkan" data-a="akun:${p.id}">${ik('pensil')}Ubah</button>`}</td></tr>`).join('')}</tbody></table>${o.length > tampil.length ? `<button class="btn lebar" data-a="lagi">Tampilkan lebih banyak</button>` : ''}</section>`;
  },
  amotivasi() {
    const a = S.adm, n = { umum: 'Hari biasa', hampir: 'Target hampir tercapai', tercapai: 'Target tercapai', lama: 'Beberapa hari belum mencatat' }; if (!a) return `<p class="muat">Memuat…</p>`;
    return `<button class="btn utama" data-a="motiv">${ik('tambah')}Tambah kata motivasi</button><div class="kisi dua">${a.motivasi.map(m => `<section class="kartu"><p><b>“${e(m.teks)}”</b></p><div class="baris antara"><span><span class="lencana">${n[m.situasi] || ''}</span> ${m.status === 'arsip' ? '<span class="lencana abu">Diarsipkan</span>' : ''}</span><button class="btn kecilkan" data-a="motiv:${m.id}">${ik('pensil')}Ubah</button></div></section>`).join('')}</div>`;
  }
};

// ── Halaman masuk ───────────────────────────────────────────
let gerbang = 'masuk';
const PRIVASI = `<ul class="tumpuk"><li><b>Catatan Ibu milik Ibu.</b> Pengurus dan admin tidak bisa melihat pemasukan, pengeluaran, utang, atau rupiah tabungan Ibu di aplikasi.</li><li><b>Pengurus melihat persentase</b> capaian target Ibu dan jumlah tabungan seluruh kelompok.</li><li><b>Data disimpan di Google Sheets milik lembaga pendamping.</b> Petugas yang memegang akun Google lembaga secara teknis bisa membuka data itu. Tanyakan kepada lembaga siapa petugasnya.</li><li><b>Data juga disimpan di HP ini</b> supaya bisa dibuka tanpa sinyal. Tekan Keluar sebelum meminjamkan atau menjual HP.</li></ul>`;
const LIHAT = '<label class="centang"><input type="checkbox" data-lihat><span>Tampilkan kata sandi</span></label>';
function halGerbang() {
  const hp = '<label>Nomor HP<input name="no_hp" id="hp" type="tel" inputmode="tel" autocomplete="username" placeholder="0812 3456 7890" required></label>', sandi = (n, l, a) => `<label>${l}<input name="${n}" type="password" autocomplete="${a}" minlength="${a === 'new-password' ? 8 : 1}" required></label>${n === 'lama' ? '' : LIHAT}`, galat = '<p class="galat" role="alert"></p>';
  const isi = S.user && S.user.wajib_ganti ? `<form class="kartu" data-f="gantiSandi"><h1>Buat kata sandi baru</h1><p>Demi keamanan, ganti kata sandi sementara dengan milik Ibu sendiri.</p>${sandi('lama', 'Kata sandi sementara', 'current-password')}${sandi('baru', 'Kata sandi baru, minimal 8 huruf atau angka', 'new-password')}${galat}<button class="btn utama">Simpan</button></form>`
    : gerbang === 'daftar' ? `<form class="kartu" data-f="daftar"><h1>Daftar anggota baru</h1><label>Nama<input name="nama" autocomplete="name" maxlength="60" required></label>${hp}<label>Email<input name="email" type="email" autocomplete="email" required></label><label>Kode kelompok dari pengurus<input name="kode" maxlength="6" autocapitalize="characters" autocomplete="off" required></label>${sandi('sandi', 'Kata sandi, minimal 8 huruf atau angka', 'new-password')}<div class="info">${PRIVASI}</div><label class="centang"><input type="checkbox" name="setuju" required><span>Saya sudah membaca dan setuju.</span></label>${galat}<button class="btn utama">Daftar</button><button type="button" class="tautan" data-a="gerbang:masuk">Sudah punya akun? Masuk</button></form>`
    : gerbang === 'lupa' ? `<form class="kartu" data-f="lupa"><h1>Lupa kata sandi</h1><p>Kami kirim kode 6 angka ke email Ibu.</p>${hp}${galat}<button class="btn utama">Kirim kode</button><button type="button" class="tautan" data-a="gerbang:masuk">Kembali</button></form>`
    : gerbang === 'kode' ? `<form class="kartu" data-f="kode"><h1>Masukkan kode</h1><p>Buka email Ibu, lalu salin 6 angkanya ke sini.</p>${hp}<label>Kode dari email<input name="kode" inputmode="numeric" maxlength="6" autocomplete="one-time-code" required></label>${sandi('baru', 'Kata sandi baru, minimal 8 huruf atau angka', 'new-password')}${galat}<button class="btn utama">Simpan kata sandi</button><button type="button" class="tautan" data-a="gerbang:masuk">Kembali</button></form>`
    : `<form class="kartu" data-f="masuk"><div><h1>Keuangan Keluargaku</h1><p>Catat uang keluarga dan tabungan Ibu dengan mudah.</p></div>${hp}${sandi('sandi', 'Kata sandi', 'current-password')}${galat}<button class="btn utama">Masuk</button><div class="baris antara"><button type="button" class="tautan" data-a="gerbang:daftar">Daftar anggota baru</button><button type="button" class="tautan" data-a="gerbang:lupa">Lupa kata sandi</button></div></form>`;
  return `<main class="gerbang">${G.pantai}${isi}</main>`;
}
function setelahMasuk(d) {
  S.token = d.token; S.user = d.user; S.sesiHabis = false;
  muatHp(d.user); terimaAwal(d.awal); simpanSesi();
  S.hal = { anggota: 'beranda', pengurus: 'kelompok', admin: 'ringkasan' }[d.user.peran];
  gambar(); segarkan(); jadwalKirim(800);
}

// ── Dialog dan formulir ─────────────────────────────────────
const dlg = () => $('#dialog');
function buka(judul, isi, f) {
  const d = dlg();
  d.innerHTML = `<${f ? `form data-f="${f}" novalidate` : 'div class="badan"'}><div class="atas"><h2 id="judulDialog">${judul}</h2><button type="button" class="btn" data-a="tutup" aria-label="Tutup">${ik('tutup')}</button></div>${isi}</${f ? 'form' : 'div'}>`;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
const tutup = () => { if (dlg().open) dlg().close(); };
const inUang = (v, label = 'Jumlah uang') => `<label>${label}<span class="uang"><span>Rp</span><input name="jumlah" data-uang inputmode="numeric" autocomplete="off" placeholder="0" value="${v ? titik(v) : ''}"></span></label><div class="tambahuang" aria-label="Tambah cepat">${[5, 10, 50, 100].map(n => `<button type="button" data-a="plus:${n * 1000}">+${n} rb</button>`).join('')}</div>`;
const inTgl = (n, label, v, nanti) => `<label>${label}<input type="date" name="${n}" value="${v || ''}" ${nanti ? '' : `max="${hariIni()}"`}></label>`;
const inKet = v => `<label>Keterangan, boleh kosong<input name="keterangan" maxlength="200" value="${e(v)}" placeholder="Contoh: tongkol 12 kg"></label>`;
const aksi = (teks, hapus) => `<p class="galat" role="alert"></p><div class="aksi"><button class="btn utama lebar">${teks}</button>${hapus ? `<button type="button" class="btn bahaya lebar" data-a="${hapus}">${ik('hapus')}Hapus catatan</button>` : ''}</div>`;
let F = {}; // keadaan formulir yang sedang dibuka

function formCatat(jenis, rec, cara) {
  const u = rec && rec.utang_id ? S.d.Utang[rec.utang_id] : null;
  F = { rec, jenis: rec ? rec.jenis : jenis || 'keluar', kategori: rec ? rec.kategori : '', cara: rec ? rec.cara_bayar : cara || 'tunai' };
  const st = rec && S.antre.find(a => a.tolak && (a.id === rec.id || a.id === rec.utang_id));
  buka(rec ? 'Perbaiki catatan' : cara === 'utang' ? 'Catat bon belanja' : 'Catat uang', `${st ? `<p class="info merah">${ik('awas')}${e(st.tolak)}</p>` : ''}<div class="tab" role="radiogroup" aria-label="Jenis catatan" id="tabJenis"></div><div><span class="label" style="margin-bottom:6px" id="lblKat">Untuk apa?</span><div class="ubin" role="radiogroup" aria-labelledby="lblKat" id="ubinKat"></div></div>${inUang(rec && rec.jumlah)}${inTgl('tanggal', 'Tanggal', rec ? rec.tanggal : hariIni())}<div id="caraBayar"><label class="centang"><input type="checkbox" name="bon" ${F.cara === 'utang' ? 'checked' : ''}><span><b>Belum dibayar (bon)</b><br><small>Dicatat juga sebagai utang. Sisa uang tidak berkurang sampai dibayar.</small></span></label><div class="tumpuk" id="isiBon" style="margin-top:12px"><label>Bon di mana?<input name="pemberi" maxlength="60" value="${e(u && u.pemberi)}" placeholder="Contoh: Warung Bu Ida"></label>${inTgl('jatuh_tempo', 'Dibayar sebelum, boleh kosong', u && u.jatuh_tempo, 1)}</div></div>${inKet(rec && rec.keterangan)}${aksi(rec ? 'Simpan perbaikan' : 'Simpan', rec && `hapus:Catatan:${rec.id}`)}`, 'catat');
  isiCatat();
}
function isiCatat() {
  $('#tabJenis').innerHTML = ['masuk', 'keluar', 'modal'].map(j => `<button type="button" role="radio" aria-checked="${F.jenis === j}" data-a="fJenis:${j}">${ik(JENIS[j][1])}${{ masuk: 'Uang masuk', keluar: 'Uang keluar', modal: 'Modal melaut' }[j]}</button>`).join('');
  $('#lblKat').textContent = F.jenis === 'masuk' ? 'Dari mana?' : 'Untuk apa?';
  $('#ubinKat').innerHTML = Object.entries(KAT[F.jenis]).map(([k, [n, i]]) => `<button type="button" role="radio" aria-checked="${F.kategori === k}" data-a="fKat:${k}">${ik(i)}${n}</button>`).join('');
  $('#caraBayar').hidden = F.jenis === 'masuk'; $('#isiBon').hidden = !dlg().querySelector('[name=bon]').checked;
}
function formSaldo() {
  const r = semua('Catatan').find(c => c.jenis === 'saldo'); F = { rec: r };
  buka('Uang awal', `<p>Tulis uang yang Ibu pegang saat mulai mencatat. Cukup diisi sekali.</p>${inUang(r && r.jumlah)}${inTgl('tanggal', 'Sejak tanggal', r ? r.tanggal : hariIni())}${aksi('Simpan', r && `hapus:Catatan:${r.id}`)}`, 'saldo');
}
function formTarget(id) {
  const t = S.d.Target[id]; F = { rec: t, tempat: t ? t.tempat : 'rumah' };
  buka(t ? 'Ubah target' : 'Target tabungan baru', `<label>Menabung untuk apa?<input name="nama" maxlength="60" value="${e(t && t.nama)}" placeholder="Contoh: Sekolah anak"></label>${inUang(t && t.jumlah, 'Jumlah yang ingin dicapai')}${inTgl('batas', 'Ingin tercapai tanggal, boleh kosong', t && t.batas, 1)}<label>Uangnya disimpan di mana?<select name="tempat"><option value="rumah">Di rumah atau celengan</option><option value="bank" ${F.tempat === 'bank' ? 'selected' : ''}>Di bank</option></select></label>${aksi('Simpan target', t && `hapus:Target:${t.id}`)}`, 'target');
}
function formMutasi(tid, jenis, rec) {
  const t = S.d.Target[tid]; F = { tid, jenis, rec }; const saldo = saldoTarget(tid);
  buka(`${jenis === 'setor' ? 'Setor ke' : 'Ambil dari'} ${e(t.nama)}`, `<p class="info">Tabungan sekarang <b class="angka">${rp(saldo)}</b> dari ${rp(t.jumlah)}.</p>${inUang(rec && rec.jumlah)}${inTgl('tanggal', 'Tanggal', rec ? rec.tanggal : hariIni())}${aksi(rec ? 'Simpan perbaikan' : jenis === 'setor' ? 'Simpan setoran' : 'Simpan pengambilan', rec && `hapus:Mutasi:${rec.id}`)}`, 'mutasi');
}
function formUtang(id) {
  const u = S.d.Utang[id]; F = { rec: u };
  if (u && u.jenis === 'barang') { const c = semua('Catatan').find(x => x.utang_id === id); if (c) return formCatat('', c); }
  buka(u ? 'Ubah pinjaman' : 'Catat pinjaman uang', `<label>Pinjam dari siapa?<input name="pemberi" maxlength="60" value="${e(u && u.pemberi)}" placeholder="Contoh: Haji Mansur"></label>${inUang(u && u.jumlah, 'Jumlah pinjaman')}${inTgl('tanggal', 'Tanggal pinjam', u ? u.tanggal : hariIni())}${inTgl('jatuh_tempo', 'Dibayar sebelum, boleh kosong', u && u.jatuh_tempo, 1)}${inKet(u && u.keterangan)}${aksi('Simpan', u && `hapus:Utang:${u.id}`)}`, 'utang');
}
function formBayar(uid, rec) {
  const u = S.d.Utang[uid]; F = { uid, rec };
  buka('Bayar utang ' + e(u.pemberi), `<p class="info">Sisa utang <b class="angka">${rp(sisaUtang(u))}</b>.</p>${inUang(rec && rec.jumlah, 'Jumlah dibayar')}${rec ? '' : `<button type="button" class="btn" data-a="isiUang:${sisaUtang(u)}">Bayar semua sisanya</button>`}${inTgl('tanggal', 'Tanggal bayar', rec ? rec.tanggal : hariIni())}${aksi('Simpan pembayaran', rec && `hapus:Bayar:${rec.id}`)}`, 'bayar');
}
const opsiKel = v => (S.adm ? S.adm.kelompok : []).filter(k => k.status === 'aktif' || k.id === v).map(k => `<option value="${k.id}" ${k.id === v ? 'selected' : ''}>${e(k.nama)}</option>`).join('');
const opsi = (o, v) => Object.entries(o).map(([k, n]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${n}</option>`).join('');
function bukaSandi(r) { buka('Kata sandi sementara', `<p>Berikan kepada <b>${e(r.nama)}</b>. Kata sandi ini hanya ditampilkan sekali dan harus diganti saat pertama masuk.</p><p class="sandi">${e(r.sandi)}</p><button class="btn utama" data-a="tutup">Sudah saya catat</button>`); }
function bukaMasukLagi() { buka('Masuk lagi', `<p>Waktu masuk sudah habis. ${S.antre.length ? `<b>${S.antre.length} catatan</b> tetap aman di HP dan akan dikirim setelah Ibu masuk.` : ''}</p><input name="no_hp" type="hidden" value="${e(S.user.no_hp)}"><label>Kata sandi<input name="sandi" type="password" autocomplete="current-password"></label>${LIHAT}${aksi('Masuk')}`, 'masuk'); }
function tanya(judul, teks, tombol, f) { F.tanya = f; buka(judul, `<p>${teks}</p><div class="aksi"><button class="btn bahaya lebar" data-a="ya">${tombol}</button><button class="btn lebar" data-a="tutup">Batal</button></div>`); }

let jamPesan;
function pesan(teks, salah, urung) {
  const p = $('#pesan'); p.innerHTML = `<div class="${salah ? 'salah' : ''}">${ik(salah ? 'awas' : 'centang')}<span>${e(teks)}</span>${urung ? '<button data-a="urung">Batalkan</button>' : ''}</div>`;
  // Di atas dialog yang terbuka, supaya tetap terlihat
  (dlg().open ? dlg() : document.body).appendChild(p);
  S.urung = urung; clearTimeout(jamPesan); jamPesan = setTimeout(() => { p.innerHTML = ''; }, salah ? 7000 : 5000);
}
const stop = t => { throw Object.assign(new Error(t), { isian: true }); };
const wajibTgl = (v, nanti) => { if (!v) stop('Tanggal belum diisi.'); if (!nanti && v > hariIni()) stop('Tanggal tidak boleh lewat dari hari ini.'); return v; };
const wajibUang = v => { const n = angka(v); if (!n) stop('Jumlah uang belum diisi.'); if (n > 1e11) stop('Jumlah uang terlalu besar.'); return n; };

const FORM = {
  catat(d) {
    if (!F.kategori) stop(F.jenis === 'masuk' ? 'Pilih dulu uangnya dari mana.' : 'Pilih dulu uangnya untuk apa.');
    const jml = wajibUang(d.jumlah), tgl = wajibTgl(d.tanggal), bon = F.jenis !== 'masuk' && d.bon === 'on', r = F.rec, uLama = r && r.utang_id ? S.d.Utang[r.utang_id] : null, kirimkan = [];
    let uid = '';
    if (bon) {
      if (!d.pemberi.trim()) stop('Tulis bon di mana.');
      if (uLama && terbayar(uLama.id) > jml) stop(`Bon ini sudah dibayar ${rp(terbayar(uLama.id))}. Jumlahnya tidak bisa lebih kecil dari itu.`);
      uid = uLama ? uLama.id : idBaru();
      kirimkan.push(['Utang', { ...(uLama || { id: uid }), dihapus: '', jenis: 'barang', pemberi: d.pemberi.trim(), jumlah: jml, tanggal: tgl, jatuh_tempo: d.jatuh_tempo, keterangan: d.keterangan.trim() }]);
    } else if (uLama) {
      if (terbayar(uLama.id)) stop('Bon ini sudah pernah dibayar. Hapus dulu pembayarannya di Riwayat.');
      kirimkan.push(['Utang', { ...uLama, dihapus: 'ya' }]);
    }
    const baru = { ...(r || { id: idBaru() }), jenis: F.jenis, kategori: F.kategori, jumlah: jml, tanggal: tgl, cara_bayar: bon ? 'utang' : 'tunai', utang_id: uid, keterangan: d.keterangan.trim() };
    kirimkan.push(['Catatan', baru]); tutup(); simpan(...kirimkan);
    pesan(`${r ? 'Diperbaiki' : 'Tersimpan'}: ${KAT[F.jenis][F.kategori][0]} ${rp(jml)}`, false, r ? null : () => hapusRec('Catatan', baru.id));
  },
  saldo(d) { const n = wajibUang(d.jumlah), t = wajibTgl(d.tanggal); tutup(); simpan(['Catatan', { ...(F.rec || { id: idBaru() }), jenis: 'saldo', kategori: 'saldo_awal', cara_bayar: 'tunai', utang_id: '', keterangan: '', jumlah: n, tanggal: t }]); pesan('Uang awal tersimpan: ' + rp(n)); },
  target(d) {
    if (!d.nama.trim()) stop('Tulis dulu menabung untuk apa.');
    const n = wajibUang(d.jumlah); tutup(); simpan(['Target', { ...(F.rec || { id: idBaru() }), nama: d.nama.trim(), jumlah: n, batas: d.batas, tempat: d.tempat }]); pesan('Target tersimpan: ' + d.nama.trim());
  },
  mutasi(d) {
    const n = wajibUang(d.jumlah), t = wajibTgl(d.tanggal), lama = F.rec ? (F.jenis === 'setor' ? F.rec.jumlah : -F.rec.jumlah) : 0, sebelum = saldoTarget(F.tid), akhir = sebelum - lama + (F.jenis === 'setor' ? n : -n), tg = S.d.Target[F.tid];
    if (akhir < 0) stop(F.jenis === 'setor' ? 'Jumlah ini membuat tabungan kurang dari yang sudah diambil.' : `Uang di tabungan ini hanya ${rp(sebelum - lama)}.`);
    const r = { ...(F.rec || { id: idBaru(), keterangan: '' }), target_id: F.tid, jenis: F.jenis, jumlah: n, tanggal: t }; tutup(); simpan(['Mutasi', r]);
    pesan(akhir >= tg.jumlah && sebelum < tg.jumlah ? `Selamat, Bu! Target ${tg.nama} tercapai.` : `${F.jenis === 'setor' ? 'Setoran' : 'Pengambilan'} tersimpan: ${rp(n)}`, false, F.rec ? null : () => hapusRec('Mutasi', r.id));
  },
  utang(d) {
    if (!d.pemberi.trim()) stop('Tulis pinjam dari siapa.');
    const n = wajibUang(d.jumlah), t = wajibTgl(d.tanggal); if (F.rec && terbayar(F.rec.id) > n) stop(`Pinjaman ini sudah dibayar ${rp(terbayar(F.rec.id))}. Jumlahnya tidak bisa lebih kecil dari itu.`);
    tutup(); simpan(['Utang', { ...(F.rec || { id: idBaru() }), jenis: 'uang', pemberi: d.pemberi.trim(), jumlah: n, tanggal: t, jatuh_tempo: d.jatuh_tempo, keterangan: d.keterangan.trim() }]); pesan('Pinjaman tersimpan: ' + rp(n));
  },
  bayar(d) {
    const n = wajibUang(d.jumlah), t = wajibTgl(d.tanggal), u = S.d.Utang[F.uid], sisa = sisaUtang(u) + (F.rec ? F.rec.jumlah : 0);
    if (n > sisa) stop(`Sisa utangnya hanya ${rp(sisa)}.`);
    const r = { ...(F.rec || { id: idBaru() }), utang_id: F.uid, jumlah: n, tanggal: t }; tutup(); simpan(['Bayar', r]); pesan(n === sisa ? 'Alhamdulillah, utang ini lunas!' : 'Pembayaran tersimpan: ' + rp(n), false, F.rec ? null : () => hapusRec('Bayar', r.id));
  },
  // Formulir di bawah ini perlu server, jadi menunggu jawabannya
  async masuk(d) {
    const uid = S.sesiHabis && S.user && S.user.id, r = await panggil('masuk', d); tutup();
    if (r.data.user.wajib_ganti) { S.token = r.data.token; S.user = r.data.user; S.sesiHabis = false; gerbang = 'ganti'; gambar(); return; }
    const hal = S.hal; setelahMasuk(r.data); if (uid === S.user.id) { S.hal = hal; gambar(); } pesan(r.message);
  },
  async daftar(d) { const r = await panggil('daftar', { ...d, setuju: d.setuju === 'on' }); gerbang = 'masuk'; gambar(); buka('Pendaftaran terkirim', `<div class="kosong2">${G.perahu}<p>Ibu akan bergabung dengan <b>${e(r.data.kelompok)}</b>. Setelah pengurus menyetujui, masuk dengan nomor HP dan kata sandi tadi.</p><button class="btn utama" data-a="tutup">Baik</button></div>`); },
  async lupa(d) { const r = await panggil('mintaKode', d); gerbang = 'kode'; gambar(); $('#hp').value = d.no_hp; pesan(r.message); },
  async kode(d) { const r = await panggil('resetSandi', d); gerbang = 'masuk'; gambar(); pesan(r.message); },
  async gantiSandi(d) { const r = await panggil('gantiSandi', d); tutup(); gerbang = 'masuk'; setelahMasuk(r.data); pesan(r.message); },
  async lembaga(d) { const r = await panggil('simpanLembaga', d); document.activeElement.blur(); await segarkan(); pesan(r.message); },
  async aKelompok(d) { const r = await panggil('simpanKelompok', { ...d, id: F.id }); tutup(); await segarkan(); pesan(r.message); },
  async akunBaru(d) { const r = await panggil('buatAkun', d); bukaSandi(r.data); segarkan(); },
  async akun(d) { const r = await panggil('ubahAkun', { ...d, id: F.id }); tutup(); await segarkan(); pesan(r.message); },
  async motiv(d) { const r = await panggil('simpanMotivasi', { ...d, id: F.id }); tutup(); await segarkan(); pesan(r.message); }
};

/** Menghapus satu catatan beserta catatan yang menempel padanya. */
function hapusRec(t, id) {
  const r = S.d[t][id], d = [[t, { ...r, dihapus: 'ya' }]];
  const ikut = (tb, k, v) => semua(tb).filter(x => x[k] === v).forEach(x => d.push([tb, { ...x, dihapus: 'ya' }]));
  if (t === 'Target') ikut('Mutasi', 'target_id', id);
  if (t === 'Utang') ikut('Bayar', 'utang_id', id);
  if (t === 'Catatan' && r.utang_id && S.d.Utang[r.utang_id]) { d.push(['Utang', { ...S.d.Utang[r.utang_id], dihapus: 'ya' }]); ikut('Bayar', 'utang_id', r.utang_id); }
  simpan(...d); pesan('Catatan dihapus.');
}

// ── Tindakan tombol ─────────────────────────────────────────
const A = {
  ke, catat: (j, c) => formCatat(j, null, c), tutup, saldoAwal: formSaldo, target: formTarget, setor: id => formMutasi(id, 'setor'), ambil: id => formMutasi(id, 'tarik'), utangBaru: () => formUtang(), ubahUtang: formUtang, bayar: id => formBayar(id),
  buka(t, id) { const r = S.d[t][id]; if (t === 'Catatan') r.jenis === 'saldo' ? formSaldo() : formCatat('', r); else if (t === 'Mutasi') formMutasi(r.target_id, r.jenis, r); else if (t === 'Utang') formUtang(id); else formBayar(r.utang_id, r); },
  fJenis(j) { F.jenis = j; F.kategori = ''; isiCatat(); }, fKat(k) { F.kategori = k; isiCatat(); const i = dlg().querySelector('[data-uang]'); if (!i.value) i.focus(); },
  plus(n) { const i = dlg().querySelector('[data-uang]'); i.value = titik(angka(i.value) + +n); }, isiUang(n) { dlg().querySelector('[data-uang]').value = titik(+n); },
  hapus(t, id) {
    const r = S.d[t][id], ik2 = t === 'Target' ? `Semua setoran target ini ikut terhapus, dan ${rp(saldoTarget(id))} kembali dihitung sebagai sisa uang.` : t === 'Utang' || r.utang_id && t === 'Catatan' ? 'Catatan utang dan pembayarannya ikut terhapus.' : `${rp(r.jumlah)} tidak akan dihitung lagi.`;
    if (t === 'Mutasi' && r.jenis === 'setor' && saldoTarget(r.target_id) < r.jumlah) return pesan('Setoran ini sudah dipakai untuk pengambilan, jadi belum bisa dihapus.', true);
    tanya('Hapus catatan ini?', ik2, 'Ya, hapus', () => { tutup(); hapusRec(t, id); });
  },
  ya() { const f = F.tanya; if (f) f(); }, urung() { const f = S.urung; $('#pesan').innerHTML = ''; if (f) f(); },
  bulan(n) { S.bulan = geserBulan(S.bulan, +n); gambar(); }, tahun(n) { S.tahun = String(+S.tahun + +n); gambar(); },
  jenis(j) { S.saring.jenis = j || ''; S.saring.batas = 40; gambar(); }, bersihSaring() { S.saring = { cari: '', jenis: '', dari: '', sampai: '', batas: 40 }; gambar(); }, lagi() { S.saring.batas += 60; gambar(); },
  cetak: () => window.print(),
  status() {
    const n = belum(), t = S.antre.length - n;
    buka('Status catatan', `${n ? `<p class="info kuning">${ik('awanmati')}<span><b>${n} catatan belum terkirim.</b> Catatan aman di HP ini dan terkirim sendiri saat aplikasi terbuka dan ada sinyal.</span></p>` : t ? '' : `<p class="info">${ik('centang')}Semua catatan sudah tersimpan di server.</p>`}${S.antre.filter(x => x.tolak).map(x => { const d = S.d[x.t][x.id] || {}; return `<div class="info merah"><div><b>${e(d.nama || d.pemberi || (KAT[d.jenis] && KAT[d.jenis][d.kategori] || [])[0] || { Mutasi: 'Tabungan', Bayar: 'Bayar utang' }[x.t] || 'Catatan')} ${rp(d.jumlah || 0)}</b><br>${e(x.tolak)}<div class="baris" style="margin-top:8px">${d.dihapus === 'ya' ? '' : `<button class="btn" data-a="perbaiki:${x.t}:${x.id}">Perbaiki</button>`}<button class="btn" data-a="buang:${x.t}:${x.id}">Batalkan perubahan</button></div></div></div>`; }).join('')}<p>Sinyal: <b>${online() ? 'ada' : 'tidak ada'}</b></p><small>Jangan hapus aplikasi atau data browser selama masih ada catatan yang belum terkirim.</small><button class="btn utama" data-a="kirimKini" ${n ? '' : 'disabled'}>${ik('kirim')}Kirim sekarang</button>`);
  },
  perbaiki(t, id) { if (t === 'Target') formTarget(id); else A.buka(t, id); },
  buang(t, id) {
    const r = S.d[t][id]; S.antre = S.antre.filter(x => !(x.t === t && x.id === id));
    if (r && +r.versi === 1) delete S.d[t][id]; // belum pernah ada di server
    S.rev = (S.rev || 0) + 1; simpanHp(); tutup(); gambar(); pesan('Perubahan dibatalkan.'); segarkan(true);
  }, kirimKini() { tutup(); kirim(true); }, masukLagi: bukaMasukLagi,
  gerbang(g) { const h = $('#hp') && $('#hp').value; gerbang = g; gambar(); if (h && $('#hp')) $('#hp').value = h; },
  gelap() { const g = document.documentElement.dataset.theme !== 'dark'; document.documentElement.dataset.theme = g ? 'dark' : 'light'; ls.set('tema', g ? 'dark' : 'light'); gambar(); },
  muatUlang: () => segarkan(true), privasi: () => buka('Penjelasan privasi', PRIVASI + '<button class="btn utama" data-a="tutup">Mengerti</button>'),
  sandi: () => buka('Ganti kata sandi', `<label>Kata sandi lama<input name="lama" type="password" autocomplete="current-password"></label><label>Kata sandi baru, minimal 8 huruf atau angka<input name="baru" type="password" autocomplete="new-password"></label>${LIHAT}${aksi('Simpan')}`, 'gantiSandi'),
  keluar() {
    const n = S.antre.length;
    tanya('Keluar dari aplikasi?', n ? `<b>${n} catatan belum terkirim dan akan hilang.</b> Sebaiknya cari sinyal dan tekan Kirim sekarang dulu.` : 'Data di HP ini dihapus. Catatan Ibu tetap aman di server, tetapi perlu sinyal untuk masuk lagi.', n ? 'Keluar dan buang catatan itu' : 'Ya, keluar', () => {
      panggil('keluar').catch(() => {}); ls.del('data_' + S.user.id); ls.del('sesi'); tutup();
      Object.assign(S, { token: '', user: null, d: kosong(), antre: [], meta: {}, kel: null, adm: null, sesiHabis: false }); gerbang = 'masuk'; gambar();
    });
  },
  async setuju(id, ya) {
    const p = S.kel.menunggu.find(x => x.id === id);
    const jalan = async () => { tutup(); S.kel.menunggu = S.kel.menunggu.filter(x => x.id !== id); gambar(); try { const r = await panggil('setujuiAnggota', { id, setuju: ya === '1' }); pesan(r.message); } catch (g) { pesan(g.message, true); } segarkan(); };
    if (!online()) return pesan('Perlu sinyal untuk menyetujui anggota.', true);
    if (ya === '1') jalan(); else tanya('Tolak pendaftaran?', `${e(p.nama)} tidak akan bisa masuk ke kelompok ini.`, 'Ya, tolak', jalan);
  },
  lihatOrang(id) { S.kelOrang = id; S.cariOrang = ''; ke('pengguna'); },
  aKelompok(id) { const k = S.adm.kelompok.find(x => x.id === id); F = { id }; buka(k ? 'Ubah kelompok' : 'Tambah kelompok', `<label>Nama kelompok<input name="nama" maxlength="60" value="${e(k && k.nama)}"></label><label>Desa<input name="desa" maxlength="60" value="${e(k && k.desa)}"></label>${k ? `<label>Status<select name="status">${opsi({ aktif: 'Aktif', nonaktif: 'Nonaktif, tidak menerima pendaftar' }, k.status)}</select></label>` : ''}${aksi('Simpan')}`, 'aKelompok'); },
  akunBaru() { F = {}; buka('Buat akun', `<label>Nama<input name="nama" maxlength="60"></label><label>Nomor HP<input name="no_hp" type="tel" inputmode="tel"></label><label>Email, boleh kosong<input name="email" type="email"></label><label>Peran<select name="peran">${opsi({ anggota: 'Anggota', pengurus: 'Pengurus kelompok', admin: 'Admin lembaga' }, 'anggota')}</select></label><label>Kelompok<select name="kelompok_id">${opsiKel(S.kelOrang)}</select></label>${aksi('Buat akun')}`, 'akunBaru'); },
  akun(id) { const p = S.adm.pengguna.find(x => x.id === id); F = { id }; buka(e(p.nama), `${p.peran === 'admin' ? '' : `<label>Peran<select name="peran">${opsi({ anggota: 'Anggota', pengurus: 'Pengurus kelompok' }, p.peran)}</select></label><label>Kelompok<select name="kelompok_id">${opsiKel(p.kelompok_id)}</select></label><small>Jika kelompoknya diganti, semua catatannya ikut pindah.</small>`}<label>Status<select name="status">${opsi({ aktif: 'Aktif', nonaktif: 'Nonaktif, tidak bisa masuk' }, p.status === 'nonaktif' ? 'nonaktif' : 'aktif')}</select></label>${aksi(p.status === 'menunggu' ? 'Setujui dan simpan' : 'Simpan')}<button type="button" class="btn lebar" data-a="sandiBaru:${id}">${ik('kunci')}Buat kata sandi sementara</button>`, 'akun'); },
  sandiBaru(id) { const p = S.adm.pengguna.find(x => x.id === id); tanya('Buat kata sandi sementara?', `Kata sandi ${e(p.nama)} yang lama tidak berlaku lagi.`, 'Ya, buat', async () => { try { bukaSandi((await panggil('sandiBaru', { id })).data); } catch (g) { pesan(g.message, true); } }); },
  motiv(id) { const m = S.adm.motivasi.find(x => x.id === id) || {}; F = { id }; buka(id ? 'Ubah kata motivasi' : 'Tambah kata motivasi', `<label>Kata motivasi<textarea name="teks" maxlength="160">${e(m.teks)}</textarea></label><label>Tampilkan saat<select name="situasi">${opsi({ umum: 'Hari biasa', hampir: 'Target hampir tercapai', tercapai: 'Target tercapai', lama: 'Beberapa hari belum mencatat' }, m.situasi)}</select></label><label>Status<select name="status">${opsi({ aktif: 'Ditampilkan', arsip: 'Diarsipkan' }, m.status)}</select></label>${aksi('Simpan')}`, 'motiv'); },
  hapusContoh() { tanya('Hapus semua data contoh?', 'Kelompok, akun, dan catatan contoh akan dihapus. Data asli tidak berubah.', 'Ya, hapus data contoh', async () => { try { const r = await panggil('hapusContoh'); tutup(); await segarkan(); pesan(r.message); } catch (g) { pesan(g.message, true); } }); }
};

document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-a]');
  if (b) { const [n, ...arg] = b.dataset.a.split(':'); if (Object.prototype.hasOwnProperty.call(A, n)) { ev.preventDefault(); A[n](...arg); } } else if (ev.target === dlg() && !dlg().querySelector('form')) tutup();
});
document.addEventListener('submit', async ev => {
  const f = ev.target, n = f.dataset.f; if (!n) return; ev.preventDefault();
  const g = f.querySelector('.galat'), tb = f.querySelector('.btn.utama'), semula = tb.innerHTML; if (tb.disabled) return; g.classList.remove('ada');
  try {
    const h = FORM[n](Object.fromEntries(new FormData(f)));
    if (h && h.then) { tb.disabled = true; tb.textContent = 'Tunggu sebentar…'; await h; }
  } catch (x) { g.innerHTML = ik('awas') + `<span>${e(x.isian || x.dariServer || /sinyal|Server|server/.test(x.message) ? x.message : 'Ada yang salah. Coba lagi.')}</span>`; g.classList.add('ada'); g.scrollIntoView({ block: 'nearest' }); if (!x.isian && !x.dariServer) console.error(x); }
  tb.disabled = false; if (tb.isConnected) tb.innerHTML = semula;
});
let jamCari;
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.dataset.uang !== undefined) { const n = angka(t.value); t.value = n ? titik(n) : ''; }
  if (t.id === 'cari' || t.id === 'cariOrang') { clearTimeout(jamCari); jamCari = setTimeout(() => { if (t.id === 'cari') S.saring.cari = t.value; else S.cariOrang = t.value; S.saring.batas = 40; gambar(); }, 220); }
});
document.addEventListener('change', ev => {
  const t = ev.target;
  if (t.name === 'bon') isiCatat();
  if (t.dataset.lihat !== undefined) t.form.querySelectorAll('[name=sandi],[name=lama],[name=baru]').forEach(x => { x.type = t.checked ? 'text' : 'password'; });
  if (t.id === 'dari' || t.id === 'sampai') { S.saring[t.id] = t.value; gambar(); }
  if (t.id === 'urut') { S.urut = t.value; gambar(); } if (t.id === 'kelOrang') { S.kelOrang = t.value; gambar(); }
});
// Saat sinyal kembali, beri jeda acak supaya HP sedesa tidak mengirim serentak
addEventListener('online', () => { gambarStatus(); jadwalKirim(1000 + Math.random() * 15000); });
addEventListener('offline', gambarStatus);
let hariBuka = hariIni();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && hariBuka !== hariIni()) { if (S.bulan === hariBuka.slice(0, 7)) S.bulan = hariIni().slice(0, 7); hariBuka = hariIni(); if (!dlg().open) gambar(); }
  if (!document.hidden && belum()) jadwalKirim(1000 + Math.random() * 4000); });

function mulai() {
  const tema = ls.get('tema'); if (tema) document.documentElement.dataset.theme = tema;
  const s = ls.get('sesi');
  if (s && s.user && s.token) { S.token = s.token; S.user = s.user; muatHp(s.user); S.hal = { anggota: 'beranda', pengurus: 'kelompok', admin: 'ringkasan' }[s.user.peran]; }
  gambar();
  if (S.user && !S.user.wajib_ganti) { if (online()) segarkan(); jadwalKirim(1500 + Math.random() * 3000); }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
}

mulai();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
