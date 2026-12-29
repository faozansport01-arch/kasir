# Panduan pasang Kasir Faozansport

Waktu yang dibutuhkan: sekitar 30 menit. Tidak perlu paham kode, cukup ikuti urutannya.

Ada 3 bagian:

1. **Server** (Google Apps Script) di akun konten `faozansport.contentcreator@gmail.com`
2. **Aplikasi web** di GitHub Pages (repo ini)
3. **Daftarkan perangkat** (PC kasir, HP karyawan, admin)

---

## 1. Server (Google Apps Script)

Masuk ke Google dengan akun **faozansport.contentcreator@gmail.com**.

### 1a. Buat spreadsheet kasir
1. Buka https://sheets.new, lalu beri nama **KASIR FAOZANSPORT**.
2. Klik menu **Ekstensi › Apps Script**.
3. Di editor yang terbuka, hapus semua isi file `Code.gs`.
4. Buka file [`apps-script/Code.gs`](apps-script/Code.gs) di repo ini, klik tombol **Copy raw file**, lalu tempel ke editor.
5. Klik ikon roda gigi **Setelan project**, centang **Tampilkan file manifes "appsscript.json"**. Kembali ke editor, buka `appsscript.json`, lalu ganti isinya dengan isi [`apps-script/appsscript.json`](apps-script/appsscript.json).
6. Klik **Simpan** (ikon disket).

### 1b. Siapkan tab-tab spreadsheet
1. Di editor Apps Script, pilih fungsi **siapkan** di daftar sebelah tombol ▶, lalu klik **▶ Jalankan**.
2. Google akan meminta izin. Klik **Tinjau izin**, pilih akun konten, lalu **Lanjutan › Buka (tidak aman)**, lalu **Izinkan**. Peringatan ini wajar untuk script buatan sendiri.
3. Kembali ke spreadsheet. Sekarang ada tab PENGATURAN, KARYAWAN, PERANGKAT, DATA, TRANSAKSI, ITEM, dan lainnya.

### 1c. Isi pengaturan
Buka tab **PENGATURAN**:
- **ADMIN_PASSWORD**: wajib diisi. Ini password untuk tombol Admin di aplikasi. Jangan dibagikan ke kasir.
- **KATALOG_ID** dan **HPP_ID** sudah terisi. Akun konten harus punya akses ke kedua file itu: Editor untuk KATALOG, minimal Pelihat untuk HPP KASIR.
- Isi alamat dan kontak toko untuk struk, kalau mau.

**Cek sambungan ke KATALOG dan HPP:** di editor Apps Script, pilih fungsi **cekSambungan**, lalu klik **▶ Jalankan**. Hasilnya muncul di **Log eksekusi** di bagian bawah. Kalau tertulis `KATALOG OK: 1728 barang` dan `HPP KASIR OK`, berarti sambungannya sudah benar.

Buka tab **KARYAWAN**. Daftar kasir kedua toko sudah terisi. Kalau ada karyawan keluar, ganti STATUS menjadi `NONAKTIF`. Jangan hapus barisnya.

### 1d. Terapkan sebagai aplikasi web
1. Di editor Apps Script, klik **Terapkan › Penerapan baru**.
2. Klik ikon roda gigi di samping "Pilih jenis", lalu pilih **Aplikasi web**.
3. Isi:
   - Deskripsi: `Kasir v1`
   - Jalankan sebagai: **Saya (faozansport.contentcreator@gmail.com)**
   - Yang memiliki akses: **Siapa saja**
4. Klik **Terapkan**, lalu **salin URL aplikasi web** yang berakhiran `/exec`.
5. Kirim URL itu ke Claude, atau isi sendiri di file `config.js` (langkah 2c).

> "Siapa saja" di sini berarti server bisa dihubungi dari HP dan PC toko. Data tetap aman: server hanya melayani **perangkat yang sudah disetujui admin**, dan HPP hanya dikirim ke admin.

**Kalau nanti `Code.gs` diperbarui:** tempel isi yang baru, lalu klik **Terapkan › Kelola penerapan › ✏️ Edit › Versi: Versi baru › Terapkan**. Dengan cara ini URL-nya tetap sama.

---

## 2. Aplikasi web (GitHub Pages)

### 2a. Jadikan repo publik
GitHub Pages gratis hanya untuk repo publik. Kode aplikasi tidak berisi data toko: semua data ada di spreadsheet.
1. Buka https://github.com/faozansport01-arch/kasir/settings
2. Gulir ke paling bawah, ke bagian **Danger Zone**, lalu klik **Change visibility › Change to public**.

### 2b. Nyalakan GitHub Pages
1. Buka https://github.com/faozansport01-arch/kasir/settings/pages
2. Di bagian **Build and deployment**, isi Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)**, lalu **Save**.
3. Tunggu 1–2 menit. Alamat aplikasinya akan muncul:
   **https://faozansport01-arch.github.io/kasir/**

### 2c. Isi alamat server
Buka file `config.js`, isi `API_URL` dengan URL `/exec` dari langkah 1d, lalu simpan (commit). Claude juga bisa mengisikannya.

---

