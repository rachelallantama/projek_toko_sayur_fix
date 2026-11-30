import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import GambarSayur from '@/Components/GambarSayur';
import StatusBadge from '@/Components/StatusBadge';
import Kosong from '@/Components/Kosong';

const SEGMEN = [
    { kunci: 'tersedia', label: 'Tersedia', warna: 'bg-daun-500' },
    { kunci: 'menipis', label: 'Stok menipis', warna: 'bg-kunyit-400' },
    { kunci: 'habis', label: 'Habis', warna: 'bg-cabai-500' },
];

const PINTASAN = [
    {
        href: '/admin/produk/create',
        judul: 'Tambah Produk Baru',
        teks: 'Input sayur atau bahan dapur yang baru datang.',
        warna: 'bg-daun-50 text-daun-700',
        ikon: (
            <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
            </svg>
        ),
    },
    {
        href: '/admin/produk',
        judul: 'Kelola Daftar Produk',
        teks: 'Perbarui harga jual dan jumlah stok harian.',
        warna: 'bg-amber-50 text-amber-700',
        ikon: (
            <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
            </svg>
        ),
    },
    {
        href: '/admin/kategori',
        judul: 'Kategori & Satuan',
        teks: 'Atur pengelompokan jenis dan satuan takaran.',
        warna: 'bg-stone-100 text-stone-700',
        ikon: (
            <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18" />
            </svg>
        ),
    },
    {
        href: '/admin/profil-toko',
        judul: 'Pengaturan Toko',
        teks: 'Ubah alamat lapak, jam buka, dan nomor WA.',
        warna: 'bg-stone-100 text-stone-700',
        ikon: (
            <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
        ),
    },
];

export default function Dashboard({ ringkasan, perluPerhatian = [] }) {
    const { auth } = usePage().props;
    const { total, menipis, habis } = ringkasan;
    const perluIsiUlang = menipis + habis;

    const kalimat =
        total === 0
            ? 'Belum ada produk yang tercatat di katalog.'
            : perluIsiUlang === 0
              ? `Semua ${total} jenis produk berada dalam stok aman.`
              : `Terdapat ${perluIsiUlang} dari ${total} produk yang perlu segera diisi ulang.`;

    return (
        <AppLayout>
            <Head title="Dashboard" />

            <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">Ringkasan Lapak</p>
                    <h1 className="mt-1 text-3xl font-bold text-tinta sm:text-4xl">Halo, {auth.user.name}</h1>
                    <p className="mt-1.5 text-sm text-tinta-redup sm:text-base">{kalimat}</p>
                </div>
                <Link href="/admin/produk/create" className="btn btn-primary">
                    + Tambah Produk
                </Link>
            </header>

            {total === 0 ? (
                <Kosong
                    judul="Katalog masih kosong"
                    pesan="Tambahkan sayur pertama supaya stok dan harga tampil di website pelanggan."
                    aksi={<Link href="/admin/produk/create" className="btn btn-primary">Tambah Produk Pertama</Link>}
                />
            ) : (
                <div className="grid gap-6 lg:grid-cols-12">
                    <section className="kartu p-6 lg:col-span-7" aria-labelledby="judul-stok">
                        <div className="flex items-center justify-between">
                            <h2 id="judul-stok" className="text-base font-bold text-tinta">Distribusi Stok Produk</h2>
                            <span className="text-xs font-medium text-tinta-redup">Total {total} item</span>
                        </div>

                        <div
                            className="mt-5 flex h-3 overflow-hidden rounded-full bg-stone-100"
                            role="img"
                            aria-label={`Tersedia ${ringkasan.tersedia}, menipis ${menipis}, habis ${habis}`}
                        >
                            {SEGMEN.map((s) => (
                                <div key={s.kunci} className={s.warna} style={{ width: `${(ringkasan[s.kunci] / total) * 100}%` }} />
                            ))}
                        </div>

                        <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-garis/70 pt-5">
                            {SEGMEN.map((s) => (
                                <div key={s.kunci}>
                                    <dt className="flex items-center gap-2 text-xs font-medium text-tinta-redup">
                                        <span className={`size-2 rounded-full ${s.warna}`} aria-hidden="true" />
                                        {s.label}
                                    </dt>
                                    <dd className="mt-1.5 font-display text-2xl font-bold tabular-nums text-tinta sm:text-3xl">
                                        {ringkasan[s.kunci]}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </section>

                    <section className="kartu p-6 lg:col-span-5" aria-labelledby="judul-isi-ulang">
                        <h2 id="judul-isi-ulang" className="text-base font-bold text-tinta">Perlu Diisi Ulang</h2>

                        {perluPerhatian.length === 0 ? (
                            <div className="mt-4 rounded-xl bg-daun-50/60 p-4 text-sm text-daun-800">
                                Semua stok produk masih mencukupi batas aman.
                            </div>
                        ) : (
                            <ul className="mt-3 divide-y divide-garis/60">
                                {perluPerhatian.map((p) => (
                                    <li key={p.id}>
                                        <Link
                                            href={`/admin/produk/${p.id}`}
                                            className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-stone-50"
                                        >
                                            <GambarSayur nama={p.nama} foto={p.foto_url} ukuran="sm" />
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-sm font-semibold text-tinta">{p.nama}</p>
                                                <p className="text-xs text-tinta-redup">
                                                    Sisa {p.stok} {p.satuan?.nama ?? ''}
                                                </p>
                                            </div>
                                            <StatusBadge status={p.status_ketersediaan} />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </div>
            )}

            <section className="mt-10" aria-labelledby="judul-pintasan">
                <h2 id="judul-pintasan" className="mb-4 text-base font-bold text-tinta">Akses Cepat</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                    {PINTASAN.map((p) => (
                        <Link
                            key={p.href}
                            href={p.href}
                            className="kartu group flex items-start gap-4 p-5 transition-all hover:border-stone-300 hover:shadow-sm"
                        >
                            <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${p.warna}`}>
                                {p.ikon}
                            </span>
                            <div>
                                <span className="block font-display text-base font-bold text-tinta transition-colors group-hover:text-daun-700">
                                    {p.judul}
                                </span>
                                <span className="mt-0.5 block text-sm text-tinta-redup">{p.teks}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </AppLayout>
    );
}