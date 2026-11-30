<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProfilToko extends Model
{
    protected $fillable = ['nama_toko', 'alamat', 'jam_operasional', 'nomor_wa', 'deskripsi', 'logo'];

    protected $appends = ['logo_url', 'nomor_wa_internasional'];

    /** Tabel ini singleton: selalu satu baris dengan id = 1. */
    public static function ambil(): self
    {
        return static::first() ?? static::forceCreate([
            'id' => 1,
            'nama_toko' => 'Toko Sayur',
            'alamat' => 'Alamat toko belum diisi',
            'jam_operasional' => '06.00 - 17.00 WIB',
            'nomor_wa' => '6281234567890',
        ]);
    }

    public function getLogoUrlAttribute(): ?string
    {
        return $this->logo ? '/storage/' . $this->logo : null;
    }

    /** Nomor untuk wa.me: hanya angka, awalan 0 diganti 62. */
    public function getNomorWaInternasionalAttribute(): string
    {
        $angka = preg_replace('/\D+/', '', (string) $this->nomor_wa);

        if (str_starts_with($angka, '0')) {
            $angka = '62' . substr($angka, 1);
        }

        return $angka;
    }
}
