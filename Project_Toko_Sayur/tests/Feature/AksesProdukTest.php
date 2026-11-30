<?php

namespace Tests\Feature;

use App\Models\Kategori;
use App\Models\Produk;
use App\Models\RiwayatHarga;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AksesProdukTest extends TestCase
{
    use RefreshDatabase;

    public function test_tamu_diarahkan_ke_login_saat_membuka_dashboard(): void
    {
        $this->get('/admin')->assertRedirect('/login');
        $this->get('/admin/produk')->assertRedirect('/login');
        $this->get('/admin/produk/create')->assertRedirect('/login');
    }

    public function test_admin_dan_pemilik_sama_sama_boleh_mengelola_produk(): void
    {
        foreach (['admin', 'pemilik'] as $peran) {
            $user = User::factory()->create(['role' => $peran]);

            $this->actingAs($user)->get('/admin/produk')->assertOk();
            $this->actingAs($user)->get('/admin/produk/create')->assertOk();
        }
    }

    public function test_hanya_pemilik_boleh_membuka_halaman_khusus_pemilik(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $pemilik = User::factory()->create(['role' => 'pemilik']);

        $this->actingAs($admin)->get('/admin/performa')->assertForbidden();
        $this->actingAs($admin)->get('/admin/akun')->assertForbidden();

        $this->actingAs($pemilik)->get('/admin/performa')->assertOk();
        $this->actingAs($pemilik)->get('/admin/akun')->assertOk();
    }

    public function test_mengubah_harga_tercatat_di_riwayat_harga(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $kategori = Kategori::create(['nama' => 'Sayuran Hijau', 'slug' => 'sayuran-hijau']);
        $produk = Produk::factory()->create([
            'kategori_id' => $kategori->id,
            'nama'        => 'Kangkung',
            'harga'       => 3000,
            'stok'        => 20,
        ]);

        $this->actingAs($admin)->put("/admin/produk/{$produk->id}", [
            'kategori_id' => $kategori->id,
            'nama'        => 'Kangkung',
            'harga'       => 4000,
            'stok'        => 20,
        ])->assertRedirect('/admin/produk');

        $this->assertDatabaseHas('riwayat_hargas', [
            'produk_id'   => $produk->id,
            'diubah_oleh' => $admin->id,
            'harga_lama'  => 3000,
            'harga_baru'  => 4000,
        ]);
        $this->assertSame(1, RiwayatHarga::count());
    }

    public function test_mengubah_stok_tanpa_ubah_harga_tidak_mencatat_riwayat(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $kategori = Kategori::create(['nama' => 'Sayuran Hijau', 'slug' => 'sayuran-hijau']);
        $produk = Produk::factory()->create(['kategori_id' => $kategori->id, 'harga' => 3000, 'stok' => 20]);

        $this->actingAs($admin)->put("/admin/produk/{$produk->id}", [
            'kategori_id' => $kategori->id,
            'nama'        => $produk->nama,
            'harga'       => 3000,
            'stok'        => 0,
        ]);

        $this->assertSame(0, RiwayatHarga::count());
        $this->assertSame('habis', $produk->fresh()->status_ketersediaan);
    }
}
