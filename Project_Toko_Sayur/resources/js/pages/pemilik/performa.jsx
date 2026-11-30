import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import HeaderHalaman from '@/Components/HeaderHalaman';
import Bintang from '@/Components/Bintang';
import Kosong from '@/Components/Kosong';
import { rupiah, tanggal } from '@/lib/format';

export default function Performa({ ringkasan, peringkat = [], perubahanHarga = [] }) {
    const kartu = [
        { label: 'Jenis sayur di katalog', nilai: ringkasan.produk },
        { label: 'Perlu diisi ulang', nilai: ringkasan.perluIsi },
        { label: 'Ulasan pelanggan', nilai: ringkasan.testimoni },
        { label: 'Rata-rata rating', nilai: ringkasan.testimoni > 0 ? `${ringkasan.rataRating} / 5` : '-' },
    ];

    return (
        <AppLayout>
            <Head title="Performa toko" />
            <HeaderHalaman
                posisi={[{ label: 'Dashboard', href: '/admin' }, { label: 'Performa' }]}
                judul="Performa toko"
                deskripsi="Ringkasan untuk pemilik: kondisi katalog, penilaian pelanggan, dan jejak perubahan harga."
            />

            <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {kartu.map((k) => (
                    <div key={k.label} className="kartu p-5">
                        <dt className="text-sm text-daun-700">{k.label}</dt>
                        <dd className="mt-1 font-display text-3xl font-bold tabular-nums">{k.nilai}</dd>
                    </div>
                ))}
            </dl>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <section className="kartu p-6" aria-labelledby="judul-peringkat">
                    <h2 id="judul-peringkat" className="text-lg font-bold">Sayur dengan ulasan terbaik</h2>
                    {peringkat.length === 0 ? (
                        <p className="mt-4 text-sm text-daun-700">Belum ada ulasan dari pelanggan.</p>
                    ) : (
                        <ol className="mt-4 divide-y divide-daun-100">
                            {peringkat.map((p) => (
                                <li key={p.id} className="flex items-center justify-between gap-3 py-3">
                                    <span className="truncate font-semibold">{p.nama}</span>
                                    <Bintang nilai={p.rata_rating} jumlah={p.testimonis_count} />
                                </li>
                            ))}
                        </ol>
                    )}
                </section>

                <section className="kartu p-6" aria-labelledby="judul-harga">
                    <h2 id="judul-harga" className="text-lg font-bold">Perubahan harga terbaru</h2>
                    {perubahanHarga.length === 0 ? (
                        <p className="mt-4 text-sm text-daun-700">Belum ada perubahan harga yang tercatat.</p>
                    ) : (
                        <ul className="mt-4 divide-y divide-daun-100">
                            {perubahanHarga.map((r) => (
                                <li key={r.id} className="py-3 text-sm">
                                    <p className="font-semibold">{r.produk?.nama ?? 'Produk dihapus'}</p>
                                    <p className="tabular-nums">
                                        {rupiah(r.harga_lama)} <span aria-hidden="true">&rarr;</span><span className="sr-only">menjadi</span> {rupiah(r.harga_baru)}
                                    </p>
                                    <p className="text-xs text-daun-700">
                                        {tanggal(r.created_at)} oleh {r.pengubah?.name ?? 'akun yang sudah dihapus'}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </AppLayout>
    );
}
