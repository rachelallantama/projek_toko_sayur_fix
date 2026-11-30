<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\AkunRequest;
use App\Models\Produk;
use App\Models\RiwayatHarga;
use App\Models\Testimoni;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

/**
 * Fitur tambahan khusus Pemilik Toko (Dokumen Rancangan 1.3):
 * memantau performa toko dan mengelola akun karyawan/admin.
 */
class PemilikController extends Controller
{
    public function performa()
    {
        return Inertia::render('pemilik/performa', [
            'ringkasan' => [
                'produk'     => Produk::count(),
                'perluIsi'   => Produk::whereIn('status_ketersediaan', ['habis', 'stok_menipis'])->count(),
                'testimoni'  => Testimoni::count(),
                'rataRating' => round((float) Testimoni::avg('rating'), 1),
            ],
            'peringkat' => Produk::withAvg('testimonis as rata_rating', 'rating')
                ->withCount('testimonis')
                ->has('testimonis')
                ->orderByDesc('rata_rating')
                ->orderByDesc('testimonis_count')
                ->limit(8)
                ->get(['id', 'nama']),
            'perubahanHarga' => RiwayatHarga::with(['produk' => fn ($q) => $q->withTrashed()->select('id', 'nama'), 'pengubah:id,name'])
                ->latest()
                ->limit(15)
                ->get(),
        ]);
    }

    public function akun()
    {
        return Inertia::render('pemilik/akun', [
            'akuns' => User::orderBy('role')->orderBy('name')->get(['id', 'name', 'email', 'role', 'created_at']),
        ]);
    }

    public function simpanAkun(AkunRequest $request)
    {
        // Peran sengaja tidak diambil dari input: akun baru selalu berperan admin.
        User::create([
            'name'     => $request->validated('name'),
            'email'    => $request->validated('email'),
            'password' => $request->validated('password'),
            'role'     => User::PERAN_ADMIN,
        ]);

        return back()->with('sukses', 'Akun admin baru berhasil dibuat.');
    }

    public function hapusAkun(Request $request, User $user)
    {
        if ($user->is($request->user()) || $user->isPemilik()) {
            return back()->with('galat', 'Akun pemilik dan akun yang sedang dipakai tidak bisa dihapus.');
        }

        $user->delete();

        return back()->with('sukses', 'Akun admin berhasil dihapus.');
    }
}