## 3. Daftarkan perangkat

### Admin (pertama kali)
1. Buka https://faozansport01-arch.github.io/kasir/ di HP atau laptop admin.
2. Klik **Saya admin (masuk dengan password)**, lalu isi ADMIN_PASSWORD.

### PC / tablet kasir
1. Buka link aplikasi di PC kasir.
2. Pilih **Kasir toko**, pilih tokonya, lalu beri nama perangkat (misalnya "PC kasir depan").
3. Klik **Kirim permintaan ke admin**. Akan muncul kode perangkat 4 huruf.
4. Admin membuka **Admin › Approval › Perangkat baru**, mencocokkan kodenya, lalu klik **Setujui**.

### HP karyawan (Stock Opname / cadangan kasir)
1. Bagikan link aplikasi ke grup karyawan.
2. Karyawan membuka link di HP. Di Chrome, pilih menu **⋮ › Tambahkan ke layar utama**. Di Safari, pilih **Bagikan › Tambah ke Layar Utama**.
3. Pilih **HP Stock Opname karyawan**, pilih toko dan nama sendiri, lalu kirim.
   HP yang dipakai sebagai **cadangan kasir** (kalau PC error atau mati listrik) didaftarkan sebagai **Kasir toko**.
4. Admin menyetujui, bisa juga lewat **Setujui semua permintaan**.

Kalau HP hilang atau karyawan keluar: buka **Admin › Approval › Perangkat aktif**, lalu klik **Cabut**.

---

## Cara kerja data

- Semua perubahan (transaksi, kas, SO, dan lainnya) disimpan di perangkat lalu langsung dikirim ke tab **DATA**. Kalau internet putus, data menunggu di perangkat dan dikirim otomatis saat online. Statusnya terlihat di tombol "● Online · N menunggu kirim".
- Tab TRANSAKSI, ITEM, KAS, TUTUP KAS, SETORAN, PENGELUARAN, LOSS SALE, MUTASI, SO INPUT, SO LOG, dan STOK AWAL dibuat otomatis dan mudah dibaca. **Jangan mengedit tab DATA.**
- HPP terkunci per transaksi di tab ITEM, diambil dari HPP KASIR saat transaksi masuk.
- Harga dan barang diambil dari KATALOG. Kalau KATALOG berubah, tombol **Data barang · Perbarui** di aplikasi berubah merah.

## Kalau ada masalah

| Tampilan | Artinya | Yang dilakukan |
|---|---|---|
| "Alamat server belum diisi" | `config.js` belum diisi | Isi `API_URL` (langkah 2c) |
| Tombol merah "Offline" | Internet putus atau server tidak tersambung | Tetap bisa jualan, data dikirim saat online |
| "Menunggu persetujuan admin" | Perangkat baru | Admin menyetujui di Approval |
| "Password admin salah" | ADMIN_PASSWORD beda | Cek tab PENGATURAN (perubahan terbaca setelah ±1 menit) |
| Data barang kosong | Akun konten belum punya akses ke KATALOG | Bagikan file KATALOG ke akun konten |

## Menghapus data percobaan (reset)

Pakai ini **sekali saja**, setelah selesai mencoba-coba dan sebelum aplikasi dipakai sungguhan. Data yang dihapus tidak bisa dikembalikan.

1. (Opsional) Buat cadangan dulu lewat **File › Buat salinan**.
2. Pastikan tidak ada transaksi asli yang belum terkirim di perangkat mana pun.
3. Buka editor Apps Script, pilih fungsi **resetData**, lalu klik **▶ Jalankan**. Saat pertama dijalankan, fungsi ini membuat baris **KONFIRMASI_RESET** di tab PENGATURAN lalu berhenti.
4. Ketik `RESET` di kolom NILAI baris **KONFIRMASI_RESET**, lalu jalankan **resetData** sekali lagi.
5. Buka ulang aplikasi di semua PC/HP. Data lama di perangkat otomatis ikut terhapus, termasuk antrean yang belum terkirim. Kasir perlu **Mulai kas** lagi.

Yang dihapus: tab DATA, TRANSAKSI, ITEM, KAS, TUTUP KAS, PENGELUARAN, SETORAN, LOSS SALE, MUTASI, KOREKSI, BELUM TERDAFTAR, SO SESI, SO INPUT, SO LOG, STOK AWAL.
Yang **tidak** dihapus: PENGATURAN, KARYAWAN, PERANGKAT. Perangkat tetap disetujui.

**Jangan menghapus baris langsung di tab-tab itu dengan tangan.** Data aslinya ada di tab DATA dan juga tersimpan di setiap perangkat, sehingga akan muncul lagi. Selalu pakai `resetData`.

## Kode masuk (supaya tidak daftar ulang)

