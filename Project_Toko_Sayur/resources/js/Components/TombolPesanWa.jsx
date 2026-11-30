import { usePage } from '@inertiajs/react';
import { linkWhatsApp } from '@/lib/format';

// Alur pelanggan: pilih produk, tekan tombol, chat WhatsApp terbuka dengan pesan yang sudah terisi.
export default function TombolPesanWa({ produk, kecil = false, penuh = false }) {
    const { profilToko } = usePage().props;
    const ukuran = kecil ? 'btn-sm' : '';
    const lebar = penuh ? 'w-full' : '';

    if (produk.status_ketersediaan === 'habis') {
        return (
            <button type="button" disabled className={`btn btn-ghost ${ukuran} ${lebar}`}>
                Stok habis
            </button>
        );
    }

    const href = linkWhatsApp(profilToko?.nomor_wa_internasional, profilToko?.nama_toko, produk);
    if (!href) return null;

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn bg-daun-600 text-white hover:bg-daun-700 ${ukuran} ${lebar}`}
        >
            Pesan via WhatsApp
        </a>
    );
}
