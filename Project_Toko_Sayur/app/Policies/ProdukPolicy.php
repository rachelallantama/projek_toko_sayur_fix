<?php

namespace App\Policies;

use App\Models\Produk;
use App\Models\User;

/**
 * Admin dan Pemilik memiliki hak yang sama atas data produk (Dokumen Rancangan 1.3).
 * Pelanggan tidak punya akun, jadi tidak pernah sampai ke Policy ini.
 */
class ProdukPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->isStaff();
    }

    public function view(User $user, Produk $produk): bool
    {
        return $user->isStaff();
    }

    public function create(User $user): bool
    {
        return $user->isStaff();
    }

    public function update(User $user, Produk $produk): bool
    {
        return $user->isStaff();
    }

    public function delete(User $user, Produk $produk): bool
    {
        return $user->isStaff();
    }

    public function restore(User $user, Produk $produk): bool
    {
        return false;
    }

    public function forceDelete(User $user, Produk $produk): bool
    {
        return false;
    }
}
