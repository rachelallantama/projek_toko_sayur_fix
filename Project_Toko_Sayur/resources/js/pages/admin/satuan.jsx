import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import HeaderHalaman from '@/Components/HeaderHalaman';
import KelolaMaster from '@/Components/KelolaMaster';

export default function Satuan({ items }) {
    return (
        <AppLayout lebar="max-w-5xl">
            <Head title="Satuan" />
            <HeaderHalaman
                posisi={[{ label: 'Dashboard', href: '/admin' }, { label: 'Satuan' }]}
                judul="Satuan jual"
                deskripsi="Satuan ukur jual, misalnya kg, ikat, papan, atau pcs."
            />
            <KelolaMaster
                dasar="/admin/satuan"
                label="satuan"
                contoh="ikat"
                items={items}
                pesanHapus="Produk yang memakai satuan ini tetap ada, tetapi tampil tanpa satuan."
            />
        </AppLayout>
    );
}
