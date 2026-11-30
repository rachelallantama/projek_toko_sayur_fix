import { Head, Link, useForm } from '@inertiajs/react';
import Field from '@/Components/Field';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({ email: '', password: '' });

    function handleSubmit(e) {
        e.preventDefault();
        post('/login');
    }

    return (
        <div className="grid min-h-screen bg-kertas md:grid-cols-2">
            <Head title="Masuk Pengelola" />

            <section className="hidden flex-col justify-between border-r border-garis bg-daun-50/70 p-12 md:flex">
                <Link href="/" className="flex items-center gap-2.5">
                    <span className="flex size-9 items-center justify-center rounded-full bg-daun-700 text-white">
                        <svg className="size-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                            <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                        </svg>
                    </span>
                    <span className="font-display text-lg font-bold text-tinta">Toko Sayur</span>
                </Link>

                <div className="max-w-md">
                    <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-daun-700 ring-1 ring-inset ring-daun-200">
                        Area Pengelola Lapak
                    </span>
                    <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.12] text-tinta lg:text-5xl">
                        Atur stok dan harga harian dengan mudah.
                    </h1>
                    <p className="mt-4 text-base leading-relaxed text-tinta-redup">
                        Setiap perubahan harga maupun ketersediaan barang akan langsung diperbarui pada halaman katalog pelanggan.
                    </p>
                </div>

                <div className="kartu max-w-sm p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">Catatan Harian</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-tinta-redup">
                        Pastikan pembaruan stok dilakukan setiap pagi sebelum toko dibuka agar pelanggan mendapatkan informasi yang akurat.
                    </p>
                </div>
            </section>

            <section className="flex items-center justify-center bg-white px-6 py-12">
                <div className="w-full max-w-sm">
                    <div className="mb-8 flex items-center gap-2.5 md:hidden">
                        <span className="flex size-8 items-center justify-center rounded-full bg-daun-700 text-white">
                            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                            </svg>
                        </span>
                        <span className="font-display text-base font-bold text-tinta">Toko Sayur</span>
                    </div>

                    <h2 className="text-2xl font-bold text-tinta sm:text-3xl">Masuk ke Dashboard</h2>
                    <p className="mt-1.5 text-sm text-tinta-redup">
                        Gunakan akun admin atau pemilik toko untuk melanjutkan.
                    </p>

                    <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                        <Field id="email" label="Alamat Email" error={errors.email}>
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                placeholder="admin@tokosayur.id"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className={`input ${errors.email ? 'input-error' : ''}`}
                                aria-invalid={errors.email ? true : undefined}
                                aria-describedby={errors.email ? 'email-galat' : undefined}
                            />
                        </Field>

                        <Field id="password" label="Kata Sandi" error={errors.password}>
                            <input
                                id="password"
                                type="password"
                                autoComplete="current-password"
                                placeholder="••••••••"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className={`input ${errors.password ? 'input-error' : ''}`}
                                aria-invalid={errors.password ? true : undefined}
                                aria-describedby={errors.password ? 'password-galat' : undefined}
                            />
                        </Field>

                        <button type="submit" disabled={processing} className="btn btn-primary w-full py-3">
                            {processing ? 'Memeriksa akun...' : 'Masuk'}
                        </button>
                    </form>

                    <div className="mt-8 border-t border-garis pt-5">
                        <Link href="/" className="text-sm font-medium text-tinta-redup transition-colors hover:text-tinta">
                            &larr; Kembali ke halaman depan
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}