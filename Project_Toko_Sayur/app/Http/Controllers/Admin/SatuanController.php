<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\SatuanRequest;
use App\Models\Satuan;
use Inertia\Inertia;

class SatuanController extends Controller
{
    public function index()
    {
        return Inertia::render('admin/satuan', [
            'items' => Satuan::withCount('produks')->orderBy('nama')->get(),
        ]);
    }

    public function store(SatuanRequest $request)
    {
        Satuan::create($request->validated());

        return back()->with('sukses', 'Satuan berhasil ditambahkan.');
    }

    public function update(SatuanRequest $request, Satuan $satuan)
    {
        $satuan->update($request->validated());

        return back()->with('sukses', 'Satuan berhasil diperbarui.');
    }

    public function destroy(Satuan $satuan)
    {
        // FK satuan_id = ON DELETE SET NULL: produk tetap valid tanpa satuan.
        $satuan->delete();

        return back()->with('sukses', 'Satuan berhasil dihapus.');
    }
}
