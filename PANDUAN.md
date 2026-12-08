# Cara memasang undangan

## 1. Siapkan tabel
1. Buka sheets.google.com, buat spreadsheet baru.
2. File > Impor > Upload `template.csv`. Pilih "Ganti sheet saat ini" dan matikan opsi mengubah teks menjadi angka, tanggal, dan formula.
3. Setelah impor, pilih seluruh kolom B, lalu Format > Angka > Teks biasa. Ini menjaga angka 0 di depan nomor rekening dan WhatsApp.
4. Ganti atau kosongkan **setiap** baris kolom `isi`. Isi bawaan adalah contoh fiktif dan akan tampil ke tamu bila dibiarkan. Jangan ubah kolom `data`.

Wajib diisi: `nama_wanita`, `nama_pria`, `tanggal_acara` (contoh 2027-02-20). Isian lain yang kosong akan disembunyikan.

Format isian:
- `tanggal_acara`: tahun-bulan-tanggal. Bentuk dengan garis miring dibaca tanggal/bulan/tahun.
- `jam_mulai`, `jam_selesai`: 24 jam, contoh 10:00. Dipakai hitung mundur dan kalender; bila kosong dianggap mulai 08:00, selama 2 jam.
- `zona`: WIB, WITA, atau WIT. Bila kosong dianggap WIB.
- `link_peta`: link dari tombol Bagikan di Google Maps.
- `wa_konfirmasi`: satu nomor WhatsApp.

## 2. Publikasikan tabel
1. File > Bagikan > Publikasikan ke web.
2. Pilih sheet yang dipakai (bukan seluruh dokumen) dan format "Nilai yang dipisahkan koma (.csv)".
3. Klik Publikasikan dan salin link-nya.

**Siapa pun yang punya link ini bisa membaca tabelnya, dan link-nya terlihat dari halaman undangan.** Jangan simpan data pribadi lain di spreadsheet itu.

## 3. Hubungkan
Buka `config.js` dengan Notepad atau editor teks, tempel link di antara tanda kutip, lalu simpan.

## 4. Foto
- Cara mudah: buat folder `foto` di samping `index.html`, lalu isi tabel dengan misalnya `foto/sampul.jpg`. Huruf besar dan kecil harus sama persis.
- Atau pakai link gambar langsung yang berawalan `https://`.
- Link halaman Google Drive biasa tidak dipakai.
- Kecilkan foto (lebar sekitar 1200 px) supaya cepat dibuka.

## 5. Unggah ke Netlify
1. Ekstrak file zip.
2. Buka app.netlify.com/drop, masuk atau daftar, lalu seret folder undangan ke sana.
3. Salin link yang diberikan. Mengganti file atau foto berarti mengunggah ulang folder ke situs yang sama (menu Deploys).

## 6. Coba sebelum disebar
- Buka di HP. Ubah satu nama di tabel, tunggu beberapa menit, muat ulang.
- Tekan tombol peta, kalender, salin, dan WhatsApp.
- Link per tamu: tambahkan `?to=Budi+Santoso` di akhir alamat. Tanda `&` dalam nama ditulis `%26`, contoh `?to=Budi+%26+Ani`.

Nama menu Google dan Netlify bisa sedikit berbeda dari yang tertulis di sini.

## Kalau muncul "Undangan belum bisa dimuat"
Periksa link di `config.js` (harus berakhiran format csv), status publikasi tabel, tiga isian wajib, serta format jam dan zona.
