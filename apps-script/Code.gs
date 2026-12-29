/**
 * KASIR FAOZANSPORT - server (Google Apps Script)
 * ------------------------------------------------
 * Dipasang di spreadsheet "KASIR FAOZANSPORT" (akun konten).
 * 1. Jalankan fungsi `siapkan` sekali (menu ▶ Jalankan) untuk membuat semua tab.
 * 2. Isi tab PENGATURAN (password admin, ID katalog, ID HPP) dan tab KARYAWAN.
 * 3. Terapkan > Penerapan baru > Aplikasi web: Jalankan sebagai "Saya", Akses "Siapa saja".
 *    Salin URL /exec ke file config.js di repo kasir.
 *
 * Data utama disimpan di tab DATA (satu baris per perubahan, tidak pernah ditimpa).
 * Tab lain (TRANSAKSI, ITEM, KAS, ...) adalah salinan yang mudah dibaca, diperbarui otomatis.
 * HPP hanya dibaca server dan hanya dikirim ke admin.
 */

var VERSI_SERVER = '1.0.0';
var TOKO = ['Sportsmart', 'Toko Atas'];

/* ======================= SETUP ======================= */

var TABS = {
  'PENGATURAN': ['KUNCI', 'NILAI', 'KETERANGAN'],
  'KARYAWAN': ['NAMA', 'TOKO', 'STATUS', 'MULAI', 'BERHENTI'],
  'PERANGKAT': ['ID', 'TOKEN', 'JENIS', 'TOKO', 'NAMA', 'LABEL', 'STATUS', 'DIBUAT', 'DIUBAH', 'TERAKHIR AKTIF', 'KODE MASUK'],
  'DATA': ['KUNCI', 'TOKO', 'JSON', 'WAKTU SERVER', 'PERANGKAT'],
  'TRANSAKSI': ['ID', 'WAKTU', 'TOKO', 'KASIR', 'MODE', 'POTONGAN', 'KET POTONGAN', 'TOTAL', 'TUNAI', 'QRIS', 'TF GROSIR', 'TF REGULER', 'KEMBALIAN', 'STATUS', 'REFERENSI', 'ALASAN', 'KAS ID', 'SUSULAN', 'PERANGKAT', 'ONGKIR', 'KET ONGKIR'],
  'ITEM': ['ID TRANSAKSI', 'BARIS', 'WAKTU', 'TOKO', 'KASIR', 'MODE', 'SKU', 'NAMA', 'QTY', 'HARGA', 'TOTAL', 'HPP', 'LABA', 'KETERANGAN', 'STATUS'],
  'KAS': ['ID', 'TOKO', 'KASIR', 'BUKA', 'MODAL', 'ALASAN SELISIH MODAL'],
  'TUTUP KAS': ['ID', 'KAS ID', 'TOKO', 'KASIR', 'WAKTU', 'SISTEM', 'FISIK', 'SELISIH', 'ALASAN', 'SUDAH DICEK'],
  'PENGELUARAN': ['ID', 'TOKO', 'KAS ID', 'WAKTU', 'JUMLAH', 'KEPERLUAN', 'OLEH'],
  'SETORAN': ['ID', 'TOKO', 'KAS ID', 'WAKTU', 'JUMLAH', 'KETERANGAN', 'OLEH', 'DITERIMA'],
  'LOSS SALE': ['ID', 'TOKO', 'WAKTU', 'BARANG DICARI', 'CATATAN', 'OLEH'],
  'MUTASI': ['NO', 'TOKO', 'WAKTU', 'JENIS', 'ARAH', 'SKU', 'NAMA', 'QTY', 'KETERANGAN', 'OLEH', 'STATUS', 'DIPUTUSKAN', 'ALASAN TOLAK'],
  'KOREKSI': ['ID TRANSAKSI', 'TOKO', 'WAKTU', 'JENIS', 'ALASAN', 'OLEH', 'STATUS'],
  'BELUM TERDAFTAR': ['ID', 'TOKO', 'WAKTU', 'NAMA DITULIS KASIR', 'HARGA', 'OLEH', 'SKU DISAMBUNGKAN', 'STATUS'],
  'SO SESI': ['TOKO', 'MULAI', 'STATUS', 'DIKUNCI', 'JUMLAH BARANG SISTEM'],
  'SO INPUT': ['ID', 'TOKO', 'SESI', 'SKU', 'NAMA', 'RAK', 'QTY PCS', 'KEMASAN', 'ISI', 'JUMLAH KEMASAN', 'PCS LEPAS', 'WAKTU', 'PENGHITUNG', 'STATUS'],
  'SO LOG': ['ID', 'TOKO', 'SESI', 'SKU', 'SEMULA', 'MENJADI', 'CATATAN', 'WAKTU', 'OLEH'],
  'STOK AWAL': ['TOKO', 'SKU', 'STOK', 'BERLAKU SEJAK']
};

