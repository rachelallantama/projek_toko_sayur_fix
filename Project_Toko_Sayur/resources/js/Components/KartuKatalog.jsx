import { Link } from '@inertiajs/react';
import GambarSayur from '@/Components/GambarSayur';
import LabelHarga from '@/Components/LabelHarga';
import StatusBadge from '@/Components/StatusBadge';
import Bintang from '@/Components/Bintang';
import TombolPesanWa from '@/Components/TombolPesanWa';

export default function KartuKatalog({ produk }) {
    return (
        <article className="kartu flex flex-col p-4">
            <div className="flex items-start gap-3">
                <GambarSayur nama={produk.nama} foto={produk.foto_url} />
                <div className="min-w-0 flex-1">
                    <h3 className="truncate text-base font-bold">
                        <Link href={`/katalog/${produk.slug}`} className="hover:underline">
                            {produk.nama}
                        </Link>
                    </h3>
                    <div className="mt-1.5">
                        <StatusBadge status={produk.status_ketersediaan} />
                    </div>
                    {produk.testimonis_count > 0 && (
                        <div className="mt-1.5">
                            <Bintang nilai={produk.rata_rating} jumlah={produk.testimonis_count} />
                        </div>
                    )}
                </div>
            </div>

            <div className="mt-4 flex items-end justify-between gap-2">
                <LabelHarga harga={produk.harga} satuan={produk.satuan?.nama} />
                <p className="text-sm text-daun-700">
                    Stok <span className="font-bold tabular-nums text-daun-900">{produk.stok}</span>
                </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-daun-100 pt-3">
                <Link href={`/katalog/${produk.slug}`} className="btn btn-ghost btn-sm">Lihat rincian</Link>
                <TombolPesanWa produk={produk} kecil penuh />
            </div>
        </article>
    );
}
