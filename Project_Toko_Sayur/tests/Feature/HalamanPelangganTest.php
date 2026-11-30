<?php

namespace Tests\Feature;

use App\Models\Kategori;
use App\Models\Produk;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class HalamanPelangganTest extends TestCase
{
    use RefreshDatabase;

    private function buatProduk(string $nama, string $slug): Produk
    {
        $kategori = Kategori::firstOrCreate(['nama' => 'Sayuran Hijau'], ['slug' => 'sayuran-hijau']);

        return Produk::factory()->create([
            'kategori_id' => $kategori->id,
            'nama'        => $nama,
            'slug'        => $slug,
        ]);
    }

    public function test_pelanggan_melihat_katalog_dan_detail_tanpa_login(): void
    {
        $produk = $this->buatProduk('Kangkung', 'kangkung');

        $this->get('/katalog')->assertOk();
        $this->get("/katalog/{$produk->slug}")->assertOk();
    }

    public function test_pencarian_katalog_menyaring_berdasarkan_kata_kunci(): void
    {
        $this->buatProduk('Kangkung', 'kangkung');
        $this->buatProduk('Wortel', 'wortel');

        $this->get('/katalog?q=wort')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('publik/katalog')
                ->has('produks', 1)
                ->where('produks.0.nama', 'Wortel'));
    }

    public function test_pelanggan_bisa_mengirim_testimoni_tanpa_login(): void
    {
        $produk = $this->buatProduk('Kangkung', 'kangkung');

        $this->post("/katalog/{$produk->slug}/testimoni", [
            'nama_pelanggan' => 'Bu Sari',
            'komentar'       => 'Segar sekali.',
            'rating'         => 5,
        ])->assertRedirect();

        $this->assertDatabaseHas('testimonis', ['produk_id' => $produk->id, 'nama_pelanggan' => 'Bu Sari']);
    }

    public function test_rating_di_luar_1_sampai_5_ditolak(): void
    {
        $produk = $this->buatProduk('Kangkung', 'kangkung');

        $this->post("/katalog/{$produk->slug}/testimoni", [
            'nama_pelanggan' => 'Bu Sari',
            'komentar'       => 'Segar sekali.',
            'rating'         => 9,
        ])->assertSessionHasErrors('rating');
    }
}
