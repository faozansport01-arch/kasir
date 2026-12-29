from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.comments import Comment
from openpyxl.utils import get_column_letter as CL
F='Arial'
wb=Workbook();ws=wb.active;ws.title='Penjualan'
H=['TANGGAL','JAM','TOKO','PIC','SKU','NAMA BARANG','QTY','SATUAN','HARGA SATUAN','DISKON','CARA BAYAR','BAYAR KE-2','JUMLAH BAYAR KE-2','ONGKIR','ECERAN/GROSIR','NO NOTA','KETERANGAN','TOTAL (cek)']
W=[13,8,13,12,15,36,7,11,14,11,13,13,16,11,14,10,26,14]
need={'TANGGAL','TOKO','NAMA BARANG','QTY','HARGA SATUAN','CARA BAYAR'}
notes={'TANGGAL':'Wajib. dd/mm/yyyy, 01/12/2026 s.d. 26/12/2026. Boleh juga tanggal+jam sekaligus (kolom WAKTU lama).',
 'JAM':'Jam transaksi hh:mm. Baris dengan jam + PIC + cara bayar sama digabung jadi 1 transaksi.',
 'TOKO':'Wajib: Sportsmart atau Toko Atas.','PIC':'Nama kasir yang melayani (kolom SHIFT lama).',
 'SKU':'Boleh kosong. Kalau kosong, aplikasi mencocokkan NAMA BARANG ke KATALOG.',
 'NAMA BARANG':'Wajib. Kolom NAMA PRODUK lama.','QTY':'Wajib, angka > 0, sesuai SATUAN.',
 'SATUAN':'PCS atau KEMASAN (lusin/slop sesuai katalog). Kosong = PCS.',
 'HARGA SATUAN':'Wajib. Harga per 1 satuan (per pcs atau per kemasan), sebelum diskon.',
 'DISKON':'Potongan rupiah untuk baris ini. Kosong = 0.',
 'CARA BAYAR':'Wajib: Tunai, QRIS, TF grosir, TF reguler. Tulisan lama (CASH, TF, Transfer) juga dibaca.',
 'BAYAR KE-2':'Hanya untuk split bayar dalam 1 baris/nota: cara bayar kedua (Tunai, QRIS, TF grosir, TF reguler).',
 'JUMLAH BAYAR KE-2':'Rupiah yang dibayar dengan BAYAR KE-2. Sisanya dianggap dibayar dengan CARA BAYAR. Isi sekali saja per nota.',
 'ONGKIR':'Ongkos kirim yang ditagih ke pembeli untuk nota ini (isi sekali per nota). Ditambahkan ke CARA BAYAR baris ini, TIDAK masuk omzet barang.',
 'ECERAN/GROSIR':'Kosong = Eceran.','NO NOTA':'Opsional. Baris dengan tanggal + no nota sama jadi 1 transaksi (untuk nota beberapa barang dengan cara bayar berbeda).',
 'KETERANGAN':'Opsional.','TOTAL (cek)':'Otomatis = QTY × HARGA SATUAN − DISKON + ONGKIR. Tidak dibaca aplikasi, hanya untuk mencocokkan dengan TOTAL HARGA lama.'}
for i,(h,w) in enumerate(zip(H,W),1):
    c=ws.cell(1,i,h);c.font=Font(name=F,bold=True,color='FFFFFF',size=10);c.alignment=Alignment(horizontal='center',vertical='center',wrap_text=True)
    c.fill=PatternFill('solid',fgColor='B42318' if h in need else ('6B7280' if h=='TOTAL (cek)' else ('5B4BAF' if h in ('BAYAR KE-2','JUMLAH BAYAR KE-2','ONGKIR') else '1F2937')))
    c.comment=Comment(notes[h],'Kasir Faozansport');ws.column_dimensions[CL(i)].width=w
