import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import KartuKatalog from '@/Components/KartuKatalog';
import Kosong from '@/Components/Kosong';

export default function Katalog({ produks = [], kategoris = [], filter = {} }) {
    const [cari, setCari] = useState(filter.q ?? '');
    const aktif = filter.kategori ?? '';

    function terapkan(q, kategori) {
        const params = {};
        if (q.trim()) params.q = q.trim();
        if (kategori) params.kategori = kategori;
        router.get('/katalog', params, { preserveState: true, preserveScroll: true, replace: true });
    }

    function cariKata(e) {
        e.preventDefault();
        terapkan(cari, aktif);
    }

    function reset() {
        setCari('');
        terapkan('', '');
    }

    const grup = kategoris
        .map((k) => ({ kategori: k, items: produks.filter((p) => p.kategori_id === k.id) }))
        .filter((g) => g.items.length > 0);

    const sedangMenyaring = Boolean(filter.q || filter.kategori);

    return (
        <PublicLayout>
            <Head title="Katalog Sayur" />

            <header className="mb-8">
                <h1 className="text-3xl font-bold text-tinta sm:text-4xl">Katalog Sayur</h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-tinta-redup sm:text-base">
                    Pilih sayur yang kamu butuhkan, lalu klik <strong className="font-semibold text-tinta">Pesan via WhatsApp</strong> untuk langsung terhubung dengan penjual.
                </p>
            </header>

            <div className="mb-8 space-y-4">
                <form onSubmit={cariKata} role="search" className="flex max-w-xl gap-2">
                    <div className="relative flex-1">
                        <label htmlFor="cari" className="sr-only">Cari nama sayur</label>
                        <input
                            id="cari"
                            type="search"
                            value={cari}
                            onChange={(e) => setCari(e.target.value)}
                            placeholder="Cari sayur atau bumbu dapur..."
                            className="input"
                        />
                    </div>
                    <button type="submit" className="btn btn-primary px-5">Cari</button>
                </form>

                <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
                    <button
                        type="button"
                        aria-pressed={aktif === ''}
                        onClick={() => terapkan(cari, '')}
                        className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                            aktif === ''
                                ? 'bg-tinta text-white'
                                : 'bg-white text-tinta-redup ring-1 ring-inset ring-garis hover:bg-stone-100 hover:text-tinta'
                        }`}
                    >
                        Semua
                    </button>
                    {kategoris.map((k) => (
                        <button
                            key={k.id}
                            type="button"
                            aria-pressed={aktif === k.slug}
                            onClick={() => terapkan(cari, k.slug)}
                            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                                aktif === k.slug
                                    ? 'bg-tinta text-white'
                                    : 'bg-white text-tinta-redup ring-1 ring-inset ring-garis hover:bg-stone-100 hover:text-tinta'
                            }`}
                        >
                            {k.nama}
                        </button>
                    ))}
                </div>
            </div>

            {produks.length === 0 ? (
                sedangMenyaring ? (
                    <Kosong
                        judul="Tidak ada sayur yang cocok"
                        pesan="Coba gunakan kata kunci lain atau tampilkan semua kategori."
                        aksi={<button type="button" onClick={reset} className="btn btn-ghost">Reset Pencarian</button>}
                    />
                ) : (
                    <Kosong judul="Katalog masih kosong" pesan="Toko belum menambahkan daftar sayur. Silakan cek kembali nanti." />
                )
            ) : (
                <div className="space-y-12">
                    {grup.map(({ kategori, items }) => (
                        <section key={kategori.id} aria-labelledby={`kat-${kategori.id}`}>
                            <div className="mb-4 flex items-center gap-2.5 border-b border-garis/70 pb-2.5">
                                <h2 id={`kat-${kategori.id}`} className="text-xl font-bold text-tinta">
                                    {kategori.nama}
                                </h2>
                                <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-tinta-redup">
                                    {items.length}
                                </span>
                            </div>
                            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                {items.map((p) => <KartuKatalog key={p.id} produk={p} />)}
                            </div>
                        </section>
                    ))}
                </div>
            )}
        </PublicLayout>
    );
}