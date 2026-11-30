import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import HeaderHalaman from '@/Components/HeaderHalaman';
import KelolaMaster from '@/Components/KelolaMaster';

export default function Kategori({ items }) {
    return (
        <AppLayout lebar="max-w-5xl">
            <Head title="Kategori" />
            <HeaderHalaman
                posisi={[{ label: 'Dashboard', href: '/admin' }, { label: 'Kategori' }]}
                judul="Kategori sayur"
                deskripsi="Kategori dipakai untuk mengelompokkan produk di katalog pelanggan. Kategori yang masih punya produk tidak bisa dihapus."
            />
            <KelolaMaster
                dasar="/admin/kategori"
                label="kategori"
                contoh="Sayuran Hijau"
                items={items}
                pesanHapus="Kategori ini akan hilang dari daftar dan filter katalog."
            />
        </AppLayout>
    );
}
