# CXC SMART Q&A

Web pencarian soal dan jawaban dari file Excel. Tampilan futuristik hitam-neon biru.

## Jalankan langsung di HP/komputer
1. Ekstrak ZIP.
2. Buka `index.html` di browser.
3. Untuk membaca `.xlsx` / `.xls`, koneksi internet diperlukan saat pertama kali memuat pustaka SheetJS dari CDN. CSV dapat dibaca tanpa pustaka tersebut.
4. Pilih file Excel, periksa kolom Soal dan Jawaban, lalu klik **Impor ke database**.
5. Ketik soal di kotak pencarian. Hasil diperbarui langsung saat mengetik.

## Upload ke GitHub Pages
1. Buat repository GitHub baru.
2. Upload semua isi folder ini (bukan folder ZIP-nya).
3. Buka Settings → Pages.
4. Pada Build and deployment pilih Deploy from a branch, branch `main`, folder `/root`, lalu Save.
5. Buka alamat GitHub Pages yang diberikan.

## Fitur
- Import XLSX, XLS, CSV (SheetJS CDN untuk Excel).
- Deteksi kolom soal/pertanyaan dan jawaban secara otomatis, bisa dipilih manual.
- Pencarian realtime dengan exact match dan pencocokan kata mirip.
- Jawaban langsung dari data Excel; tidak membuat jawaban baru.
- Alternatif soal serupa, edit/hapus data, tambah manual.
- Export XLSX, backup/pulihkan JSON.
- Penyimpanan lokal browser dengan localStorage.
- Service worker untuk cache aplikasi saat di-host melalui HTTPS.

## Catatan penting
- Data disimpan pada browser/perangkat yang mengimpor. GitHub Pages tidak menyinkronkan data antar HP secara otomatis.
- Jika ingin database yang sama di beberapa perangkat, perlu layanan sinkronisasi/backend atau mekanisme ekspor-impor backup.
- Persentase kecocokan adalah perkiraan kemiripan kata, bukan penilaian AI atau jaminan bahwa makna soal identik. Selalu periksa soal dan jawaban yang ditampilkan.
- Untuk penggunaan offline penuh setelah pemasangan, buka aplikasi sekali saat online agar aset inti tercache. Pembacaan XLSX memakai pustaka CDN; simpan CSV sebagai alternatif offline.


## Tampilan khusus HP
- Antarmuka dibuat mobile-first dan selalu satu kolom.
- Tidak menggunakan sidebar desktop atau memerlukan mode desktop.
- Buka alamat GitHub Pages langsung dari Chrome Android dengan opsi "Situs desktop" dimatikan.
- Untuk pengalaman seperti aplikasi: buka menu Chrome → Tambahkan ke layar utama / Install app (jika tersedia).
