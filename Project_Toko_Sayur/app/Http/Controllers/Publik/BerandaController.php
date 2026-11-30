<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use App\Models\Kategori;
use App\Models\Produk;
use App\Models\Testimoni;
use Inertia\Inertia;

class BerandaController extends Controller
{
    public function __invoke()
    {
        $papan = Produk::with(['satuan', 'kategori'])
            ->orderByRaw("CASE status_ketersediaan WHEN 'tersedia' THEN 0 WHEN 'stok_menipis' THEN 1 ELSE 2 END")
            ->orderBy('nama')
            ->limit(8)
            ->get();

        return Inertia::render('publik/beranda', [
            'papan'     => $papan,
            'kategoris' => Kategori::withCount('produks')->orderBy('nama')->get(),
            'totalProduk' => Produk::count(),
            'testimonis' => Testimoni::with('produk:id,nama,slug')->latest()->limit(3)->get(),
        ]);
    }
}
