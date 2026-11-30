import { useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import Field from '@/Components/Field';
import Kosong from '@/Components/Kosong';
import KonfirmasiHapus from '@/Components/KonfirmasiHapus';

/**
 * Daftar sederhana dengan tambah, ubah nama, dan hapus.
 * Dipakai bersama oleh halaman Kategori dan Satuan.
 */
export default function KelolaMaster({ dasar, label, contoh, items = [], pesanHapus }) {
    const tambah = useForm({ nama: '' });
    const ubah = useForm({ nama: '' });
    const [sedangUbah, setSedangUbah] = useState(null);
    const [yangDihapus, setYangDihapus] = useState(null);
    const [menghapus, setMenghapus] = useState(false);

    function simpanBaru(e) {
        e.preventDefault();
        tambah.post(dasar, { preserveScroll: true, onSuccess: () => tambah.reset() });
    }

    function mulaiUbah(item) {
        ubah.clearErrors();
        ubah.setData('nama', item.nama);
        setSedangUbah(item.id);
    }

    function simpanUbah(e, item) {
        e.preventDefault();
        ubah.put(`${dasar}/${item.id}`, { preserveScroll: true, onSuccess: () => setSedangUbah(null) });
    }

    function hapus() {
        router.delete(`${dasar}/${yangDihapus.id}`, {
            preserveScroll: true,
            onStart: () => setMenghapus(true),
            onFinish: () => {
                setMenghapus(false);
                setYangDihapus(null);
            },
        });
    }

    return (
        <div className="grid gap-6 lg:grid-cols-3">
            <form onSubmit={simpanBaru} noValidate className="kartu h-fit space-y-4 p-6">
                <h2 className="text-lg font-bold">Tambah {label}</h2>
                <Field id="nama-baru" label={`Nama ${label}`} error={tambah.errors.nama}>
                    <input
                        id="nama-baru"
                        type="text"
                        value={tambah.data.nama}
                        onChange={(e) => tambah.setData('nama', e.target.value)}
                        placeholder={`Contoh: ${contoh}`}
                        className={`input ${tambah.errors.nama ? 'input-error' : ''}`}
                    />
                </Field>
                <button type="submit" disabled={tambah.processing} className="btn btn-primary w-full">
                    {tambah.processing ? 'Menyimpan...' : `Simpan ${label}`}
                </button>
            </form>

            <section className="lg:col-span-2" aria-label={`Daftar ${label}`}>
                {items.length === 0 ? (
                    <Kosong judul={`Belum ada ${label}`} pesan={`Tambahkan ${label} pertama lewat formulir di samping.`} />
                ) : (
                    <ul className="kartu divide-y divide-daun-100">
                        {items.map((item) => (
                            <li key={item.id} className="flex flex-wrap items-center gap-3 px-5 py-3">
                                {sedangUbah === item.id ? (
                                    <form onSubmit={(e) => simpanUbah(e, item)} noValidate className="flex min-w-0 flex-1 flex-wrap items-start gap-2">
                                        <div className="min-w-40 flex-1">
                                            <label htmlFor={`ubah-${item.id}`} className="sr-only">Nama {label}</label>
                                            <input
                                                id={`ubah-${item.id}`}
                                                type="text"
                                                autoFocus
                                                value={ubah.data.nama}
                                                onChange={(e) => ubah.setData('nama', e.target.value)}
                                                className={`input ${ubah.errors.nama ? 'input-error' : ''}`}
                                            />
                                            {ubah.errors.nama && <p className="mt-1 text-xs font-medium text-cabai-600">{ubah.errors.nama}</p>}
                                        </div>
                                        <button type="submit" disabled={ubah.processing} className="btn btn-primary btn-sm mt-1">Simpan</button>
                                        <button type="button" onClick={() => setSedangUbah(null)} className="btn btn-ghost btn-sm mt-1">Batal</button>
                                    </form>
                                ) : (
                                    <>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate font-semibold">{item.nama}</p>
                                            <p className="text-xs text-daun-700">{item.produks_count} produk</p>
                                        </div>
                                        <button type="button" onClick={() => mulaiUbah(item)} className="btn btn-ghost btn-sm">Ubah</button>
                                        <button type="button" onClick={() => setYangDihapus(item)} className="btn btn-sm text-cabai-600 hover:bg-cabai-100">Hapus</button>
                                    </>
                                )}
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            {yangDihapus && (
                <KonfirmasiHapus
                    nama={yangDihapus.nama}
                    pesan={pesanHapus}
                    memproses={menghapus}
                    onBatal={() => setYangDihapus(null)}
                    onYa={hapus}
                />
            )}
        </div>
    );
}