var DEFAULT_SETTINGS = [
  ['ADMIN_PASSWORD', '', 'Wajib diisi. Password untuk masuk Admin di aplikasi.'],
  ['KATALOG_ID', '10230sQxdAnWxLCwNeCEFIv-twchQzxVt68QXm6oTLOk', 'ID spreadsheet KATALOG FAOZANSPORT (tab KATALOG)'],
  ['HPP_ID', '1Dx9Rnm8ekQ_c3HquCIJqMUyOd0MJaIrD2Hj4RCsG_bo', 'ID spreadsheet HPP KASIR - RAHASIA (tab HPP)'],
  ['BATAS_DISKON', '100000', 'Potongan maksimal (Rp) per transaksi tanpa admin'],
  ['RETUR_JAM', '48', 'Batas tukar barang (jam) sejak transaksi'],
  ['STOK_MIN_SARUNG_TANGAN', '1', 'Batas stok menipis kategori sarung tangan'],
  ['STOK_MIN_LAIN', '5', 'Batas stok menipis barang lain'],
  ['REKENING_GROSIR', 'BCA a.n. Mufti Faozan', 'Nama rekening transfer grosir (nomor boleh ditambahkan di sini)'],
  ['REKENING_REGULER', 'BCA a.n. Fajry Azmi Anjani', 'Nama rekening transfer eceran/reguler'],
  ['ALAMAT_SPORTSMART', '', 'Alamat di struk Sportsmart'],
  ['ALAMAT_TOKO_ATAS', '', 'Alamat di struk Toko Atas'],
  ['KONTAK_SPORTSMART', '', 'Kontak di kaki struk Sportsmart'],
  ['KONTAK_TOKO_ATAS', '', 'Kontak di kaki struk Toko Atas'],
  ['TEKS_STRUK', 'Terima kasih sudah belanja di Faozansport', 'Ucapan di kaki struk'],
  ['WA_OWNER', '', 'Nomor WA owner untuk rekap harian, format 62812xxxx'],
  ['TARGET_SPORTSMART', '', 'Target omzet per bulan Sportsmart (Rp), untuk widget'],
  ['TARGET_TOKO_ATAS', '', 'Target omzet per bulan Toko Atas (Rp), untuk widget'],
  ['SALDO_CASH_AWAL_SPORTSMART', '0', 'Sisa uang cash Sportsmart yang belum disetor sebelum tanggal SALDO_CASH_MULAI (Rp)'],
  ['SALDO_CASH_AWAL_TOKO_ATAS', '0', 'Sisa uang cash Toko Atas yang belum disetor sebelum tanggal SALDO_CASH_MULAI (Rp)'],
  ['SALDO_CASH_MULAI', '2026-12-01', 'Tanggal mulai akumulasi cash (yyyy-mm-dd)'],
  ['ADMIN_NAMA', 'Puspa, Lala', 'Nama admin (pisahkan koma). Password admin sama untuk semua.']
];

var DEFAULT_KARYAWAN = [
  ['Riris', 'Sportsmart'], ['Syifa', 'Sportsmart'], ['Galih', 'Sportsmart'],
  ['Adhon', 'Toko Atas'], ['Melinda', 'Toko Atas'], ['Aries', 'Toko Atas'], ['Dava', 'Toko Atas']
];

/** Jalankan sekali dari editor Apps Script. Aman dijalankan ulang (tidak menghapus data). */
function siapkan() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(TABS).forEach(function (name) {
    var sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    var head = TABS[name];
    if (sh.getLastRow() === 0) {
      sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    else if (sh.getLastColumn() < head.length) {
      // kolom baru di versi terbaru: tambahkan judulnya saja, data lama tidak diubah
      var cur = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
      for (var c = cur.length; c < head.length; c++) sh.getRange(1, c + 1).setValue(head[c]).setFontWeight('bold');
    }
  });
  var set = ss.getSheetByName('PENGATURAN');
  if (set.getLastRow() < 2) set.getRange(2, 1, DEFAULT_SETTINGS.length, 3).setValues(DEFAULT_SETTINGS);
  else {
    // tambahkan kunci baru yang belum ada, tanpa mengubah isi yang sudah diisi
    var ada = set.getRange(2, 1, set.getLastRow() - 1, 1).getValues().map(function (r) { return String(r[0]); });
    DEFAULT_SETTINGS.forEach(function (r) { if (ada.indexOf(r[0]) < 0) set.appendRow(r); });
  }
  var kar = ss.getSheetByName('KARYAWAN');
  if (kar.getLastRow() < 2) {
    var now = new Date();
    kar.getRange(2, 1, DEFAULT_KARYAWAN.length, 5).setValues(DEFAULT_KARYAWAN.map(function (r) { return [r[0], r[1], 'AKTIF', now, '']; }));
  }
  var data = ss.getSheetByName('DATA');
  data.getRange('C:C').setWrap(false);
  var sheet1 = ss.getSheetByName('Sheet1') || ss.getSheetByName('Lembar1');
  if (sheet1 && sheet1.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(sheet1);
  return 'Siap. Isi ADMIN_PASSWORD di tab PENGATURAN, lalu terapkan sebagai aplikasi web.';
}

/**
 * Jalankan dari editor untuk mengecek sambungan.
 * Hasil ditulis di tab CEK pada spreadsheet ini, dan juga di Log eksekusi.
 * Kalau ada yang gagal, eksekusi berhenti dengan pesan merah.
 */
function cekKoneksi() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Script ini belum menempel di spreadsheet. Buka spreadsheet KASIR FAOZANSPORT, lalu menu Ekstensi › Apps Script, dan tempel kode di sana.');
  if (!ss.getSheetByName('PENGATURAN')) throw new Error('Tab PENGATURAN belum ada. Jalankan fungsi siapkan dulu.');
  CacheService.getScriptCache().removeAll(['set', 'kat_n', 'hpp']);
  var set = settings_(), hasil = [], gagal = false;
  try {
    var k = katalog_();
    var aktif = k.items.filter(function (x) { return x.s !== 'NONAKTIF'; }).length;
    hasil.push('KATALOG OK: ' + k.items.length + ' barang (' + aktif + ' aktif). Contoh: ' + (k.items[0] ? k.items[0].sku + ' - ' + k.items[0].n + ' - Sportsmart Rp' + k.items[0].sm : '-'));
  } catch (e) { gagal = true; hasil.push('KATALOG GAGAL: ' + e.message + ' (cek KATALOG_ID dan akses akun ini ke file katalog)'); }
  try {
    var h = hppMap_();
    hasil.push('HPP OK: ' + Object.keys(h).length + ' barang punya HPP');
  } catch (e) { gagal = true; hasil.push('HPP GAGAL: ' + e.message + ' (cek HPP_ID dan akses Pelihat untuk akun ini)'); }
  if (set.ADMIN_PASSWORD) hasil.push('ADMIN_PASSWORD sudah diisi.');
  else { gagal = true; hasil.push('ADMIN_PASSWORD BELUM diisi di tab PENGATURAN.'); }
  var cek = ss.getSheetByName('CEK') || ss.insertSheet('CEK');
  cek.getRange(1, 1, 6, 1).clearContent();
  cek.getRange(1, 1, hasil.length + 1, 1).setValues([['Hasil cek ' + new Date()]].concat(hasil.map(function (x) { return [x]; })));
  hasil.forEach(function (x) { console.log(x); });
  if (gagal) throw new Error(hasil.filter(function (x) { return /GAGAL|BELUM/.test(x); }).join(' | '));
  return hasil.join('\n');
}
function cekSambungan() { return cekKoneksi(); }

