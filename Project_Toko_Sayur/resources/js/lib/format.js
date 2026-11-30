export const rupiah = (angka) => 'Rp ' + Number(angka || 0).toLocaleString('id-ID');

export const tanggal = (nilai) =>
    nilai
        ? new Date(nilai).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
        : '-';

/** Tautan wa.me dengan pesan otomatis berisi produk yang dipilih. */
export function linkWhatsApp(nomor, namaToko, produk) {
    if (!nomor) return null;

    const satuan = produk.satuan?.nama ? `/${produk.satuan.nama}` : '';
    const pesan =
        `Halo ${namaToko ?? 'Toko Sayur'}, saya mau pesan ${produk.nama} ` +
        `(${rupiah(produk.harga)}${satuan}). Apakah masih tersedia?`;

    return `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;
}

export const linkChatUmum = (nomor, namaToko) =>
    nomor ? `https://wa.me/${nomor}?text=${encodeURIComponent(`Halo ${namaToko ?? 'Toko Sayur'}, saya mau tanya soal sayur hari ini.`)}` : null;
