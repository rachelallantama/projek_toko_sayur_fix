import { Head, Link, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import Kosong from '@/Components/Kosong';
import Bintang from '@/Components/Bintang';
import { emojiSayur } from '@/Components/GambarSayur';
import { rupiah, linkChatUmum } from '@/lib/format';

const TITIK = { tersedia: 'bg-daun-500', stok_menipis: 'bg-kunyit-400', habis: 'bg-cabai-500' };
const LABEL = { tersedia: 'Tersedia', stok_menipis: 'Stok menipis', habis: 'Habis' };

function PapanHarga({ papan, totalProduk }) {
    return (
        <section className="rounded-3xl bg-daun-900 p-6 text-white shadow-lg sm:p-7" aria-labelledby="judul-papan">
            <h2 id="judul-papan" className="font-display text-xl font-bold">Papan harga hari ini</h2>
            <p className="mt-1 text-sm text-daun-200">Harga dan stok diperbarui langsung oleh toko.</p>

            {papan.length === 0 ? (
                <p className="mt-6 text-sm text-daun-200">Belum ada sayur di katalog.</p>
            ) : (
                <ul className="mt-5 space-y-1">
                    {papan.map((p) => (
                        <li key={p.id}>
                            <Link
                                href={`/katalog/${p.slug}`}
                                className="flex items-baseline gap-2 rounded-lg px-2 py-2 hover:bg-white/10"
                            >
                                <span aria-hidden="true">{emojiSayur(p.nama)}</span>
                                <span className="font-semibold">{p.nama}</span>
                                <span className="flex-1 translate-y-[-3px] border-b border-dotted border-daun-500" aria-hidden="true" />
                                <span className="font-display font-bold tabular-nums text-kunyit-100">
                                    {rupiah(p.harga)}
                                    {p.satuan?.nama && <span className="text-xs font-medium text-kunyit-400">/{p.satuan.nama}</span>}
                                </span>
                                <span className="flex w-24 items-center justify-end gap-1.5 text-xs text-daun-200">
                                    <span className={`size-2 rounded-full ${TITIK[p.status_ketersediaan]}`} aria-hidden="true" />
                                    {LABEL[p.status_ketersediaan]}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}

            {totalProduk > papan.length && (
                <Link href="/katalog" className="mt-4 inline-block text-sm font-semibold text-kunyit-400 hover:underline">
                    Lihat semua {totalProduk} sayur
                </Link>
            )}
        </section>
    );
}

export default function Beranda({ papan = [], kategoris = [], totalProduk = 0, testimonis = [] }) {
    const { profilToko: profil } = usePage().props;
    const chat = linkChatUmum(profil?.nomor_wa_internasional, profil?.nama_toko);

    return (
        <PublicLayout>
            <Head title={profil?.nama_toko ?? 'Toko Sayur'} />

            <div className="grid items-start gap-10 lg:grid-cols-2">
                <section aria-labelledby="judul-utama" className="lg:pt-6">
                    <h1 id="judul-utama" className="text-4xl font-extrabold leading-[1.1] sm:text-5xl">
                        Cek harga dan stok sayur sebelum ke toko.
                    </h1>
                    <p className="mt-4 max-w-prose text-lg text-daun-700">
                        {profil?.deskripsi ?? 'Lihat daftar sayur, harga, dan ketersediaannya langsung dari website, lalu pesan lewat WhatsApp.'}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        <Link href="/katalog" className="btn btn-primary">Lihat katalog sayur</Link>
                        {chat && (
                            <a href={chat} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                                Tanya lewat WhatsApp
                            </a>
                        )}
                    </div>

                    <dl className="mt-8 grid gap-4 border-t border-daun-100 pt-6 text-sm sm:grid-cols-2">
                        <div>
                            <dt className="font-semibold text-daun-700">Jam buka</dt>
                            <dd className="mt-1">{profil?.jam_operasional ?? '-'}</dd>
                        </div>
                        <div>
                            <dt className="font-semibold text-daun-700">Alamat</dt>
                            <dd className="mt-1">{profil?.alamat ?? '-'}</dd>
                        </div>
                    </dl>
                </section>

                <PapanHarga papan={papan} totalProduk={totalProduk} />
            </div>

            <section className="mt-14" aria-labelledby="judul-kategori">
                <h2 id="judul-kategori" className="mb-4 text-2xl font-bold">Belanja per kategori</h2>
                {kategoris.length === 0 ? (
                    <Kosong judul="Belum ada kategori" pesan="Kategori sayur akan muncul di sini setelah toko menambahkannya." />
                ) : (
                    <div className="flex flex-wrap gap-3">
                        {kategoris.map((k) => (
                            <Link
                                key={k.id}
                                href={`/katalog?kategori=${k.slug}`}
                                className="rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-inset ring-daun-200 hover:bg-daun-50"
                            >
                                {k.nama} <span className="tabular-nums text-daun-700">{k.produks_count}</span>
                            </Link>
                        ))}
                    </div>
                )}
            </section>

            {testimonis.length > 0 && (
                <section className="mt-14" aria-labelledby="judul-testimoni">
                    <h2 id="judul-testimoni" className="mb-4 text-2xl font-bold">Kata pelanggan</h2>
                    <div className="grid gap-4 md:grid-cols-3">
                        {testimonis.map((t) => (
                            <figure key={t.id} className="kartu flex flex-col p-5">
                                <Bintang nilai={t.rating} />
                                <blockquote className="mt-3 flex-1 text-sm">{t.komentar}</blockquote>
                                <figcaption className="mt-3 text-xs text-daun-700">
                                    {t.nama_pelanggan}
                                    {t.produk && (
                                        <>
                                            , tentang{' '}
                                            <Link href={`/katalog/${t.produk.slug}`} className="font-semibold hover:underline">{t.produk.nama}</Link>
                                        </>
                                    )}
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </section>
            )}
        </PublicLayout>
    );
}
