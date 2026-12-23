# Kasir Faozansport

Aplikasi kasir dan stock opname untuk toko **Sportsmart** dan **Toko Atas**.

- Aplikasi web (PWA): `index.html`, bisa dipasang di layar utama HP/PC, tetap jalan saat offline.
- Server: Google Apps Script + Google Sheets (`apps-script/`).
- Pemasangan: lihat **[PANDUAN.md](PANDUAN.md)**.

Tidak ada data toko di repo ini. Transaksi, HPP, rekening, dan data karyawan hanya ada di spreadsheet KASIR FAOZANSPORT.

## Struktur

| File | Isi |
|---|---|
| `index.html` | Aplikasi (kasir, stock opname, admin) |
| `config.js` | Alamat server (`API_URL`) |
| `sw.js`, `manifest.webmanifest`, `icons/` | Supaya bisa dipasang dan dibuka offline |
| `lib/xlsx.full.min.js` | Pembuat file Excel hasil SO (SheetJS) |
| `apps-script/Code.gs` | Server: perangkat, katalog, sinkron data, salinan tab |
| `test/fake-gas.js` | Simulasi Apps Script untuk uji di komputer |
