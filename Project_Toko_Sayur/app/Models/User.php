<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

#[Fillable(['name', 'email', 'password', 'role'])]
#[Hidden(['password', 'remember_token'])]
class User extends Authenticatable
{
    use HasFactory, Notifiable;

    public const PERAN_ADMIN = 'admin';
    public const PERAN_PEMILIK = 'pemilik';

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function riwayatHargas()
    {
        return $this->hasMany(RiwayatHarga::class, 'diubah_oleh');
    }

    public function isAdmin(): bool
    {
        return $this->role === self::PERAN_ADMIN;
    }

    public function isPemilik(): bool
    {
        return $this->role === self::PERAN_PEMILIK;
    }

    /** Admin dan pemilik sama-sama boleh masuk dashboard (Dokumen Rancangan 1.3). */
    public function isStaff(): bool
    {
        return in_array($this->role, [self::PERAN_ADMIN, self::PERAN_PEMILIK], true);
    }
}
