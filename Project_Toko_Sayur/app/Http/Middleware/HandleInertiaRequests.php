<?php

namespace App\Http\Middleware;

use App\Models\ProfilToko;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $user = $request->user();

        return array_merge(parent::share($request), [
            'flash' => [
                'sukses' => fn () => $request->session()->get('sukses'),
                'galat'  => fn () => $request->session()->get('galat'),
            ],
            // Hanya field yang dibutuhkan antarmuka; peran dipakai untuk menampilkan menu saja.
            // Penegakan hak akses tetap di server (middleware peran + Policy).
            'auth' => [
                'user' => $user ? $user->only('id', 'name', 'email', 'role') : null,
            ],
            'profilToko' => fn () => ProfilToko::first(),
        ]);
    }
}