function epoch_() { return PropertiesService.getScriptProperties().getProperty('EPOCH') || '1'; }

/**
 * RESET DATA: menghapus semua transaksi, kas, setoran, loss sale, mutasi, SO, dan stok awal.
 * Yang TIDAK dihapus: PENGATURAN, KARYAWAN, PERANGKAT (perangkat tetap terdaftar).
 * Semua PC/HP otomatis mengosongkan datanya sendiri saat tersambung lagi.
 * Cara pakai: ketik RESET di sel NILAI baris KONFIRMASI_RESET (tab PENGATURAN), lalu jalankan fungsi ini.
 * Perubahan ini TIDAK BISA dibatalkan. Kalau perlu cadangan: File › Buat salinan dulu.
 */
function resetData() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var set = ss.getSheetByName('PENGATURAN'), v = set.getDataRange().getValues(), row = 0;
  for (var i = 1; i < v.length; i++) if (String(v[i][0]).trim() === 'KONFIRMASI_RESET') { row = i + 1; if (String(v[i][1]).trim().toUpperCase() !== 'RESET') row = -row; }
  if (row === 0) { set.appendRow(['KONFIRMASI_RESET', '', 'Ketik RESET lalu jalankan fungsi resetData untuk menghapus semua data transaksi & SO']); throw new Error('Baris KONFIRMASI_RESET dibuat di tab PENGATURAN. Ketik RESET di kolom NILAI, lalu jalankan resetData lagi.'); }
  if (row < 0) throw new Error('Ketik RESET di kolom NILAI baris KONFIRMASI_RESET (tab PENGATURAN), lalu jalankan lagi.');
  return lock_(function () {
    var keep = { 'PENGATURAN': 1, 'KARYAWAN': 1, 'PERANGKAT': 1, 'CEK': 1 };
    Object.keys(TABS).forEach(function (name) {
      if (keep[name]) return;
      var sh = ss.getSheetByName(name);
      if (sh && sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, Math.max(1, sh.getLastColumn())).clearContent();
    });
    PropertiesService.getScriptProperties().setProperty('EPOCH', String(Date.now()));
    set.getRange(row, 2).setValue('');
    CacheService.getScriptCache().removeAll(['set']);
    console.log('Data direset. Perangkat akan mengosongkan datanya saat tersambung.');
    return 'Data direset';
  });
}

/* ======================= HTTP ======================= */

function doGet(e) {
  return out_({ ok: true, app: 'Kasir Faozansport', versi: VERSI_SERVER, waktu: Date.now() });
}

function doPost(e) {
  var req;
  try { req = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, err: 'Permintaan tidak bisa dibaca' }); }
  try {
    var fn = API[req.fn];
    if (!fn) return out_({ ok: false, err: 'Fungsi tidak dikenal: ' + req.fn });
    var res = fn(req) || {};
    res.ok = res.ok !== false;
    res.waktu = Date.now();
    return out_(res);
  } catch (err) {
    return out_({ ok: false, err: String(err && err.message || err) });
  }
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/* ======================= HELPERS ======================= */

function ss_() { return SpreadsheetApp.getActiveSpreadsheet(); }
function sh_(n) { return ss_().getSheetByName(n); }

function settings_() {
  var c = CacheService.getScriptCache();
  var hit = c.get('set');
  if (hit) return JSON.parse(hit);
  var v = sh_('PENGATURAN').getDataRange().getValues(), o = {};
  for (var i = 1; i < v.length; i++) if (v[i][0]) o[String(v[i][0]).trim()] = String(v[i][1]);
  c.put('set', JSON.stringify(o), 60);
  return o;
}

/** Password admin. Salah 8x dalam 15 menit = admin dikunci 15 menit (melindungi dari tebak-tebakan). */
function isAdmin_(req) {
  if (!req.pw) {
    // perangkat admin yang sudah pernah masuk dengan password tetap admin (sekali masuk)
    var dv = device_(req.dev);
    return !!(dv && dv.d.jenis === 'ADMIN' && dv.d.status === 'AKTIF' && req.tok && String(dv.d.tok) === String(req.tok));
  }
  var pw = settings_().ADMIN_PASSWORD, c = CacheService.getScriptCache();
  var fail = Number(c.get('pwfail') || 0);
  if (fail >= 8) throw new Error('Terlalu banyak percobaan password. Coba lagi 15 menit lagi.');
  if (pw && String(req.pw) === pw) return true;
  c.put('pwfail', String(fail + 1), 900);
  return false;
}

function karyawan_() {
  var v = sh_('KARYAWAN').getDataRange().getValues(), o = { 'Sportsmart': [], 'Toko Atas': [] };
  for (var i = 1; i < v.length; i++) {
    var nm = String(v[i][0]).trim(), tk = String(v[i][1]).trim(), st = String(v[i][2]).trim().toUpperCase();
    if (nm && o[tk] && st !== 'NONAKTIF') o[tk].push(nm);
  }
  return o;
}

