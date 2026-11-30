<?php

namespace Database\Seeders;

use App\Models\Kategori;
use App\Models\Produk;
use App\Models\RiwayatHarga;
use App\Models\Satuan;
use App\Models\Testimoni;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProdukSeeder extends Seeder
{
    public function run(): void
    {
        $kategori = Kategori::pluck('id', 'nama');
        $satuan = Satuan::pluck('id', 'nama');

        // [nama, kategori, satuan, harga, stok, deskripsi]
        $data = [
            ['Kangkung', 'Sayuran Hijau', 'ikat', 3000, 40, 'Kangkung darat segar, dipetik pagi hari. Cocok ditumis atau dibuat plecing.'],
            ['Bayam Hijau', 'Sayuran Hijau', 'ikat', 3000, 25, 'Bayam muda berdaun lembut untuk sayur bening.'],
            ['Sawi Hijau', 'Sayuran Hijau', 'ikat', 4000, 4, 'Sawi hijau renyah, enak untuk tumisan dan sup.'],
            ['Brokoli', 'Sayuran Hijau', 'kg', 28000, 12, 'Brokoli segar dengan kuntum padat.'],
            ['Wortel', 'Umbi-umbian', 'kg', 12000, 30, 'Wortel manis berwarna oranye terang.'],
            ['Kentang', 'Umbi-umbian', 'kg', 15000, 50, 'Kentang dieng untuk goreng, rebus, atau sup.'],
            ['Singkong', 'Umbi-umbian', 'kg', 6000, 0, 'Singkong putih pulen. Stok sedang kosong.'],
            ['Tomat', 'Sayuran Buah', 'kg', 12000, 18, 'Tomat merah matang untuk sambal dan jus.'],
            ['Terong Ungu', 'Sayuran Buah', 'kg', 10000, 3, 'Terong ungu mengkilap, daging tebal.'],
            ['Timun', 'Sayuran Buah', 'kg', 7000, 22, 'Timun segar untuk lalapan dan acar.'],
            ['Cabai Merah', 'Bumbu Dapur', 'kg', 45000, 9, 'Cabai merah keriting, pedasnya pas.'],
            ['Bawang Putih', 'Bumbu Dapur', 'kg', 35000, 15, 'Bawang putih kating umbi besar.'],
            ['Bawang Merah', 'Bumbu Dapur', 'kg', 38000, 0, 'Bawang merah brebes. Stok sedang kosong.'],
            ['Jahe', 'Bumbu Dapur', 'kg', 20000, 8, 'Jahe gajah untuk wedang dan bumbu.'],
        ];

        $admin = User::where('role', User::PERAN_ADMIN)->first();
        $produks = [];

        foreach ($data as [$nama, $kat, $sat, $harga, $stok, $deskripsi]) {
            $produks[$nama] = Produk::create([
                'kategori_id'         => $kategori[$kat],
                'satuan_id'           => $satuan[$sat],
                'nama'                => $nama,
                'slug'                => Str::slug($nama),
                'harga'               => $harga,
                'stok'                => $stok,
                'status_ketersediaan' => Produk::statusDariStok($stok),
                'deskripsi'           => $deskripsi,
            ]);
        }

        // Contoh jejak perubahan harga
        foreach ([['Cabai Merah', 40000, 45000], ['Tomat', 10000, 12000], ['Bawang Putih', 38000, 35000]] as [$nama, $lama, $baru]) {
            RiwayatHarga::create([
                'produk_id'   => $produks[$nama]->id,
                'diubah_oleh' => $admin?->id,
                'harga_lama'  => $lama,
                'harga_baru'  => $baru,
            ]);
        }

        // Contoh testimoni pelanggan
        $testimoni = [
            ['Kangkung', 'Bu Sari', 5, 'Segar sekali, dipetik pagi katanya. Langganan tiap minggu.'],
            ['Kangkung', 'Pak Anton', 4, 'Daunnya bagus, cuma kadang cepat habis.'],
            ['Tomat', 'Mbak Rina', 5, 'Merah dan manis, pas untuk sambal.'],
            ['Wortel', 'Bu Dewi', 5, 'Wortelnya manis dan renyah.'],
            ['Cabai Merah', 'Dimas', 4, 'Pedasnya pas, harga mengikuti pasar.'],
            ['Kentang', 'Ibu Lilis', 5, 'Ukurannya seragam dan tidak ada yang busuk.'],
        ];

        foreach ($testimoni as [$nama, $pelanggan, $rating, $komentar]) {
            Testimoni::create([
                'produk_id'      => $produks[$nama]->id,
                'nama_pelanggan' => $pelanggan,
                'rating'         => $rating,
                'komentar'       => $komentar,
            ]);
        }
    }
}
