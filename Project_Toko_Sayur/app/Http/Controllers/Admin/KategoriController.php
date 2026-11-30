<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\KategoriRequest;
use App\Models\Kategori;
use Inertia\Inertia;

class KategoriController extends Controller
{
    public function index()
    {
        return Inertia::render('admin/kategori', [
            'items' => Kategori::withCount('produks')->orderBy('nama')->get(),
        ]);
    }

    public function store(KategoriRequest $request)
    {
        $nama = $request->validated('nama');
        Kategori::create(['nama' => $nama, 'slug' => Kategori::buatSlug($nama)]);

        return back()->with('sukses', 'Kategori berhasil ditambahkan.');
    }

    public function update(KategoriRequest $request, Kategori $kategori)
    {
        $nama = $request->validated('nama');
        $kategori->update(['nama' => $nama, 'slug' => Kategori::buatSlug($nama, $kategori->id)]);

        return back()->with('sukses', 'Kategori berhasil diperbarui.');
    }

    public function destroy(Kategori $kategori)
    {
        // Produk yang sudah dihapus (soft delete) tetap memegang foreign key RESTRICT.
        $dipakai = $kategori->produks()->withTrashed()->count();

        if ($dipakai > 0) {
            return back()->with('galat', "Kategori {$kategori->nama} masih dipakai {$dipakai} produk, jadi belum bisa dihapus.");
        }

        $kategori->delete();

        return back()->with('sukses', 'Kategori berhasil dihapus.');
    }
}