/** Cari perangkat. Mengembalikan {row, d} atau null. */
function device_(id) {
  if (!id) return null;
  var sh = sh_('PERANGKAT');
  var f = sh.getRange('A:A').createTextFinder(String(id)).matchEntireCell(true).findNext();
  if (!f) return null;
  var r = f.getRow(), v = sh.getRange(r, 1, 1, 11).getValues()[0];
  return { row: r, d: { id: v[0], tok: v[1], jenis: v[2], toko: v[3], nama: v[4], label: v[5], status: v[6], kode: v[10] } };
}

/** Periksa perangkat. Admin (password benar) selalu boleh. */
function auth_(req) {
  var admin = isAdmin_(req);
  var dv = device_(req.dev);
  if (admin) {
    if (!dv && req.dev && req.tok) {
      sh_('PERANGKAT').appendRow([req.dev, req.tok, 'ADMIN', '', 'Admin', req.label || 'Perangkat admin', 'AKTIF', new Date(), new Date(), new Date(), kodeBaru_()]);
    }
    return { admin: true, jenis: 'ADMIN', toko: dv ? dv.d.toko : '', nama: 'Admin' };
  }
  if (!dv || String(dv.d.tok) !== String(req.tok)) throw new Error('PERANGKAT_BELUM_TERDAFTAR');
  if (dv.d.status !== 'AKTIF') throw new Error('PERANGKAT_' + dv.d.status);
  touch_(dv.row);
  return { admin: false, jenis: dv.d.jenis, toko: dv.d.toko, nama: dv.d.nama };
}

/** Kode masuk 6 angka, unik. Dipakai untuk masuk lagi di browser lain tanpa persetujuan ulang. */
function kodeBaru_() {
  var v = sh_('PERANGKAT').getRange('K:K').getValues().map(function (r) { return String(r[0]); }), k;
  do { k = String(100000 + Math.floor(Math.random() * 900000)); } while (v.indexOf(k) >= 0);
  return k;
}

function touch_(row) {
  var c = CacheService.getScriptCache(), k = 'touch' + row;
  if (c.get(k)) return;
  c.put(k, '1', 300);
  sh_('PERANGKAT').getRange(row, 10).setValue(new Date());
}

function lock_(fn) {
  var l = LockService.getScriptLock();
  l.waitLock(25000);
  try { return fn(); } finally { l.releaseLock(); }
}

/* ======================= KATALOG & HPP ======================= */

function readTab_(id, tab) {
  var f = SpreadsheetApp.openById(id);
  var sh = f.getSheetByName(tab) || f.getSheets()[0];
  var v = sh.getDataRange().getValues();
  var head = v[0].map(function (h) { return String(h).trim().toUpperCase(); });
  return { head: head, rows: v.slice(1), sh: sh };
}

function col_(head, name) { return head.indexOf(name); }

function katalog_() {
  var c = CacheService.getScriptCache();
  var parts = c.get('kat_n');
  if (parts) {
    var s = '';
    for (var i = 0; i < +parts; i++) { var p = c.get('kat_' + i); if (p == null) { s = null; break; } s += p; }
    if (s) return JSON.parse(s);
  }
  var t = readTab_(settings_().KATALOG_ID, 'KATALOG'), H = t.head;
  var ix = {
    sku: col_(H, 'SKU'), n: col_(H, 'NAMA BARANG'), c: col_(H, 'KATEGORI'), ta: col_(H, 'HARGA TOKO ATAS'), sm: col_(H, 'HARGA SPORTSMART'),
    kem: col_(H, 'KEMASAN'), isi: col_(H, 'ISI (PCS)'), hk: col_(H, 'HARGA KEMASAN'), hp2: col_(H, 'HARGA PAKET 2'), ip2: col_(H, 'ISI PAKET 2 (PCS)'),
    s: col_(H, 'STATUS'), img: col_(H, 'GAMBAR')
  };
  if (ix.sku < 0 || ix.n < 0) throw new Error('Kolom SKU / NAMA BARANG tidak ditemukan di KATALOG');
  var g = function (r, k) { return ix[k] < 0 ? '' : r[ix[k]]; };
  // GAMBAR bisa berupa link, rumus =IMAGE("link"), atau gambar di dalam sel
  var imgF = [];
  if (ix.img >= 0 && t.rows.length) { try { imgF = t.sh.getRange(2, ix.img + 1, t.rows.length, 1).getFormulas(); } catch (e) { imgF = []; } }
  var imgOf = function (r, n) {
    var v = g(r, 'img');
    if (v && typeof v === 'object') { try { return v.getContentUrl ? String(v.getContentUrl() || '') : ''; } catch (e) { return ''; } }
    v = String(v || '').trim();
    if (v && v.charAt(0) !== '=') return v;
    var f = (imgF[n] && imgF[n][0]) || v;
    var m = f && String(f).match(/IMAGE\s*\(\s*"([^"]+)"/i);
    return m ? m[1] : '';
  };
  var items = [];
  t.rows.forEach(function (r, n) {
    var sku = String(g(r, 'sku')).trim();
    if (!sku) return;
    var kem = String(g(r, 'kem') || '').trim(), isi = Number(g(r, 'isi')) || 0;
    items.push({
      sku: sku, n: String(g(r, 'n')).trim(), c: String(g(r, 'c') || 'Lainnya').trim() || 'Lainnya',
      sm: Number(g(r, 'sm')) || 0, ta: Number(g(r, 'ta')) || 0,
      pk: kem ? (isi > 1 ? kem + ' isi ' + isi : kem) : '', kem: kem, isi: isi,
      hk: Number(g(r, 'hk')) || 0, hp2: Number(g(r, 'hp2')) || 0, ip2: Number(g(r, 'ip2')) || 0,
      s: String(g(r, 's') || '').trim().toUpperCase(), img: imgOf(r, n)
    });
  });
  var ver = Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, JSON.stringify(items))).slice(0, 10);
  var res = { ver: ver, items: items };
  var str = JSON.stringify(res), size = 90000, n = Math.ceil(str.length / size), put = {};
  for (var j = 0; j < n; j++) put['kat_' + j] = str.substr(j * size, size);
  put['kat_n'] = String(n);
  try { c.putAll(put, 300); } catch (e) { }
  return res;
}

