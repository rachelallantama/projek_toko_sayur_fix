<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProfilTokoRequest;
use App\Models\ProfilToko;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ProfilTokoController extends Controller
{
    public function edit()
    {
        return Inertia::render('admin/profil-toko', [
            'profil' => ProfilToko::ambil(),
        ]);
    }

    public function update(ProfilTokoRequest $request)
    {
        $profil = ProfilToko::ambil();
        $data = $request->validated();

        if ($request->hasFile('logo')) {
            if ($profil->logo) {
                Storage::disk('public')->delete($profil->logo);
            }
            $data['logo'] = $request->file('logo')->store('logo', 'public');
        } else {
            unset($data['logo']);
        }

        $profil->update($data);

        return back()->with('sukses', 'Profil toko berhasil diperbarui dan langsung tampil di halaman pelanggan.');
    }
}
