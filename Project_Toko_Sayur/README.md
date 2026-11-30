# Sistem Informasi Toko Sayur Online

Website company profile toko sayur yang menampilkan katalog, harga, dan ketersediaan stok secara real-time. Pelanggan dapat memantau produk melalui website, sementara transaksi pemesanan tetap dilakukan melalui WhatsApp.

## Tech Stack

| Komponen | Teknologi |
|---|---|
| Backend | Laravel 13 (PHP >= 8.3) |
| Frontend | React (via Inertia.js) |
| Styling | Tailwind CSS |
| Basis Data | PostgreSQL |

## Struktur Basis Data

Proyek ini memiliki 7 tabel utama: `users`, `kategoris`, `satuans`, `produks`, `riwayat_hargas`, `testimonis`, dan `profil_tokos`. Detail lengkap skema (atribut, kunci, relasi, alasan tipe data, dan batasan integritas) ada di **Dokumen Rancangan** pada folder `docs/`.

---

## Panduan Instalasi dari Nol

### 1. Prasyarat

Pastikan sudah terinstall di komputer:

| Kebutuhan | Cek dengan |
|---|---|
| PHP >= 8.3 | `php -v` |
| Composer | `composer -v` |
| Node.js & npm | `node -v` dan `npm -v` |
| PostgreSQL | `psql --version` |
| Git | `git --version` |

Jika belum ada, install dari situs resmi masing-masing: php.net, getcomposer.org, nodejs.org, postgresql.org.

### 2. Clone Repository

```bash
git clone <alamat-repository-ini>
cd toko-sayur-online
```

### 3. Install Dependency PHP

```bash
composer install
```

### 4. Install Dependency JavaScript

```bash
npm install
```

### 5. Konfigurasi Environment

Salin file environment contoh, lalu generate application key:

```bash
cp .env.example .env
php artisan key:generate
```

Buka file `.env`, sesuaikan bagian koneksi database:

```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=toko_sayur
DB_USERNAME=postgres
DB_PASSWORD=isi_password_postgres_kamu
```

> Pastikan extension `pdo_pgsql` dan `pgsql` sudah aktif di `php.ini`.

### 6. Buat Database PostgreSQL

Masuk ke PostgreSQL:

```bash
psql -U postgres
```

Buat database baru, lalu keluar:

```sql
CREATE DATABASE toko_sayur;
\q
```

### 7. Jalankan Migrasi

Perintah ini akan membuat seluruh tabel (`users`, `kategoris`, `satuans`, `produks`, `riwayat_hargas`, `testimonis`, `profil_tokos`) sesuai skema pada Dokumen Rancangan:

```bash
php artisan migrate
```

Jika muncul error urutan foreign key, pastikan tidak ada file migration yang diedit manual timestamp-nya sehingga urutannya menjadi salah (kategoris & satuans harus lebih dulu dari produks; produks harus lebih dulu dari riwayat_hargas & testimonis).

### 8. Jalankan Seeder (Data Contoh)

```bash
php artisan db:seed
```

Atau untuk migrasi ulang dari kosong sekaligus mengisi data contoh dalam satu perintah:

```bash
php artisan migrate:fresh --seed
```

Seeder mengisi kategori, satuan, 14 produk contoh (dengan stok tersedia, menipis, dan habis), contoh riwayat harga, contoh testimoni, dua akun dashboard (admin dan pemilik), dan satu baris profil toko, cukup untuk demo dan presentasi.

Agar foto produk dan logo toko yang diunggah bisa tampil, buat tautan penyimpanan sekali saja:

```bash
php artisan storage:link
```

### 9. Build Asset Frontend

Untuk mode pengembangan (hot reload):

```bash
npm run dev
```

Untuk build produksi:

```bash
npm run build
```

### 10. Jalankan Aplikasi

Buka **dua terminal terpisah**:

```bash
# Terminal 1 — backend Laravel
php artisan serve
```

```bash
# Terminal 2 — frontend React/Vite
npm run dev
```

Akses di `http://127.0.0.1:8000`.

### 11. Akun Login (Contoh dari Seeder)

| Peran | Email | Password |
|---|---|---|
| Admin | admin@tokosayur.test | password |
| Pemilik | pemilik@tokosayur.test | password |