ws.row_dimensions[1].height=32;ws.freeze_panes='A2';ws.auto_filter.ref='A1:R1'
N=6000;base=Font(name=F,size=10);grey=Font(name=F,size=10,color='6B7280')
for r in range(2,N+2):
    ws.cell(r,1).number_format='dd/mm/yyyy';ws.cell(r,2).number_format='hh:mm'
    for c in (9,10,13,14):ws.cell(r,c).number_format='#,##0'
    ws.cell(r,18).number_format='#,##0;-#,##0;'
    ws.cell(r,18).value=f'=IF(OR(G{r}="",I{r}=""),"",G{r}*I{r}-N(J{r})+N(N{r}))';ws.cell(r,18).font=grey
    for c in range(1,18):ws.cell(r,c).font=base
def dv(cols,vals,msg):
    d=DataValidation(type='list',formula1='"'+','.join(vals)+'"',allow_blank=True,showErrorMessage=False);d.prompt=msg;d.showInputMessage=True;ws.add_data_validation(d)
    for col in cols:d.add(f'{col}2:{col}{N+1}')
dv(['C'],['Sportsmart','Toko Atas'],'Pilih toko');dv(['D'],['Riris','Syifa','Galih','Adhon','Melinda','Aries','Dava'],'Nama kasir (boleh ketik nama lain)')
dv(['H'],['PCS','KEMASAN'],'PCS atau KEMASAN');dv(['K','L'],['Tunai','QRIS','TF grosir','TF reguler'],'Cara bayar');dv(['O'],['Eceran','Grosir'],'Eceran atau Grosir')
k=wb.create_sheet('Kas lama')
KH=['TANGGAL','JAM','TOKO','JENIS','OLEH','JUMLAH','KETERANGAN'];KW=[13,8,13,14,14,14,40]
kn={'TANGGAL':'Wajib. dd/mm/yyyy (1–26 Des 2026).','JAM':'Opsional hh:mm.','TOKO':'Wajib: Sportsmart atau Toko Atas.','JENIS':'Wajib: Setoran (setor tunai ke kantor) atau Pengeluaran (biaya toko dari laci).','OLEH':'Nama kasir/penyetor.','JUMLAH':'Wajib. Rupiah (kolom KELUAR lama).','KETERANGAN':'Mis. setor minggu ke-1, beli galon, parkir.'}
for i,(h,w) in enumerate(zip(KH,KW),1):
    c=k.cell(1,i,h);c.font=Font(name=F,bold=True,color='FFFFFF',size=10);c.alignment=Alignment(horizontal='center',vertical='center');c.fill=PatternFill('solid',fgColor='B42318' if h in ('TANGGAL','TOKO','JENIS','JUMLAH') else '1F2937');c.comment=Comment(kn[h],'Kasir Faozansport');k.column_dimensions[CL(i)].width=w
k.freeze_panes='A2';k.row_dimensions[1].height=24
for r in range(2,1002):
    k.cell(r,1).number_format='dd/mm/yyyy';k.cell(r,2).number_format='hh:mm';k.cell(r,6).number_format='#,##0'
    for c in range(1,8):k.cell(r,c).font=base
for col,vals,msg in [('C',['Sportsmart','Toko Atas'],'Pilih toko'),('D',['Setoran','Pengeluaran'],'Setoran atau Pengeluaran'),('E',['Riris','Syifa','Galih','Adhon','Melinda','Aries','Dava'],'Nama (boleh ketik lain)')]:
    d=DataValidation(type='list',formula1='"'+','.join(vals)+'"',allow_blank=True,showErrorMessage=False);d.prompt=msg;d.showInputMessage=True;k.add_data_validation(d);d.add(f'{col}2:{col}1001')
