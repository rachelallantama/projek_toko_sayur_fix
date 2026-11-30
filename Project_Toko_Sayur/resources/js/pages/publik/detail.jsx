import { Head, Link, useForm } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import Breadcrumb from '@/Components/Breadcrumb';
import GambarSayur from '@/Components/GambarSayur';
import LabelHarga from '@/Components/LabelHarga';
import StatusBadge from '@/Components/StatusBadge';
import Bintang, { InputRating } from '@/Components/Bintang';
import TombolPesanWa from '@/Components/TombolPesanWa';
import Field from '@/Components/Field';
import { tanggal } from '@/lib/format';

export default function Detail({ produk, testimonis = [] }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        nama_pelanggan: '',
        rating: 5,
        komentar: '',
    });

    function kirim(e) {
        e.preventDefault();
        post(`/katalog/${produk.slug}/testimoni`, { preserveScroll: true, onSuccess: () => reset() });
    }

    const kelas = (n) => `input ${errors[n] ? 'input-error' : ''}`;

    return (
        <PublicLayout>
            <Head title={produk.nama} />

            <Breadcrumb
                items={[
                    { label: 'Katalog', href: '/katalog' },
                    { label: produk.kategori?.nama ?? 'Produk', href: produk.kategori ? `/katalog?kategori=${produk.kategori.slug}` : undefined },
                    { label: produk.nama },
                ]}
            />

            <div className="kartu grid items-start gap-8 p-6 sm:p-8 lg:grid-cols-12">
                <div className="flex justify-center lg:col-span-5">
                    <GambarSayur nama={produk.nama} foto={produk.foto_url} ukuran="xl" />
                </div>

                <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3">
                        <StatusBadge status={produk.status_ketersediaan} />
                        <Bintang nilai={produk.rata_rating} jumlah={produk.testimonis_count} />
                    </div>

                    <h1 className="mt-3 text-3xl font-bold text-tinta sm:text-4xl">{produk.nama}</h1>

                    <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4 border-y border-garis/70 py-4">
                        <LabelHarga harga={produk.harga} satuan={produk.satuan?.nama} besar />
                        <p className="text-sm text-tinta-redup">
                            Stok tersedia:{' '}
                            <span className="font-bold tabular-nums text-tinta">{produk.stok}</span>
                            {produk.satuan?.nama ? ` ${produk.satuan.nama}` : ''}
                        </p>
                    </div>

                    <p className="mt-5 max-w-prose text-sm leading-relaxed text-tinta-redup sm:text-base">
                        {produk.deskripsi || 'Produk segar pilihan yang dicek kualitasnya setiap pagi sebelum dijual.'}
                    </p>

                    <div className="mt-7 max-w-sm">
                        <TombolPesanWa produk={produk} penuh />
                        <p className="mt-2.5 text-xs leading-relaxed text-stone-500">
                            Tombol di atas akan membuka WhatsApp dengan format pesanan otomatis ke nomor toko.
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-5">
                <section className="lg:col-span-3" aria-labelledby="judul-ulasan">
                    <h2 id="judul-ulasan" className="text-xl font-bold text-tinta">
                        Ulasan Pelanggan ({testimonis.length})
                    </h2>

                    {testimonis.length === 0 ? (
                        <div className="kartu mt-4 p-6 text-center text-sm text-tinta-redup">
                            Belum ada ulasan untuk produk ini. Bagikan pengalaman belanjamu di samping!
                        </div>
                    ) : (
                        <ul className="mt-4 space-y-3">
                            {testimonis.map((t) => (
                                <li key={t.id} className="kartu p-5">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <p className="font-semibold text-tinta">{t.nama_pelanggan}</p>
                                        <Bintang nilai={t.rating} />
                                    </div>
                                    <p className="mt-2.5 text-sm leading-relaxed text-tinta-redup">{t.komentar}</p>
                                    <p className="mt-3 text-xs text-stone-400">{tanggal(t.created_at)}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                <form onSubmit={kirim} noValidate className="kartu h-fit space-y-4 p-6 lg:col-span-2">
                    <h2 className="text-lg font-bold text-tinta">Tulis Ulasan</h2>

                    <Field id="nama_pelanggan" label="Nama kamu" error={errors.nama_pelanggan}>
                        <input
                            id="nama_pelanggan"
                            type="text"
                            value={data.nama_pelanggan}
                            onChange={(e) => setData('nama_pelanggan', e.target.value)}
                            placeholder="Contoh: Ibu Siti"
                            className={kelas('nama_pelanggan')}
                        />
                    </Field>

                    <div>
                        <p className="mb-1.5 text-sm font-semibold text-tinta">Penilaian</p>
                        <InputRating nilai={data.rating} onUbah={(n) => setData('rating', n)} />
                        {errors.rating && <p className="mt-1.5 text-xs font-medium text-cabai-600">{errors.rating}</p>}
                    </div>

                    <Field id="komentar" label="Ceritakan pengalamanmu" error={errors.komentar}>
                        <textarea
                            id="komentar"
                            rows={4}
                            value={data.komentar}
                            onChange={(e) => setData('komentar', e.target.value)}
                            placeholder="Bagaimana kesegaran sayurnya?"
                            className={kelas('komentar')}
                        />
                    </Field>

                    <button type="submit" disabled={processing} className="btn btn-primary w-full">
                        {processing ? 'Mengirim...' : 'Kirim Ulasan'}
                    </button>
                </form>
            </div>

            <div className="mt-8">
                <Link href="/katalog" className="text-sm font-semibold text-tinta-redup transition-colors hover:text-tinta">
                    &larr; Kembali ke Katalog
                </Link>
            </div>
        </PublicLayout>
    );
}