function hppMap_() {
  var c = CacheService.getScriptCache(), hit = c.get('hpp');
  if (hit) return JSON.parse(hit);
  var t = readTab_(settings_().HPP_ID, 'HPP'), H = t.head;
  var is = col_(H, 'SKU'), ih = H.indexOf('HPP (MODAL TERBESAR)');
  if (ih < 0) ih = H.indexOf('HPP');
  var m = {};
  t.rows.forEach(function (r) { var s = String(r[is]).trim(); var h = Number(r[ih]); if (s && h > 0) m[s] = h; });
  try { c.put('hpp', JSON.stringify(m), 600); } catch (e) { }
  return m;
}

/* ======================= DATA (sinkron) ======================= */

/** Izin tulis per jenis perangkat. */
function canWrite_(a, k) {
  if (a.admin) return true;
  var p = k.split('/')[0];
  if (a.jenis === 'SO') return p === 'sop' || p === 'sol' || p === 'so';
  if (a.jenis === 'KASIR' || a.jenis === 'ADMIN') return ['tx', 'out', 'setor', 'loss', 'mut', 'closes', 'pending', 'unreg', 'kas', 'fis', 'sop', 'sol', 'so'].indexOf(p) >= 0;
  return false;
}

/** Bidang persetujuan hanya boleh diubah admin. */
var GUARD = {
  mut: ['st', 'okT', 'okBy', 'rj'],
  setor: ['ok', 'okT', 'okBy'],
  closes: ['ok', 'okBy'],
  pending: ['done', 'res', 'okBy'],
  unreg: ['done', 'sku']
};

function latest_(k) {
  var sh = sh_('DATA');
  var all = sh.getRange('A:A').createTextFinder(k).matchEntireCell(true).findAll();
  if (!all.length) return undefined;
  var r = all[all.length - 1].getRow();
  var j = sh.getRange(r, 3).getValue();
  return j === '' ? null : JSON.parse(j);
}

function guard_(a, k, v) {
  if (a.admin) return v;
  var p = k.split('/')[0];
  if (v == null && ['tx', 'out', 'setor'].indexOf(p) >= 0) throw new Error('Hanya admin yang bisa menghapus data');
  if (p === 'so') {
    // non-admin hanya boleh menambah rak lain / tanda rak kosong pada sesi yang sedang berjalan
    var cur = latest_(k);
    if (!cur) throw new Error('Belum ada SO berjalan');
    if (!v) throw new Error('Hanya admin yang bisa membatalkan SO');
    cur.extraRak = v.extraRak || cur.extraRak;
    cur.emptyRak = v.emptyRak || cur.emptyRak;
    return cur;
  }
  if ((p === 'sop' || p === 'sol')) {
    var meta = latest_('so/' + k.split('/')[1]);
    if (!meta || meta.locked || String(meta.start) !== k.split('/')[2]) throw new Error('SO sudah dikunci atau tidak berjalan');
    return v;
  }
  var g = GUARD[p];
  if (!g || !v) return v;
  var old = latest_(k);
  g.forEach(function (f) { if (old && f in old) v[f] = old[f]; else delete v[f]; });
  return v;
}

function stripHpp_(v) {
  if (v && v.items) v.items.forEach(function (i) { delete i.hpp; });
  return v;
}

var API = {};

