<?php

use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\KategoriController;
use App\Http\Controllers\Admin\PemilikController;
use App\Http\Controllers\Admin\ProfilTokoController;
use App\Http\Controllers\Admin\SatuanController;
use App\Http\Controllers\ProdukController;
use App\Http\Controllers\Publik\BerandaController;
use App\Http\Controllers\Publik\KatalogController;
use App\Http\Controllers\Publik\TestimoniController;
use App\Http\Controllers\SesiController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| 1. Pelanggan (tanpa login)
|--------------------------------------------------------------------------
*/
Route::get('/', BerandaController::class)->name('beranda');
Route::get('/katalog', [KatalogController::class, 'index'])->name('katalog');
Route::get('/katalog/{produk:slug}', [KatalogController::class, 'show'])->name('katalog.show');
Route::post('/katalog/{produk:slug}/testimoni', [TestimoniController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('testimoni.store');

/*
|--------------------------------------------------------------------------
| 2. Login (hanya tamu)
|--------------------------------------------------------------------------
*/
Route::middleware('guest')->group(function () {
    Route::get('/login', [SesiController::class, 'create'])->name('login');
    Route::post('/login', [SesiController::class, 'store'])->middleware('throttle:5,1');
});

/*
|--------------------------------------------------------------------------
| 3. Dashboard: Admin dan Pemilik (hak akses sama)
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'peran:admin,pemilik'])->group(function () {
    Route::post('/logout', [SesiController::class, 'destroy'])->name('logout');

    Route::prefix('admin')->name('admin.')->group(function () {
        Route::get('/', DashboardController::class)->name('dashboard');

        Route::resource('produk', ProdukController::class);
        Route::resource('kategori', KategoriController::class)->only(['index', 'store', 'update', 'destroy']);
        Route::resource('satuan', SatuanController::class)->only(['index', 'store', 'update', 'destroy']);

        Route::get('profil-toko', [ProfilTokoController::class, 'edit'])->name('profil.edit');
        Route::post('profil-toko', [ProfilTokoController::class, 'update'])->name('profil.update');
    });
});

/*
|--------------------------------------------------------------------------
| 4. Khusus Pemilik Toko
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'peran:pemilik'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('performa', [PemilikController::class, 'performa'])->name('performa');
    Route::get('akun', [PemilikController::class, 'akun'])->name('akun');
    Route::post('akun', [PemilikController::class, 'simpanAkun'])->name('akun.simpan');
    Route::delete('akun/{user}', [PemilikController::class, 'hapusAkun'])->name('akun.hapus');
});
