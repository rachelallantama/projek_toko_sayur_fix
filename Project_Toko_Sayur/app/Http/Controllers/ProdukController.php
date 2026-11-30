<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProdukRequest;
use App\Http\Requests\UpdateProdukRequest;
use App\Models\Kategori;
use App\Models\Produk;
use App\Models\RiwayatHarga;
use App\Models\Satuan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ProdukController extends Controller
{
    public function index(Request $request)
    {
        Gate::authorize('viewAny', Produk::class);
        $user = $request->user();

        $produks = Produk::with(['kategori', 'satuan'])->latest()->get()
            ->each(fn (Produk $p) => $p->setAttribute('can', [
                'update' => $user->can('update', $p),
                'delete' => $user->can('delete', $p),
            ]));

        return Inertia::render('produk/index', [
            'produks' => $produks,
            'can'     => ['create' => $user->can('create', Produk::class)],
        ]);
    }

    public function create()
    {
        Gate::authorize('create', Produk::class);

        return Inertia::render('produk/create', [
            'kategoris' => Kategori::orderBy('nama')->get(),
            'satuans'   => Satuan::orderBy('nama')->get(),
        ]);
    }

    public function store(StoreProdukRequest $request)
    {
        $validated = $request->validated();
        $validated['slug'] = $this->buatSlug($validated['nama']);
        $validated['status_ketersediaan'] = Produk::statusDariStok((int) $validated['stok']);

        if ($request->hasFile('foto')) {
            $validated['foto'] = $request->file('foto')->store('produk', 'public');
        }

        Produk::create($validated);

        return redirect()->route('admin.produk.index')
            ->with('sukses', 'Produk sayur berhasil ditambahkan!');
    }

    public function show(Request $request, Produk $produk)
    {
        Gate::authorize('view', $produk);
        $produk->load(['kategori', 'satuan']);

        return Inertia::render('produk/show', [
            'produk'  => $produk,
            'riwayat' => $produk->riwayatHargas()->latest()->limit(10)->get(['id', 'harga_lama', 'harga_baru', 'created_at']),
            'can'     => [
                'update' => $request->user()->can('update', $produk),
                'delete' => $request->user()->can('delete', $produk),
            ],
        ]);
    }

    public function edit(Produk $produk)
    {
        Gate::authorize('update', $produk);

        return Inertia::render('produk/edit', [
            'produk'    => $produk,
            'kategoris' => Kategori::orderBy('nama')->get(),
            'satuans'   => Satuan::orderBy('nama')->get(),
        ]);
    }

    public function update(UpdateProdukRequest $request, Produk $produk)
    {
        $validated = $request->validated();
        $validated['slug'] = $this->buatSlug($validated['nama'], $produk->id);
        $validated['status_ketersediaan'] = Produk::statusDariStok((int) $validated['stok']);

        $hargaLama = (float) $produk->harga;
        $hargaBaru = (float) $validated['harga'];

        if ($request->hasFile('foto')) {
            if ($produk->foto) {
                Storage::disk('public')->delete($produk->foto);
            }
            $validated['foto'] = $request->file('foto')->store('produk', 'public');
        } else {
            unset($validated['foto']);
        }

        DB::transaction(function () use ($produk, $validated, $hargaLama, $hargaBaru, $request) {
            $produk->update($validated);

            // Perubahan harga dicatat otomatis ke Riwayat Harga beserta admin yang mengubahnya.
            if (round($hargaLama, 2) !== round($hargaBaru, 2)) {
                RiwayatHarga::create([
                    'produk_id'   => $produk->id,
                    'diubah_oleh' => $request->user()->id,
                    'harga_lama'  => $hargaLama,
                    'harga_baru'  => $hargaBaru,
                ]);
            }
        });

        return redirect()->route('admin.produk.index')
            ->with('sukses', 'Data produk berhasil diperbarui!');
    }

    public function destroy(Produk $produk)
    {
        Gate::authorize('delete', $produk);
        $produk->delete();

        return redirect()->route('admin.produk.index')
            ->with('sukses', 'Produk berhasil dihapus!');
    }

    private function buatSlug(string $nama, ?int $abaikanId = null): string
    {
        $dasar = Str::slug($nama);
        $slug = $dasar;
        $urutan = 2;

        while (
            Produk::withTrashed()
                ->where('slug', $slug)
                ->when($abaikanId, fn ($q) => $q->where('id', '!=', $abaikanId))
                ->exists()
        ) {
            $slug = $dasar . '-' . $urutan++;
        }

        return $slug;
    }
}
