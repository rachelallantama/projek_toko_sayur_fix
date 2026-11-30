<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Produk extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'kategori_id', 'satuan_id', 'nama', 'slug',
        'harga', 'stok', 'status_ketersediaan', 'foto', 'deskripsi',
    ];

    protected $casts = [
        'harga' => 'decimal:2',
    ];

    protected $appends = ['foto_url'];

    public function kategori()
    {
        return $this->belongsTo(Kategori::class);
    }

    public function satuan()
    {
        return $this->belongsTo(Satuan::class);
    }

    public function riwayatHargas()
    {
        return $this->hasMany(RiwayatHarga::class);
    }

    public function testimonis()
    {
        return $this->hasMany(Testimoni::class);
    }

    /** Alamat relatif supaya tetap benar di host/port mana pun. */
    public function getFotoUrlAttribute(): ?string
    {
        return $this->foto ? '/storage/' . $this->foto : null;
    }

    public static function statusDariStok(int $stok): string
    {
        if ($stok === 0) {
            return 'habis';
        }

        return $stok <= 5 ? 'stok_menipis' : 'tersedia';
    }
}