Setiap perangkat yang sudah disetujui punya **kode masuk 6 angka**. Kodenya tampil di menu awal atau di layar SO, dan admin bisa melihatnya di Admin › Approval › Perangkat aktif.
Kalau aplikasi tiba-tiba minta daftar lagi, ketik kode itu di "Sudah pernah terdaftar? Masuk dengan kode". Tidak perlu persetujuan admin lagi.
Ini bisa terjadi kalau aplikasi dibuka dari link WhatsApp, dari browser lain, lewat mode samaran, atau setelah data browser dihapus.
Kalau admin menekan Cabut pada perangkat itu, semua browser yang masuk dengan kode yang sama ikut tercabut.
Perangkat admin tidak memakai kode. Cukup masuk sekali dengan password, dan mode admin tetap aktif walaupun halaman dimuat ulang.

## Barang yang belum ada di sistem saat SO

Di layar hitung SO ada tombol "+ Barang tidak ada di daftar?". Tulis nama barangnya, lalu hitung seperti biasa.
Barang ini masuk ke tab SO INPUT dengan SKU berawalan BARU-, dan muncul di Admin › SO di bagian "Barang belum terdaftar".
Barang ini juga dimasukkan ke sheet "Belum terdaftar" di file hasil SO, tetapi tidak ikut stok sistem.

## Desain baru (mulai 28 Des 2026 jadi alamat utama)

Sejak 28 Des 2026, alamat utama **…/kasir/** sudah memakai desain baru. Versi lama tetap tersedia sebagai cadangan di **https://faozansport01-arch.github.io/kasir/lama/**, dengan data yang sama.

### Catatan sebelumnya: versi baru di alamat uji

Alamat versi baru: **https://faozansport01-arch.github.io/kasir/baru/**
- Versi baru memakai server dan data yang sama dengan aplikasi lama. Aplikasi lama di `…/kasir/` tetap jalan seperti biasa.
- Perangkat yang sudah terdaftar tidak perlu daftar ulang, selama dibuka di browser yang sama.
- Jangan buka versi lama dan versi baru bersamaan di dua tab pada satu perangkat. Pakai salah satu saja.
- Isi versi baru:
  - Menu kiri berwarna: Widget, Kasir, Penjualan, Loss sale, Stock, Laporan.
  - PIC per transaksi di keranjang. Omzet per karyawan dihitung dari PIC.
  - Menu admin menampilkan kedua toko jadi satu: Widget, Penjualan (ACC dan rincian barang), Stock (kunci SO per toko), Approval, dan Laporan (periode bebas, unduh Excel).
  - Ada pilihan nama admin Puspa atau Lala. Password admin sama untuk semua admin.

Supaya target omzet dan nama admin muncul:
1. Tempel ulang Code.gs, lalu jalankan fungsi `siapkan` sekali. Baris TARGET_SPORTSMART, TARGET_TOKO_ATAS dan ADMIN_NAMA otomatis ditambahkan ke tab PENGATURAN, dan isi yang lama tidak berubah.
2. Isi target omzet per bulan dalam rupiah, misalnya 140000000.
3. Terapkan › Kelola deployment › Versi baru.

Kalau ada masalah di versi baru, buka lagi alamat lama. Datanya tetap sama.

## Impor penjualan lama (1–26 Des 2026, sebelum SO)

Untuk rekap laporan saja: omzet, omzet per PIC, barang terjual, cara bayar, laba, dan unduhan Excel. **Tidak mengubah stok dan kas.**

1. Unduh template: Admin › Laporan › kartu "Impor penjualan lama" › Unduh template (file `template/Template_Impor_Penjualan.xlsx`).
2. Isi sheet **Penjualan** dari spreadsheet lama (petunjuk ada di sheet Petunjuk, contoh di sheet Contoh). Simpan sebagai .xlsx.
3. Di perangkat admin: Laporan › Pilih file Excel › cek pratinjau (omzet per hari, baris dilewati, nama barang tidak ketemu) › Simpan.
4. Biarkan aplikasi terbuka sampai "0 menunggu kirim". Unggah ulang file yang sama = diperbarui, tidak dobel.
5. Tanggal mulai SO toko (atau 27 Des ke atas) ditolak otomatis. Transaksi impor ber-ID `IMP-…` dan tidak bisa dikoreksi/retur di kasir.
6. **Batalkan impor:** kartu Impor penjualan lama › "Batalkan impor <toko>" menghapus semua transaksi, setoran, dan pengeluaran hasil impor toko itu (ID `IMP-…`). Transaksi asli dari aplikasi tidak terhapus. Supaya baris di sheet TRANSAKSI/ITEM/SETORAN/PENGELUARAN ikut terhapus, tempel ulang Code.gs terbaru lalu Kelola deployment › Versi baru.

## Ongkir

Di keranjang kasir ada kolom **Ongkir** + keterangan (mis. "JNE ke Sleman"). Ongkir ditambahkan ke total yang dibayar pembeli dan tercetak di struk (Total barang · Ongkir · TOTAL BAYAR), tetapi **tidak masuk omzet barang/laba**. Uangnya tetap masuk cara bayar (Tunai/QRIS/TF) dan kas laci kalau tunai. Kalau ongkir dibayarkan ke kurir dari laci, catat sebagai Pengeluaran. Di sheet TRANSAKSI ada kolom ONGKIR dan KET ONGKIR (tempel ulang Code.gs lalu jalankan siapkan sekali). Template impor punya kolom ONGKIR (isi sekali per nota).