p=wb.create_sheet('Petunjuk');p.column_dimensions['A'].width=4;p.column_dimensions['B'].width=120
T=[('Template Impor Penjualan · Kasir Faozansport',1),
('Untuk memasukkan penjualan 1–26 Desember 2026 dari spreadsheet lama ke aplikasi kasir. Hanya untuk rekap laporan: omzet, omzet per PIC, barang terjual, cara bayar, laba, dan unduhan Excel. Data impor TIDAK mengubah stok dan kas.',0),
('',0),('Cara isi',1),
('1. Isi sheet "Penjualan": satu baris = satu barang terjual. Jangan ubah, hapus, atau pindah baris judul (baris 1).',0),
('2. Kolom judul merah wajib diisi: TANGGAL, TOKO, NAMA BARANG, QTY, HARGA SATUAN, CARA BAYAR. Arahkan kursor ke judul kolom untuk melihat penjelasannya.',0),
('3. Dari spreadsheet lama, salin per kolom (Tempel khusus › Nilai saja):',0),
('     SHIFT → PIC   ·   WAKTU → TANGGAL (boleh tanggal+jam, JAM boleh kosong)   ·   NAMA PRODUK → NAMA BARANG   ·   satuan → SATUAN   ·   QTY → QTY',0),
('     HARGA → HARGA SATUAN   ·   DISKON → DISKON   ·   SISTEM BAYAR → CARA BAYAR   ·   KET → KETERANGAN   ·   isi TOKO di semua baris (Sportsmart / Toko Atas)',0),
('     KATEGORI, KELUAR, dan LOSS SALE tidak perlu disalin. Baris yang hanya berisi KELUAR (pengeluaran kas) jangan ikut disalin.',0),
('4. SKU boleh kosong: aplikasi mencocokkan NAMA BARANG ke KATALOG. Nama yang tidak ketemu tetap masuk omzet sebagai "Barang belum terdaftar". Supaya masuk rekap per barang, isi SKU-nya (salin dari spreadsheet KATALOG).',0),
('5. Penggabungan transaksi: baris dengan TOKO + TANGGAL + JAM + PIC + CARA BAYAR + ECERAN/GROSIR yang sama dijadikan 1 transaksi.',0),
('6. SPLIT PEMBAYARAN (1 nota dibayar dengan 2 cara):',1),
('     a) Nota beberapa barang, tiap barang dibayar dengan cara berbeda: isi NO NOTA yang sama di baris-baris itu, CARA BAYAR sesuai masing-masing baris.',0),
('     b) Satu barang/nota dibayar sebagian-sebagian (mis. total 200.000 = 150.000 Tunai + 50.000 QRIS): CARA BAYAR = Tunai, BAYAR KE-2 = QRIS, JUMLAH BAYAR KE-2 = 50000. Sisa 150.000 otomatis jadi Tunai.',0),
('        Kalau notanya beberapa baris, isi NO NOTA sama dan tulis BAYAR KE-2 + JUMLAH BAYAR KE-2 di SATU baris saja.',0),
('7. ONGKIR: kalau nota disertai ongkos kirim yang ditagih ke pembeli, isi kolom ONGKIR sekali per nota. Ongkir ditambahkan ke uang masuk (cara bayar) tapi TIDAK dihitung sebagai omzet barang. Kalau ongkir dibayarkan ke kurir dari laci, catat sebagai Pengeluaran di sheet Kas lama.',0),
('8. Kolom TOTAL (cek) terisi otomatis. Bandingkan jumlahnya dengan TOTAL HARGA di spreadsheet lama sebelum diimpor.',0),
('9. Simpan sebagai .xlsx (Google Sheets: File › Download › Microsoft Excel).',0),
('10. KAS LAMA (opsional, sheet "Kas lama"): salin isi kolom KELUAR lama satu baris per catatan. JENIS = Setoran (setor tunai ke kantor) atau Pengeluaran (biaya toko dari laci: galon, parkir, dll). Hanya untuk laporan (tabel pengeluaran & setoran di laporan karyawan), TIDAK mengubah kas. Setoran langsung berstatus Diterima (data lama).',0),
('',0),('Cara impor di aplikasi',1),
('1. Buka aplikasi di perangkat admin › Laporan (atau Penjualan) › tombol "⇪ Impor penjualan lama" › Pilih file Excel.',0),
('2. Cek pratinjau: jumlah transaksi dan omzet per toko + per cara bayar, omzet per hari (cocokkan dengan spreadsheet lama), baris yang dilewati, nama barang yang tidak ketemu atau dicocokkan mirip.',0),
('3. Kalau ada yang salah, perbaiki di file lalu pilih file lagi. Kalau sudah cocok, tekan "Simpan N transaksi ke aplikasi" dan biarkan aplikasi terbuka sampai status menunggu kirim = 0.',0),
('4. Mengunggah file yang sama lagi akan memperbarui data, tidak menggandakan. Jangan mengganti TANGGAL/JAM/PIC/CARA BAYAR/NO NOTA baris yang sudah diimpor, karena itu dianggap transaksi baru.',0),
('5. Tanggal yang sudah masuk masa SO ditolak otomatis. Jangan impor penjualan yang sudah diinput di aplikasi kasir, supaya omzet tidak dobel.',0),
('',0),('Contoh pengisian: lihat sheet "Contoh" (jangan disalin ke sheet Penjualan).',0)]
for r,(t,b) in enumerate(T,1):
    c=p.cell(r,2,t);c.font=Font(name=F,size=13 if r==1 else 10,bold=bool(b));c.alignment=Alignment(wrap_text=True,vertical='top')
