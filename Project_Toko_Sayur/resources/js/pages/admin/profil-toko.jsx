import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import HeaderHalaman from '@/Components/HeaderHalaman';
import Field from '@/Components/Field';

export default function ProfilToko({ profil }) {
    const { data, setData, post, processing, errors } = useForm({
        nama_toko: profil.nama_toko ?? '',
        alamat: profil.alamat ?? '',
        jam_operasional: profil.jam_operasional ?? '',
        nomor_wa: profil.nomor_wa ?? '',
        deskripsi: profil.deskripsi ?? '',
        logo: null,
    });

    function handleSubmit(e) {
        e.preventDefault();
        post('/admin/profil-toko', { preserveScroll: true, forceFormData: true });
    }

    const kelas = (nama) => `input ${errors[nama] ? 'input-error' : ''}`;

    return (
        <AppLayout lebar="max-w-3xl">
            <Head title="Profil toko" />
            <HeaderHalaman
                posisi={[{ label: 'Dashboard', href: '/admin' }, { label: 'Profil toko' }]}
                judul="Profil toko"
                deskripsi="Informasi ini tampil di beranda dan bagian bawah setiap halaman pelanggan. Nomor WhatsApp dipakai untuk tombol pesan."
            />

            <form onSubmit={handleSubmit} noValidate className="kartu space-y-5 p-6">
                <Field id="nama_toko" label="Nama toko" error={errors.nama_toko}>
                    <input id="nama_toko" type="text" value={data.nama_toko} onChange={(e) => setData('nama_toko', e.target.value)} className={kelas('nama_toko')} />
                </Field>

                <Field id="alamat" label="Alamat" error={errors.alamat}>
                    <textarea id="alamat" rows={3} value={data.alamat} onChange={(e) => setData('alamat', e.target.value)} className={kelas('alamat')} />
                </Field>

                <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="jam_operasional" label="Jam operasional" error={errors.jam_operasional}>
                        <input id="jam_operasional" type="text" value={data.jam_operasional} onChange={(e) => setData('jam_operasional', e.target.value)} placeholder="Setiap hari, 06.00 - 17.00 WIB" className={kelas('jam_operasional')} />
                    </Field>
                    <Field id="nomor_wa" label="Nomor WhatsApp" hint="Boleh diawali 0 atau 62, misalnya 081234567890." error={errors.nomor_wa}>
                        <input id="nomor_wa" type="tel" inputMode="tel" value={data.nomor_wa} onChange={(e) => setData('nomor_wa', e.target.value)} className={kelas('nomor_wa')} />
                    </Field>
                </div>

                <Field id="deskripsi" label="Tentang toko (boleh kosong)" error={errors.deskripsi}>
                    <textarea id="deskripsi" rows={4} value={data.deskripsi} onChange={(e) => setData('deskripsi', e.target.value)} className={kelas('deskripsi')} />
                </Field>

                <Field id="logo" label="Logo (boleh kosong)" hint="JPG, PNG, atau WebP, maksimal 2 MB." error={errors.logo}>
                    {profil.logo_url && <img src={profil.logo_url} alt="Logo saat ini" className="mb-2 size-16 rounded-xl object-cover ring-1 ring-daun-100" />}
                    <input
                        id="logo"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => setData('logo', e.target.files?.[0] ?? null)}
                        className={`${kelas('logo')} file:mr-3 file:rounded-md file:border-0 file:bg-daun-50 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-daun-800`}
                    />
                </Field>

                <div className="border-t border-daun-100 pt-5">
                    <button type="submit" disabled={processing} className="btn btn-primary">
                        {processing ? 'Menyimpan...' : 'Simpan profil toko'}
                    </button>
                </div>
            </form>
        </AppLayout>
    );
}
