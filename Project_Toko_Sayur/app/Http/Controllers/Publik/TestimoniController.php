<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use App\Http\Requests\TestimoniRequest;
use App\Models\Produk;

class TestimoniController extends Controller
{
    public function store(TestimoniRequest $request, Produk $produk)
    {
        $produk->testimonis()->create($request->validated());

        return back()->with('sukses', 'Terima kasih, ulasanmu sudah tampil di halaman ini.');
    }
}
