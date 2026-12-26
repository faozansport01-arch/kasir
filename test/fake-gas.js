// Simulasi Google Apps Script (SpreadsheetApp dkk.) untuk menguji Code.gs di komputer.
// Jalankan: node test/fake-gas.js  -> server http://localhost:8787 meniru URL /exec
const fs = require('fs'), vm = require('vm'), http = require('http'), crypto = require('crypto'), path = require('path');

function A1toCol(a) { return a.replace(/[0-9:]/g, '').split('').reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0); }
class Sheet {
  constructor(name) { this.name = name; this.d = []; }
  getName() { return this.name; }
  getLastRow() { let n = this.d.length; while (n > 0 && this.d[n - 1].every(v => v === '' || v == null)) n--; return n; }
  getLastColumn() { return Math.max(0, ...this.d.map(r => r.length)); }
  _ensure(r, c) { while (this.d.length < r) this.d.push([]); for (let i = 0; i < r; i++) while (this.d[i].length < c) this.d[i].push(''); }
  getRange(a, b, c, d) {
    if (typeof a === 'string') { const col = A1toCol(a.split(':')[0]); return new Range(this, 1, col, Math.max(1, this.getLastRow()), 1, true); }
    return new Range(this, a, b, c || 1, d || 1);
  }
  getDataRange() { return new Range(this, 1, 1, Math.max(1, this.getLastRow()), Math.max(1, this.getLastColumn())); }
  appendRow(row) { const r = this.getLastRow() + 1; this._ensure(r, row.length); this.d[r - 1] = row.slice(); while (this.d[r - 1].length < this.getLastColumn()) this.d[r - 1].push(''); return this; }
  deleteRow(r) { this.d.splice(r - 1, 1); }
  setFrozenRows() { }
}
class Range {
  constructor(sh, r, c, nr, nc, col) { Object.assign(this, { sh, r, c, nr, nc, col }); }
  getRow() { return this.r; }
  getValues() { const o = []; for (let i = 0; i < this.nr; i++) { const row = []; for (let j = 0; j < this.nc; j++) { const v = (this.sh.d[this.r - 1 + i] || [])[this.c - 1 + j]; row.push(v == null ? '' : v); } o.push(row); } return o; }
  getValue() { return this.getValues()[0][0]; }
  getFormulas() { return this.getValues().map(r => r.map(v => typeof v === 'string' && v.startsWith('=') ? v : '')); }
  setValues(v) { this.sh._ensure(this.r + v.length - 1, this.c + v[0].length - 1); v.forEach((row, i) => row.forEach((x, j) => { this.sh.d[this.r - 1 + i][this.c - 1 + j] = x; })); return this; }
  setValue(x) { return this.setValues([[x]]); }
  clearContent() { for (let i = 0; i < this.nr; i++) for (let j = 0; j < this.nc; j++) if (this.sh.d[this.r - 1 + i]) this.sh.d[this.r - 1 + i][this.c - 1 + j] = ''; return this; }
  setFontWeight() { return this; } setWrap() { return this; }
  createTextFinder(t) {
    const rg = this; let whole = false;
    const cells = () => { const out = []; const last = rg.sh.getLastRow(); for (let i = 1; i <= last; i++) { const v = String((rg.sh.d[i - 1] || [])[rg.c - 1] ?? ''); if (whole ? v === String(t) : v.includes(String(t))) out.push(new Range(rg.sh, i, rg.c, 1, 1)); } return out; };
    const f = { matchEntireCell(x) { whole = x; return f; }, findNext() { return cells()[0] || null; }, findAll() { return cells(); } };
    return f;
  }
}
class Spreadsheet {
  constructor() { this.sheets = []; }
  getSheetByName(n) { return this.sheets.find(s => s.name === n) || null; }
  insertSheet(n) { const s = new Sheet(n); this.sheets.push(s); return s; }
  getSheets() { return this.sheets; }
  deleteSheet(s) { this.sheets = this.sheets.filter(x => x !== s); }
}
function makeEnv(external) {
  const main = new Spreadsheet(); main.insertSheet('Sheet1');
  const cache = new Map(), props = new Map();
  const ctx = {
    SpreadsheetApp: { getActiveSpreadsheet: () => main, openById: id => { if (!external[id]) throw new Error('File tidak ditemukan ' + id); return external[id]; } },
    CacheService: { getScriptCache: () => ({ get: k => cache.has(k) ? cache.get(k) : null, put: (k, v) => cache.set(k, v), putAll: o => Object.entries(o).forEach(([k, v]) => cache.set(k, v)), remove: k => cache.delete(k), removeAll: a => a.forEach(k => cache.delete(k)) }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => props.get(k) || null, setProperty: (k, v) => props.set(k, v) }) },
    LockService: { getScriptLock: () => ({ waitLock() { }, releaseLock() { } }) },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: s => ({ s, setMimeType() { return this; } }) },
    Utilities: { DigestAlgorithm: { MD5: 'md5' }, computeDigest: (a, s) => [...crypto.createHash('md5').update(s).digest()], base64EncodeWebSafe: b => Buffer.from(b.map(x => x & 255)).toString('base64url') },
    Logger: { log: console.log }, console, Date, JSON, Math, Object, String, Number, Array, Error
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../apps-script/Code.gs'), 'utf8'), ctx);
  return { ctx, main, cache };
}
function sampleExternal() {
  const kat = new Spreadsheet(), k = kat.insertSheet('KATALOG');
  k.appendRow(['SKU', 'NAMA BARANG', 'NAMA ACCURATE', 'KATEGORI', 'HARGA TOKO ATAS', 'HARGA SPORTSMART', 'KEMASAN', 'ISI (PCS)', 'HARGA KEMASAN', 'HARGA PAKET 2', 'ISI PAKET 2 (PCS)', 'STATUS', 'GAMBAR']);
  [['RMKALT01KU', 'ROMPI KALEA TIPE 01 KUNING', '', 'Rompi', 25000, 25000, 'Lusin', 12, 140000, '', '', 'AKTIF', 'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz12345/view?usp=sharing'],
   ['KNP-V2-HTM', 'KNEEPAD V2 HITAM', '', 'Kneepad', 65000, 65000, '', '', '', '', '', 'AKTIF', ''],
   ['TAP-38', 'TAPPING 3,8 CM', '', 'Tapping', 18000, 18000, '', '', '', '', '', 'AKTIF', '=IMAGE("https://example.com/tap.jpg")'],
   ['STK-GK', 'SARUNG TANGAN KIPER', '', 'Sarung tangan', 125000, 120000, '', '', '', '', '', 'AKTIF', ''],
   ['SC-0001', 'SHUTTLECOCK PAHING', '', 'Shuttlecock', 12000, 12000, 'Slop', 12, 135000, '', '', 'AKTIF', ''],
   ['GRP-TPS', 'GRIP RAKET TIPIS', '', 'Raket & grip', 10000, 10000, '', '', '', '', '', 'NONAKTIF', '']].forEach(r => k.appendRow(r));
  const hpp = new Spreadsheet(), h = hpp.insertSheet('HPP');
  h.appendRow(['SKU', 'NAMA BARANG', 'HPP (MODAL TERBESAR)', 'SUMBER']);
  [['RMKALT01KU', '', 8200, ''], ['KNP-V2-HTM', '', 42000, ''], ['TAP-38', '', 11000, ''], ['STK-GK', '', 80000, '']].forEach(r => h.appendRow(r));
  return { '10230sQxdAnWxLCwNeCEFIv-twchQzxVt68QXm6oTLOk': kat, '1Dx9Rnm8ekQ_c3HquCIJqMUyOd0MJaIrD2Hj4RCsG_bo': hpp };
}
module.exports = { makeEnv, sampleExternal };

