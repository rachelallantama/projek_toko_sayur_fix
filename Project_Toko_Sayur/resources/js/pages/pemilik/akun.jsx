import { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import HeaderHalaman from '@/Components/HeaderHalaman';
import Field from '@/Components/Field';
import KonfirmasiHapus from '@/Components/KonfirmasiHapus';
import { tanggal } from '@/lib/format';

export default function Akun({ akuns = [] }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '', email: '', password: '', password_confirmation: '',
    });
    const [yangDihapus, setYangDihapus] = useState(null);
    const [menghapus, setMenghapus] = useState(false);

    function simpan(e) {
        e.preventDefault();
        post('/admin/akun', { preserveScroll: true, onSuccess: () => reset() });
    }

    function hapus() {
        router.delete(`/admin/akun/${yangDihapus.id}`, {
            preserveScroll: true,
            onStart: () => setMenghapus(true),
            onFinish: () => { setMenghapus(false); setYangDihapus(null); },
        });
    }

    const kelas = (n) => `input ${errors[n] ? 'input-error' : ''}`;

    return (
        <AppLayout lebar="max-w-5xl">
            <Head title="Akun" />
            <HeaderHalaman
                posisi={[{ label: 'Dashboard', href: '/admin' }, { label: 'Akun' }]}
                judul="Akun admin"
                deskripsi="Hanya pemilik yang bisa menambah atau menghapus akun admin. Akun baru selalu berperan admin."
            />

            <div className="grid gap-6 lg:grid-cols-3">
                <form onSubmit={simpan} noValidate className="kartu h-fit space-y-4 p-6">
                    <h2 className="text-lg font-bold">Tambah admin</h2>
                    <Field id="name" label="Nama" error={errors.name}>
                        <input id="name" type="text" value={data.name} onChange={(e) => setData('name', e.target.value)} className={kelas('name')} />
                    </Field>
                    <Field id="email" label="Email" error={errors.email}>
                        <input id="email" type="email" autoComplete="off" value={data.email} onChange={(e) => setData('email', e.target.value)} className={kelas('email')} />
                    </Field>
                    <Field id="password" label="Kata sandi" hint="Minimal 8 karakter." error={errors.password}>
                        <input id="password" type="password" autoComplete="new-password" value={data.password} onChange={(e) => setData('password', e.target.value)} className={kelas('password')} />
                    </Field>
                    <Field id="password_confirmation" label="Ulangi kata sandi" error={errors.password_confirmation}>
                        <input id="password_confirmation" type="password" autoComplete="new-password" value={data.password_confirmation} onChange={(e) => setData('password_confirmation', e.target.value)} className={kelas('password_confirmation')} />
                    </Field>
                    <button type="submit" disabled={processing} className="btn btn-primary w-full">
                        {processing ? 'Menyimpan...' : 'Buat akun admin'}
                    </button>
                </form>

                <section className="lg:col-span-2" aria-label="Daftar akun">
                    <ul className="kartu divide-y divide-daun-100">
                        {akuns.map((a) => (
                            <li key={a.id} className="flex flex-wrap items-center gap-3 px-5 py-3">
                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-semibold">{a.name}</p>
                                    <p className="truncate text-xs text-daun-700">{a.email} &middot; dibuat {tanggal(a.created_at)}</p>
                                </div>
                                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${a.role === 'pemilik' ? 'bg-kunyit-100 text-kunyit-700' : 'bg-daun-100 text-daun-800'}`}>
                                    {a.role === 'pemilik' ? 'Pemilik' : 'Admin'}
                                </span>
                                {a.role === 'admin' && (
                                    <button type="button" onClick={() => setYangDihapus(a)} className="btn btn-sm text-cabai-600 hover:bg-cabai-100">
                                        Hapus
                                    </button>
                                )}
                            </li>
                        ))}
                    </ul>
                </section>
            </div>

            {yangDihapus && (
                <KonfirmasiHapus
                    nama={`akun ${yangDihapus.name}`}
                    pesan="Orang ini tidak bisa masuk lagi. Riwayat perubahan harga yang pernah dicatat tetap tersimpan."
                    memproses={menghapus}
                    onBatal={() => setYangDihapus(null)}
                    onYa={hapus}
                />
            )}
        </AppLayout>
    );
}
