<?php

namespace Database\Factories;

use App\Models\Kategori;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class ProdukFactory extends Factory
{
    public function definition(): array
    {
        $daftarSayur = ['Kangkung', 'Bayam', 'Wortel', 'Tomat', 'Cabai Merah', 'Bawang Putih', 'Kentang', 'Brokoli', 'Sawi Hijau', 'Terong'];
        $namaSayur = $this->faker->randomElement($daftarSayur);
        $stok = $this->faker->numberBetween(0, 50);

        return [
            // Memakai kategori yang sudah ada; bila belum ada, buat satu supaya FK tidak gagal.
            'kategori_id' => fn () => Kategori::query()->value('id')
                ?? Kategori::create(['nama' => 'Sayuran Hijau', 'slug' => 'sayuran-hijau'])->id,
            'nama' => $namaSayur,
            'slug' => Str::slug($namaSayur) . '-' . $this->faker->unique()->numberBetween(100, 99999),
            'harga' => $this->faker->randomElement([3000, 5000, 7000, 12000, 15000]),
            'stok' => $stok,
            'status_ketersediaan' => match (true) {
                $stok === 0 => 'habis',
                $stok <= 5 => 'stok_menipis',
                default => 'tersedia',
            },
            'deskripsi' => $this->faker->sentence(),
        ];
    }
}
