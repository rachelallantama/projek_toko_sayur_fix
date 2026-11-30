# Catatan Tugas - Toko Sayur

## Pembagian Tugas Kelompok
1. **Ghea Putri Nashirah**
   - Membuat komponen Komponen Pesan Flash (resources/js/Components/PesanFlash.jsx)

2. **Intan Safitri**
   - Membuat Komponen Keadaan Kosong (resources/js/Components/Kosong.jsx), Halaman Daftar Produk + Konfirmasi Hapus (resources/js/Pages/Produk/Index.jsx)

3. **Nova Arundyna Inzani**
   - Membuat Form Tambah/Ubah Produk (resources/js/Pages/Produk/Create.jsx)

4. **Nabila Rahmadiani**
   - Melengkapi Controller Backend (ProdukController.php)

5. **Rachel Inaya Allantama**
   - Membuat Halaman Edit Produk (resources/js/Pages/Produk/Edit.jsx), catatan.md

## Teknologi yang Digunakan
- Laravel
- React
- Inertia.js
- Database PostgreSQL

## Fitur yang Dikerjakan
- Menampilkan daftar produk sayur.
- Menambahkan produk baru.
- Mengubah data produk.
- Menghapus produk dengan konfirmasi.
- Menampilkan pesan keberhasilan dan keadaan kosong.
- Menampilkan validasi kesalahan pada formulir.

## Catatan
Pengerjaan dilakukan secara berkelompok menggunakan satu repositori GitHub. Setiap anggota bertanggung jawab atas bagian yang telah dibagi dan melakukan integrasi kode ke dalam proyek utama.

## Pembaruan: Penyesuaian dengan Dokumen Rancangan
- Halaman pelanggan tanpa login: beranda profil toko, katalog per kategori, pencarian dan filter kategori, detail produk, ulasan, dan tombol "Pesan via WhatsApp" dengan pesan otomatis.
- Dashboard admin dipindah ke `/admin`: produk, kategori, satuan, dan profil toko.
- Perubahan harga produk otomatis dicatat ke `riwayat_hargas` beserta admin yang mengubahnya.
- Pemilik memiliki hak yang sama dengan admin, ditambah halaman Performa dan Akun.
- Foto produk dan logo toko dapat diunggah (jalankan `php artisan storage:link`).
- Seeder disesuaikan: kategori dan satuan sesuai dokumen, produk realistis, contoh riwayat harga dan testimoni.
- Batasan integritas ditambahkan: `harga_lama`/`harga_baru >= 0` dan `profil_tokos` hanya satu baris (`id = 1`).