if (require.main === module) {
  const env = makeEnv(sampleExternal());
  env.ctx.siapkan();
  // isi password admin
  const set = env.main.getSheetByName('PENGATURAN');
  set.d.forEach(r => { if (r[0] === 'ADMIN_PASSWORD') r[1] = 'rahasia123'; });
  const port = +process.env.PORT || 8787;
  http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    if (req.method === 'OPTIONS') { res.setHeader('Access-Control-Allow-Headers', '*'); res.end(); return; }
    if (req.url.startsWith('/reset')) { env.main.getSheetByName('PENGATURAN').d.forEach(r => { if (r[0] === 'KONFIRMASI_RESET') r[1] = 'RESET'; }); try { res.end(env.ctx.resetData()); } catch (e) { res.end('ERR ' + e.message); } return; }
    if (req.url.startsWith('/dump')) { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(Object.fromEntries(env.main.sheets.map(s => [s.name, s.d])))); return; }
    let body = ''; req.on('data', c => body += c); req.on('end', () => {
      const out = req.method === 'POST' ? env.ctx.doPost({ postData: { contents: body } }) : env.ctx.doGet({});
      res.setHeader('Content-Type', 'application/json'); res.end(out.s);
    });
  }).listen(port, () => console.log('fake GAS on ' + port));
}
