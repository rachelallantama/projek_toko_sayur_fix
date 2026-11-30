<?php

namespace Database\Seeders;

use App\Models\ProfilToko;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Dua akun dashboard. Pelanggan tidak memerlukan akun.
        User::create([
            'name'     => 'Admin Toko',
            'email'    => 'admin@tokosayur.test',
            'password' => 'password',
            'role'     => User::PERAN_ADMIN,
        ]);

        User::create([
            'name'     => 'Pemilik Toko',
            'email'    => 'pemilik@tokosayur.test',
            'password' => 'password',
            'role'     => User::PERAN_PEMILIK,
        ]);

        $this->call([
            KategoriSeeder::class,
            ProdukSeeder::class,
        ]);

        // Tabel singleton: id selalu 1
        ProfilToko::forceCreate([
            'id'              => 1,
            'nama_toko'       => 'Toko Sayur Segar',
            'alamat'          => 'Jl. Contoh No. 1, Bandar Lampung',
            'jam_operasional' => 'Setiap hari, 06.00 - 17.00 WIB',
            'nomor_wa'        => '6281234567890',
            'deskripsi'       => 'Sayur segar langsung dari petani, dipilih setiap pagi. Cek harga dan stok hari ini di sini, lalu pesan lewat WhatsApp.',
        ]);
    }
}