c=wb.create_sheet('Contoh')
ex=[H[:17],['01/12/2026','09:15','Sportsmart','Riris','','Tapping 3,8 cm',2,'PCS',18000,0,'Tunai','','','','Eceran','',''],
['01/12/2026','09:15','Sportsmart','Riris','','Shuttlecock Pahing',1,'KEMASAN',140000,5000,'Tunai','','','','Eceran','','diskon langganan'],
['01/12/2026','10:02','Toko Atas','Adhon','STK-GK','Sarung tangan kiper',1,'PCS',120000,0,'QRIS','','','','Eceran','7',''],
['01/12/2026','10:05','Toko Atas','Adhon','','Kaos kaki bola',3,'PCS',15000,0,'Tunai','','','','Eceran','7','split cara (a): no nota sama'],
['02/12/2026','13:40','Sportsmart','Syifa','','Raket badminton',1,'PCS',200000,0,'Tunai','QRIS',50000,'','Eceran','','split cara (b): 150.000 Tunai + 50.000 QRIS'],
['03/12/2026','15:20','Sportsmart','Galih','','Bola futsal',1,'PCS',250000,0,'TF reguler','','',15000,'Eceran','','dikirim JNE: ongkir 15.000 ditagih ke pembeli']]
for i,row in enumerate(ex,1):
    for j,v in enumerate(row,1):
        d=c.cell(i,j,v);d.font=Font(name=F,size=10,bold=(i==1),color='FFFFFF' if i==1 else '000000')
        if i==1:d.fill=PatternFill('solid',fgColor='1F2937')
        if j in (9,10,13,14) and i>1:d.number_format='#,##0'
for j,w in enumerate(W[:17],1):c.column_dimensions[CL(j)].width=w
c.cell(8,1,'Baris 2–3 = 1 transaksi (jam, PIC, cara bayar sama). Baris 4–5 = split cara (a) karena NO NOTA sama. Baris 6 = split cara (b). Baris 7 = transaksi dengan ongkir.').font=Font(name=F,size=10,italic=True)
c.cell(10,1,'Contoh sheet Kas lama:').font=Font(name=F,size=10,bold=True)
for i,row in enumerate([KH,['07/12/2026','20:30','Sportsmart','Setoran','Riris',1500000,'setor minggu ke-1'],['08/12/2026','10:00','Toko Atas','Pengeluaran','Adhon',20000,'beli galon']],11):
    for j,v in enumerate(row,1):
        d=c.cell(i,j,v);d.font=Font(name=F,size=10,bold=(i==11),color='FFFFFF' if i==11 else '000000')
        if i==11:d.fill=PatternFill('solid',fgColor='1F2937')
        if j==6 and i>11:d.number_format='#,##0'
wb.move_sheet('Kas lama',offset=0)
wb.active=0;wb.save('template/Template_Impor_Penjualan.xlsx')
