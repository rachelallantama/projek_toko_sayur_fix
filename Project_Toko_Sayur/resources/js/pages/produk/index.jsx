import { useMemo, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import HeaderHalaman from '@/Components/HeaderHalaman';
import ProdukCard from '@/Components/ProdukCard';
import Kosong from '@/Components/Kosong';
import KonfirmasiHapus from '@/Components/KonfirmasiHapus';

const FILTER_STATUS = [
    { nilai: 'semua', label: 'Semua' },
    { nilai: 'tersedia', label: 'Tersedia' },
    { nilai: 'stok_menipis', label: 'Stok menipis' },
    { nilai: 'habis', label: 'Habis' },
];

export default function Index({ produks = [], can = {} }) {
    const dataProduk = Array.isArray(produks) ? produks : produks?.data || [];

    const [cari, setCari] = useState('');
    const [status, setStatus] = useState('semua');
    const [kategori, setKategori] = useState('');
    const [yangDihapus, setYangDihapus] = useState(null);
    const [menghapus, setMenghapus] = useState(false);

    const daftarKategori = useMemo(
        () => [...new Map(dataProduk.filter((p) => p.kategori).map((p) => [p.kategori.id, p.kategori])).values()],
        [dataProduk],
    );

    const jumlahPerStatus = useMemo(() => {
        const hitung = { semua: dataProduk.length, tersedia: 0, stok_menipis: 0, habis: 0 };
        dataProduk.forEach((p) => { hitung[p.status_ketersediaan] += 1; });
        return hitung;
    }, [dataProduk]);

    const tampil = useMemo(() => {
        const kata = cari.trim().toLowerCase();
        return dataProduk.filter(
            (p) =>
                (status === 'semua' || p.status_ketersediaan === status) &&
                (!kategori || String(p.kategori_id) === kategori) &&
                p.nama.toLowerCase().includes(kata),
        );
    }, [dataProduk, cari, status, kategori]);

    function hapus() {
        router.delete(`/admin/produk/${yangDihapus.id}`, {
            preserveScroll: true,
            onStart: () => setMenghapus(true),
            onFinish: () => {
                setMenghapus(false);
                setYangDihapus(null);
            },
        });
    }

    function resetFilter() {
        setCari('');
        setStatus('semua');
        setKategori('');
    }

    return (
        <AppLayout>
            <Head title="Daftar Produk" />

            <HeaderHalaman
                posisi={[{ label: 'Dashboard', href: '/admin' }, { label: 'Produk' }]}
                judul="Daftar Produk"
                deskripsi={`Total ${dataProduk.length} item terdaftar. Perubahan harga dan stok langsung tampil di halaman pelanggan.`}
                aksi={
                    can.create && (
                        <Link href="/admin/produk/create" className="btn btn-primary">
                            + Tambah Produk
                        </Link>
                    )
                }
            />

            {dataProduk.length === 0 ? (
                <Kosong
                    judul="Belum ada produk"
                    pesan="Katalog masih kosong. Tambahkan sayur pertama untuk mulai memantau harga dan stok."
                    aksi={
                        can.create ? (
                            <Link href="/admin/produk/create" className="btn btn-primary">Tambah Produk Pertama</Link>
                        ) : (
                            <p className="text-sm text-tinta-redup">Minta admin untuk menambahkan produk.</p>
                        )
                    }
                />
            ) : (
                <>
                    <div className="mb-6 space-y-4">
                        <div className="flex flex-wrap gap-3">
                            <div className="min-w-56 flex-1">
                                <label htmlFor="cari" className="sr-only">Cari nama sayur</label>
                                <input
                                    id="cari"
                                    type="search"
                                    value={cari}
                                    onChange={(e) => setCari(e.target.value)}
                                    placeholder="Cari nama produk..."
                                    className="input"
                                />
                            </div>
                            <div>
                                <label htmlFor="kategori" className="sr-only">Filter kategori</label>
                                <select id="kategori" value={kategori} onChange={(e) => setKategori(e.target.value)} className="input">
                                    <option value="">Semua kategori</option>
                                    {daftarKategori.map((k) => (
                                        <option key={k.id} value={k.id}>{k.nama}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter status stok">
                            {FILTER_STATUS.map((f) => (
                                <button
                                    key={f.nilai}
                                    type="button"
                                    aria-pressed={status === f.nilai}
                                    onClick={() => setStatus(f.nilai)}
                                    className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                                        status === f.nilai
                                            ? 'bg-tinta text-white'
                                            : 'bg-white text-tinta-redup ring-1 ring-inset ring-garis hover:bg-stone-100 hover:text-tinta'
                                    }`}
                                >
                                    {f.label} <span className="ml-1 tabular-nums opacity-75">{jumlahPerStatus[f.nilai]}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {tampil.length === 0 ? (
                        <Kosong
                            judul="Tidak ada produk yang cocok"
                            pesan="Coba gunakan kata kunci lain atau hapus filter yang sedang aktif."
                            aksi={<button type="button" onClick={resetFilter} className="btn btn-ghost">Reset Filter</button>}
                        />
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {tampil.map((produk) => (
                                <ProdukCard key={produk.id} produk={produk} onHapus={setYangDihapus} />
                            ))}
                        </div>
                    )}
                </>
            )}

            {yangDihapus && (
                <KonfirmasiHapus
                    nama={yangDihapus.nama}
                    pesan="Produk ini akan dihapus permanen dari daftar dan katalog pelanggan."
                    memproses={menghapus}
                    onBatal={() => setYangDihapus(null)}
                    onYa={hapus}
                />
            )}
        </AppLayout>
    );
}