/** Cek status perangkat + data awal. */
API.hello = function (req) {
  var dv = device_(req.dev), admin = isAdmin_(req), set = settings_();
  var st = admin ? 'AKTIF' : (!dv ? 'BARU' : (String(dv.d.tok) !== String(req.tok) ? 'BARU' : dv.d.status));
  var res = { status: st, versi: VERSI_SERVER, epoch: epoch_() };
  if (dv && st !== 'BARU') res.device = { jenis: dv.d.jenis, toko: dv.d.toko, nama: dv.d.nama, label: dv.d.label };
  if (dv && st === 'AKTIF' && String(dv.d.tok) === String(req.tok)) {
    if (!dv.d.kode) { dv.d.kode = kodeBaru_(); sh_('PERANGKAT').getRange(dv.row, 11).setValue(dv.d.kode); }
    res.kode = String(dv.d.kode);
  }
  res.admin = admin;
  if (st === 'AKTIF') {
    res.karyawan = karyawan_();
    res.cfg = {
      rekGrosir: set.REKENING_GROSIR, rekReguler: set.REKENING_REGULER, batasDiskon: Number(set.BATAS_DISKON) || 100000,
      returJam: Number(set.RETUR_JAM) || 48, stokMinST: Number(set.STOK_MIN_SARUNG_TANGAN) || 1, stokMin: Number(set.STOK_MIN_LAIN) || 5,
      alamat: { 'Sportsmart': set.ALAMAT_SPORTSMART || '', 'Toko Atas': set.ALAMAT_TOKO_ATAS || '' },
      kontak: { 'Sportsmart': set.KONTAK_SPORTSMART || '', 'Toko Atas': set.KONTAK_TOKO_ATAS || '' },
      teksStruk: set.TEKS_STRUK || '', waOwner: set.WA_OWNER || '',
      saldoCash: { 'Sportsmart': Number(String(set.SALDO_CASH_AWAL_SPORTSMART || '').replace(/[^\d-]/g, '')) || 0, 'Toko Atas': Number(String(set.SALDO_CASH_AWAL_TOKO_ATAS || '').replace(/[^\d-]/g, '')) || 0 },
      saldoMulai: (function (v) { if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd'); return String(v || '2026-12-01').trim(); })(set.SALDO_CASH_MULAI),
      target: { 'Sportsmart': Number(String(set.TARGET_SPORTSMART || '').replace(/\D/g, '')) || 0, 'Toko Atas': Number(String(set.TARGET_TOKO_ATAS || '').replace(/\D/g, '')) || 0 },
      adminNama: set.ADMIN_NAMA || 'Puspa, Lala'
    };
  } else {
    res.karyawan = karyawan_();
  }
  return res;
};

/** Daftar perangkat baru (status MENUNGGU sampai admin menyetujui). */
API.register = function (req) {
  if (!req.dev || !req.tok) throw new Error('ID perangkat kosong');
  var jenis = req.jenis === 'SO' ? 'SO' : 'KASIR';
  if (TOKO.indexOf(req.toko) < 0) throw new Error('Toko tidak dikenal');
  return lock_(function () {
    var dv = device_(req.dev), now = new Date();
    if (!dv) {
      var st = sh_('PERANGKAT').getRange('G:G').getValues(), wait = 0;
      for (var i = 1; i < st.length; i++) if (st[i][0] === 'MENUNGGU') wait++;
      if (wait >= 30) throw new Error('Terlalu banyak perangkat menunggu persetujuan. Minta admin memproses dulu.');
    }
    if (dv) {
      if (String(dv.d.tok) !== String(req.tok)) throw new Error('ID perangkat sudah dipakai');
      if (dv.d.status === 'AKTIF') return { status: 'AKTIF' };
      sh_('PERANGKAT').getRange(dv.row, 3, 1, 7).setValues([[jenis, req.toko, req.nama || '', req.label || '', 'MENUNGGU', dv.d.dibuat || now, now]]);
    } else {
      sh_('PERANGKAT').appendRow([req.dev, req.tok, jenis, req.toko, req.nama || '', req.label || '', 'MENUNGGU', now, now, now]);
    }
    return { status: 'MENUNGGU' };
  });
};

/** Cek password admin. */
API.admin = function (req) {
  if (!isAdmin_(req)) return { ok: false, err: 'Password admin salah' };
  auth_(req);
  return { admin: true };
};

API.katalog = function (req) {
  auth_(req);
  return katalog_();
};

/** Kirim perubahan dari perangkat. ops = [{k, v}] */
API.push = function (req) {
  var a = auth_(req);
  var ops = req.ops || [];
  if (req.epoch && String(req.epoch) !== epoch_()) return { done: [], rej: [], reset: true, epoch: epoch_(), rev: 0 };
  return lock_(function () {
    var sh = sh_('DATA'), rows = [], done = [], rej = [];
    ops.forEach(function (op) {
      try {
        var k = String(op.k);
        if (!canWrite_(a, k)) throw new Error('Tidak diizinkan untuk perangkat ' + a.jenis);
        var v = guard_(a, k, op.v == null ? null : stripHpp_(op.v));
        var toko = k.split('/')[1] || '';
        rows.push([k, toko, v == null ? '' : JSON.stringify(v), new Date(), req.dev || '']);
        done.push(op.id);
        try { project_(k, v, a); } catch (e) { /* salinan baca gagal tidak menggagalkan data utama */ }
      } catch (e) {
        rej.push({ id: op.id, k: op.k, err: String(e.message || e) });
      }
    });
    if (rows.length) sh.getRange(sh.getLastRow() + 1, 1, rows.length, 5).setValues(rows);
    return { done: done, rej: rej, rev: sh.getLastRow() };
  });
};

/** Ambil perubahan sejak baris `since`. Perangkat SO hanya menerima data SO. */
API.pull = function (req) {
  var a = auth_(req);
  var sh = sh_('DATA'), last = sh.getLastRow(), since = Math.max(1, Number(req.since) || 1);
  var res = { rev: last, rows: [], catVer: catVer_(), epoch: epoch_() };
  if (last <= since) return res;
  var max = Math.min(last, since + 4000);
  var v = sh.getRange(since + 1, 1, max - since, 3).getValues();
  for (var i = 0; i < v.length; i++) {
    var k = String(v[i][0]);
    if (!k) continue;
    if (a.jenis === 'SO' && !a.admin && !/^(so|sop|sol)\//.test(k)) continue;
    res.rows.push([k, v[i][2] === '' ? null : JSON.parse(v[i][2])]);
  }
  res.rev = max;
  res.more = max < last;
  return res;
};

function catVer_() {
  try { return katalog_().ver; } catch (e) { return ''; }
}

/** Admin: HPP patokan + HPP terkunci per transaksi (62 hari terakhir). */
API.hpp = function (req) {
  if (!isAdmin_(req)) throw new Error('Khusus admin');
  var map = hppMap_(), tx = {};
  var sh = sh_('ITEM'), n = sh.getLastRow();
  if (n > 1) {
    var v = sh.getRange(2, 1, n - 1, 12).getValues(), lim = Date.now() - 62 * 864e5;
    v.forEach(function (r) {
      var t = r[2] instanceof Date ? r[2].getTime() : Number(r[2]);
      if (t && t < lim) return;
      if (!tx[r[0]]) tx[r[0]] = [];
      tx[r[0]][Number(r[1]) - 1] = r[11] === '' ? null : Number(r[11]);
    });
  }
  return { map: map, tx: tx };
};

/** Admin: daftar perangkat. */
API.devices = function (req) {
  if (!isAdmin_(req)) throw new Error('Khusus admin');
  var v = sh_('PERANGKAT').getDataRange().getValues(), list = [];
  for (var i = 1; i < v.length; i++) {
    if (!v[i][0]) continue;
    list.push({ id: v[i][0], jenis: v[i][2], toko: v[i][3], nama: v[i][4], label: v[i][5], status: v[i][6], dibuat: +new Date(v[i][7]), aktif: +new Date(v[i][9]), kode: String(v[i][10] || '') });
  }
  return { list: list };
};

/** Masuk lagi dengan kode masuk (browser lain / data browser terhapus). Perangkat lama pindah ke browser ini, tanpa persetujuan ulang. */
API.claim = function (req) {
  var c = CacheService.getScriptCache(), fail = Number(c.get('claimfail') || 0);
  if (fail >= 15) throw new Error('Terlalu banyak kode salah. Coba lagi 15 menit lagi.');
  var kode = String(req.kode || '').replace(/\D/g, '');
  if (kode.length !== 6 || !req.dev || !req.tok) throw new Error('Kode masuk harus 6 angka');
  return lock_(function () {
    var sh = sh_('PERANGKAT');
    var rows = sh.getRange('K:K').createTextFinder(kode).matchEntireCell(true).findAll()
      .map(function (f) { return f.getRow(); }).filter(function (r) { return r >= 2; });
    if (!rows.length) { c.put('claimfail', String(fail + 1), 900); throw new Error('Kode masuk tidak ditemukan'); }
    var v = null;
    rows.forEach(function (r) { var x = sh.getRange(r, 1, 1, 11).getValues()[0]; if (x[6] === 'DICABUT') throw new Error('Perangkat ini sudah dicabut admin'); if (x[6] === 'AKTIF') v = x; });
    if (!v) throw new Error('Perangkat ini belum disetujui admin');
    if (v[2] === 'ADMIN') throw new Error('Perangkat admin masuk dengan password admin, bukan kode.');
    var label = (v[5] || v[4] || '') + ' (masuk dengan kode)';
    var me = device_(req.dev);
    var row = [req.dev, req.tok, v[2], v[3], v[4], label, 'AKTIF', new Date(), new Date(), new Date(), kode];
    if (me) { if (String(me.d.tok) !== String(req.tok)) throw new Error('Perangkat tidak cocok'); sh.getRange(me.row, 1, 1, 11).setValues([row]); }
    else sh.appendRow(row);
    return { status: 'AKTIF', device: { jenis: v[2], toko: v[3], nama: v[4], label: label } };
  });
};

/** Admin: setujui / cabut perangkat. */
API.devset = function (req) {
  if (!isAdmin_(req)) throw new Error('Khusus admin');
  var ids = req.ids || [req.id], st = req.status === 'AKTIF' ? 'AKTIF' : 'DICABUT';
  return lock_(function () {
    var n = 0;
    ids.forEach(function (id) {
      var dv = device_(id);
      if (!dv) return;
      sh_('PERANGKAT').getRange(dv.row, 7, 1, 3).setValues([[st, sh_('PERANGKAT').getRange(dv.row, 8).getValue(), new Date()]]);
      if (st === 'AKTIF' && !dv.d.kode) sh_('PERANGKAT').getRange(dv.row, 11).setValue(kodeBaru_());
      if (st === 'DICABUT' && dv.d.kode) {
        // cabut juga browser lain yang masuk dengan kode yang sama
        sh_('PERANGKAT').getRange('K:K').createTextFinder(String(dv.d.kode)).matchEntireCell(true).findAll().forEach(function (f) {
          if (f.getRow() >= 2) sh_('PERANGKAT').getRange(f.getRow(), 7).setValue('DICABUT');
        });
      }
      n++;
    });
    return { n: n };
  });
};

/* ======================= SALINAN MUDAH DIBACA ======================= */

function upsertRow_(name, id, row) {
  var sh = sh_(name);
  var f = sh.getRange('A:A').createTextFinder(String(id)).matchEntireCell(true).findNext();
  if (f) sh.getRange(f.getRow(), 1, 1, row.length).setValues([row]);
  else sh.appendRow(row);
}

function deleteRow_(name, id) {
  var sh = sh_(name);
  var f = sh.getRange('A:A').createTextFinder(String(id)).matchEntireCell(true).findNext();
  if (f) sh.deleteRow(f.getRow());
}

function deleteAll_(name, id) {
  var sh = sh_(name);
  var rows = sh.getRange('A:A').createTextFinder(String(id)).matchEntireCell(true).findAll().map(function (f) { return f.getRow(); }).filter(function (r) { return r >= 2; });
  rows.sort(function (a, b) { return b - a; }).forEach(function (r) { sh.deleteRow(r); });
}

function d_(t) { return t ? new Date(Number(t)) : ''; }
function payOf_(x, m) { var s = 0; (x.pays || []).forEach(function (p) { if (p.m === m) s += Number(p.amt) || 0; }); return s; }

function project_(k, v, a) {
  var seg = k.split('/'), p = seg[0], toko = seg[1];
  if (p === 'tx') {
    if (!v) { var did = seg.slice(2).join('/'); deleteRow_('TRANSAKSI', did); deleteAll_('ITEM', did); return; }
    var sh = sh_('TRANSAKSI');
    var exists = sh.getRange('A:A').createTextFinder(String(v.id)).matchEntireCell(true).findNext();
    upsertRow_('TRANSAKSI', v.id, [v.id, d_(v.t), v.toko, v.kasir || '', v.mode || '', v.disc || 0, v.discWhy || '', v.total || 0,
      payOf_(v, 'Tunai'), payOf_(v, 'QRIS'), payOf_(v, 'TF grosir'), payOf_(v, 'TF reguler'), v.kemb || 0, v.status || '', v.ref || '', v.why || '', v.kasId || '', v.susulan ? 'SUSULAN' : '', a.nama || '', v.ongkir || 0, v.ongWhy || '']);
    var hm = hppMap_(), it = sh_('ITEM');
    if (!exists) {
      var rows = (v.items || []).map(function (i, ix) {
        var hpp = i.sku ? (v.status === 'PEMBALIK' && v.refId ? null : (hm[i.sku] || null)) : null;
        var tot = (i.uq != null && i.up != null) ? Number(i.uq) * Number(i.up) : (Number(i.q) || 0) * (Number(i.p) || 0);
        var ket = (i.uq != null ? i.uq + ' ' + (i.un || 'kemasan') + ' (isi ' + (i.isi || '') + ') @ ' + i.up + (i.why ? ' · ' : '') : '') + (i.why || '');
        return [v.id, ix + 1, d_(v.t), v.toko, v.kasir || '', v.mode || '', i.sku || '', i.n || '', i.q, Math.round((Number(i.p) || 0) * 100) / 100, tot, hpp == null ? '' : hpp, hpp == null ? '' : tot - hpp * i.q, ket, v.status || ''];
      });
      // transaksi pembalik memakai HPP transaksi aslinya
      if (v.status === 'PEMBALIK' && v.refId) {
        var orig = it.getRange('A:A').createTextFinder(String(v.refId)).matchEntireCell(true).findAll();
        var oh = {};
        orig.forEach(function (c) { var r = it.getRange(c.getRow(), 1, 1, 12).getValues()[0]; oh[r[1]] = r[11]; });
        rows.forEach(function (r) { var h = oh[r[1]]; if (h !== '' && h != null) { r[11] = h; r[12] = r[10] - h * r[8]; } });
      }
      if (rows.length) it.getRange(it.getLastRow() + 1, 1, rows.length, 15).setValues(rows);
    } else {
      var cells = it.getRange('A:A').createTextFinder(String(v.id)).matchEntireCell(true).findAll();
      cells.forEach(function (c) { it.getRange(c.getRow(), 15).setValue(v.status || ''); });
    }
    return;
  }
  if (p === 'kas') { if (v) upsertRow_('KAS', v.id, [v.id, toko, v.by, d_(v.t), v.modal, v.why || '']); return; }
  if (p === 'closes') { if (v) upsertRow_('TUTUP KAS', v.id, [v.id, v.kasId, v.toko, v.by, d_(v.t), v.sys, v.fis, v.d, v.why || '', v.ok ? 'YA' : '']); return; }
  if (p === 'out') { if (!v) { deleteRow_('PENGELUARAN', seg.slice(2).join('/')); return; } if (v) upsertRow_('PENGELUARAN', v.id, [v.id, v.toko, v.kasId, d_(v.t), v.amt, v.why || '', v.by || '']); return; }
  if (p === 'setor') { if (!v) { deleteRow_('SETORAN', seg.slice(2).join('/')); return; } if (v) upsertRow_('SETORAN', v.id, [v.id, v.toko, v.kasId, d_(v.t), v.amt, v.why || '', v.by || '', v.ok ? 'DITERIMA' : 'MENUNGGU']); return; }
  if (p === 'loss') { if (v) upsertRow_('LOSS SALE', v.id, [v.id, v.toko, d_(v.t), v.what, v.note || '', v.by || '']); return; }
  if (p === 'mut') {
    if (v) upsertRow_('MUTASI', v.no, [v.no, v.toko, d_(v.t), v.jenis, v.dir === 'in' ? 'MASUK' : 'KELUAR', v.sku, v.n || '', v.q, v.why || '', v.by || '', v.st || 'MENUNGGU', d_(v.okT), v.rj || '']);
    return;
  }
  if (p === 'pending') { if (v) upsertRow_('KOREKSI', v.id, [v.id, v.toko, d_(v.t), v.kind, v.why || '', v.by || '', v.done ? (v.res || 'SELESAI') : 'MENUNGGU']); return; }
  if (p === 'unreg') { if (v) upsertRow_('BELUM TERDAFTAR', v.id, [v.id, v.toko, d_(v.t), v.n, v.p, v.by || '', v.sku || '', v.done ? 'SUDAH DISAMBUNGKAN' : 'MENUNGGU']); return; }
  if (p === 'so') {
    if (v) upsertRow_('SO SESI', toko + ' ' + v.start, [toko + ' ' + v.start, d_(v.start), v.locked ? 'DIKUNCI' : 'BERJALAN', d_(v.lockT), v.sys ? Object.keys(v.sys).length : 0]);
    return;
  }
  if (p === 'sop') {
    var pid = seg[3];
    if (!v) { deleteRow_('SO INPUT', pid); return; }
    upsertRow_('SO INPUT', pid, [pid, toko, d_(seg[2]), v.sku, v.n || '', v.rak, v.q, v.kn || '', v.isi || '', v.L || 0, v.P || 0, d_(v.t), v.by || '', '']);
    return;
  }
  if (p === 'sol') { if (v) upsertRow_('SO LOG', seg[3], [seg[3], toko, d_(seg[2]), v.sku, v.from, v.to == null ? 'dihapus' : v.to, v.note || '', d_(v.t), v.by || '']); return; }
  if (p === 'base') {
    if (!v || !v.base) return;
    var sa = sh_('STOK AWAL'), keep = [], all = sa.getDataRange().getValues();
    for (var i = 1; i < all.length; i++) if (all[i][0] !== toko) keep.push(all[i]);
    Object.keys(v.base).forEach(function (s) { keep.push([toko, s, v.base[s], d_(v.t)]); });
    if (all.length > 1) sa.getRange(2, 1, all.length - 1, 4).clearContent();
    if (keep.length) sa.getRange(2, 1, keep.length, 4).setValues(keep);
    return;
  }
}
