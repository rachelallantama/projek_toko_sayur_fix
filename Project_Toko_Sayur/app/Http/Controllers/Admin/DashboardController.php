<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Produk;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __invoke()
    {
        $perluPerhatian = Produk::with('satuan')
            ->whereIn('status_ketersediaan', ['habis', 'stok_menipis'])
            ->orderBy('stok')
            ->limit(6)
            ->get(['id', 'nama', 'stok', 'status_ketersediaan', 'satuan_id']);

        return Inertia::render('admin/dashboard', [
            'ringkasan' => [
                'total'    => Produk::count(),
                'tersedia' => Produk::where('status_ketersediaan', 'tersedia')->count(),
                'menipis'  => Produk::where('status_ketersediaan', 'stok_menipis')->count(),
                'habis'    => Produk::where('status_ketersediaan', 'habis')->count(),
            ],
            'perluPerhatian' => $perluPerhatian,
        ]);
    }
}
