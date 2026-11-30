<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use App\Models\Kategori;
use App\Models\Produk;
use Illuminate\Http\Request;
use Inertia\Inertia;

class KatalogController extends Controller
{
    public function index(Request $request)
    {
        $kata = trim((string) $request->query('q', ''));
        $slug = (string) $request->query('kategori', '');

        $produks = Produk::with(['kategori', 'satuan'])
            ->withAvg('testimonis as rata_rating', 'rating')
            ->withCount('testimonis')
            ->when($kata !== '', fn ($q) => $q->whereRaw('LOWER(nama) LIKE ?', ['%' . mb_strtolower($kata) . '%']))
            ->when($slug !== '', fn ($q) => $q->whereHas('kategori', fn ($k) => $k->where('slug', $slug)))
            ->orderBy('nama')
            ->get();

        return Inertia::render('publik/katalog', [
            'produks'   => $produks,
            'kategoris' => Kategori::orderBy('nama')->get(['id', 'nama', 'slug']),
            'filter'    => ['q' => $kata, 'kategori' => $slug],
        ]);
    }

    public function show(Produk $produk)
    {
        $produk->load(['kategori', 'satuan'])
            ->loadAvg('testimonis as rata_rating', 'rating')
            ->loadCount('testimonis');

        return Inertia::render('publik/detail', [
            'produk'     => $produk,
            'testimonis' => $produk->testimonis()->latest()->limit(20)->get(),
        ]);
    }
}
