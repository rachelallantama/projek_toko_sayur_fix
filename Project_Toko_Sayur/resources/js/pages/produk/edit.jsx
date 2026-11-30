import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import HeaderHalaman from '@/Components/HeaderHalaman';
import FormProduk from '@/Components/FormProduk';
import PratinjauProduk from '@/Components/PratinjauProduk';

export default function Edit({ produk, kategoris, satuans }) {
    const { data, setData, post, processing, errors } = useForm({
        kategori_id: produk.kategori_id ?? '',
        satuan_id: produk.satuan_id ?? '',
        nama: produk.nama ?? '',
        harga: produk.harga ?? '',
        stok: produk.stok ?? '',
        deskripsi: produk.deskripsi ?? '',
        foto: null,
        _method: 'put',
    });

    function handleSubmit(e) {
        e.preventDefault();
        // Berkas hanya terkirim lewat POST; _method=put membuat Laravel memperlakukannya sebagai PUT.
        post(`/admin/produk/${produk.id}`, { forceFormData: true });
    }

    return (
        <AppLayout lebar="max-w-5xl">
            <Head title={`Ubah ${produk.nama}`} />

            <HeaderHalaman
                posisi={[
                    { label: 'Dashboard', href: '/admin' },
                    { label: 'Produk', href: '/admin/produk' },
                    { label: produk.nama, href: `/admin/produk/${produk.id}` },
                    { label: 'Ubah' },
                ]}
                judul={`Ubah ${produk.nama}`}
                deskripsi="Perbarui harga atau stok. Perubahan harga dicatat otomatis ke riwayat harga."
            />

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="kartu p-6 lg:col-span-2">
                    <FormProduk
                        data={data}
                        setData={setData}
                        errors={errors}
                        processing={processing}
                        kategoris={kategoris}
                        satuans={satuans}
                        onSubmit={handleSubmit}
                        labelTombol="Simpan perubahan"
                        labelProses="Menyimpan..."
                    />
                </div>
                <PratinjauProduk data={data} kategoris={kategoris} satuans={satuans} fotoLama={produk.foto_url} />
            </div>
        </AppLayout>
    );
}