Pelanggan tidak memerlukan akun.

> Segera ganti password ini setelah login pertama kali, terutama sebelum dipakai untuk demo/presentasi ke pengguna nyata.

---

## Tiga Jenis Pengguna dan Hak Akses

| Pengguna | Perlu login | Yang bisa dilakukan | Alamat |
|---|---|---|---|
| Pelanggan | Tidak | Melihat profil toko, katalog per kategori beserta harga dan status stok, mencari dan memfilter, menulis ulasan, memesan lewat tombol WhatsApp | `/`, `/katalog`, `/katalog/{slug}` |
| Admin / Karyawan | Ya | Mengelola produk, kategori, satuan, dan profil toko. Perubahan harga otomatis tercatat di Riwayat Harga | `/admin`, `/admin/produk`, `/admin/kategori`, `/admin/satuan`, `/admin/profil-toko` |
| Pemilik Toko | Ya | Semua yang bisa dilakukan admin, ditambah melihat performa toko (ulasan dan jejak perubahan harga) dan mengelola akun admin | `/admin/performa`, `/admin/akun` |

Hak akses ditegakkan di server: middleware `auth` dan `peran` menjaga halaman, `ProdukPolicy` menjaga tindakan pada produk. Menu yang disembunyikan di antarmuka hanyalah kemudahan, bukan pembatasan.

> Autentikasi memakai sesi bawaan Laravel (`Auth::attempt`) dengan batas percobaan login, bukan paket Breeze. Akun admin baru dibuat oleh pemilik lewat halaman Akun, sehingga tidak ada pendaftaran terbuka.

## Menjalankan Tes

```bash
php artisan test
```

Tes memakai SQLite di memori (lihat `phpunit.xml`), jadi PostgreSQL tidak perlu aktif.

---

## Troubleshooting Umum

| Masalah | Solusi |
|---|---|
| `SQLSTATE[08006] could not connect to server` | Pastikan service PostgreSQL sudah berjalan (`sudo service postgresql start` di Linux, atau cek aplikasi PostgreSQL di Windows/Mac). |
| `password authentication failed for user` | Cocokkan `DB_USERNAME` dan `DB_PASSWORD` di `.env` dengan kredensial PostgreSQL di komputer kamu. |
| Halaman blank / error Vite | Pastikan `npm run dev` sedang berjalan di terminal terpisah selagi `php artisan serve` aktif. |
| `Class "Pgsql" not found` / driver error | Aktifkan extension `pdo_pgsql` dan `pgsql` di `php.ini`, lalu restart server PHP. |
| Foto produk atau logo tidak tampil | Jalankan `php artisan storage:link`, lalu muat ulang halaman. |
| Migration gagal karena tabel sudah ada | Jalankan `php artisan migrate:fresh` untuk drop semua tabel lalu migrasi ulang dari awal (data lama akan hilang). |

---

## Struktur Folder Penting

```
app/Models/                    → Model Kategori, Satuan, Produk, RiwayatHarga, Testimoni, ProfilToko, User
app/Http/Controllers/Publik/   → Halaman pelanggan (beranda, katalog, testimoni)
app/Http/Controllers/Admin/    → Dashboard, kategori, satuan, profil toko, fitur pemilik
app/Http/Middleware/           → PastikanPeran (alias `peran`), HandleInertiaRequests
app/Policies/                  → ProdukPolicy
database/migrations/           → Skema tabel PostgreSQL
database/seeders/              → Data contoh untuk demo
resources/js/pages/            → Halaman React (publik/, admin/, pemilik/, produk/, auth/)
resources/js/Layouts/          → PublicLayout (pelanggan) dan AppLayout (dashboard)
routes/web.php                 → Definisi routing
docs/                  → Dokumen rancangan
```

## Tim & Pembagian Peran

| Nama | Peran Utama |
|---|---|
| Nabila Rahmadiani | Basis data dan model |
| Intan Safitri | Antarmuka dan komponen |
| Nova Arundyna Inzani | Autentikasi dan otorisasi |
| Ghea Putri Nashirah | Uji kebergunaan |
| Rachel Inaya Allantama | Dokumentasi |
