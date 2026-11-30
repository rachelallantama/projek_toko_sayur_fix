import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import PesanFlash from '@/Components/PesanFlash';

const MENU_STAFF = [
    { label: 'Dashboard', href: '/admin', aktif: (j) => j === '/admin' },
    { label: 'Produk', href: '/admin/produk', aktif: (j) => j.startsWith('/admin/produk') },
    { label: 'Kategori', href: '/admin/kategori', aktif: (j) => j.startsWith('/admin/kategori') },
    { label: 'Satuan', href: '/admin/satuan', aktif: (j) => j.startsWith('/admin/satuan') },
    { label: 'Profil Toko', href: '/admin/profil-toko', aktif: (j) => j.startsWith('/admin/profil-toko') },
];

const MENU_PEMILIK = [
    { label: 'Performa', href: '/admin/performa', aktif: (j) => j.startsWith('/admin/performa') },
    { label: 'Akun', href: '/admin/akun', aktif: (j) => j.startsWith('/admin/akun') },
];

const NAMA_PERAN = { admin: 'Admin', pemilik: 'Pemilik' };

export default function AppLayout({ children, lebar = 'max-w-6xl' }) {
    const { props, url } = usePage();
    const user = props.auth?.user;
    const [menuTerbuka, setMenuTerbuka] = useState(false);

    const jalur = (url ?? '/').split('?')[0];
    const menu = user?.role === 'pemilik' ? [...MENU_STAFF, ...MENU_PEMILIK] : MENU_STAFF;

    return (
        <div className="flex min-h-screen flex-col">
            <a
                href="#isi"
                className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:shadow-md"
            >
                Lewati ke konten
            </a>

            <header className="sticky top-0 z-40 border-b border-garis/80 bg-white/95 backdrop-blur-md">
                <div className={`mx-auto flex items-center justify-between gap-4 px-4 py-3 sm:px-6 ${lebar}`}>
                    <div className="flex items-center gap-6">
                        <Link href="/admin" className="flex items-center gap-2.5">
                            <span className="flex size-8 items-center justify-center rounded-lg bg-daun-700 text-white">
                                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                                </svg>
                            </span>
                            <span className="font-display text-base font-bold text-tinta">Panel Toko</span>
                        </Link>

                        <nav aria-label="Menu dashboard" className="hidden items-center gap-1 lg:flex">
                            {menu.map((m) => {
                                const aktif = m.aktif(jalur);
                                return (
                                    <Link
                                        key={m.href}
                                        href={m.href}
                                        aria-current={aktif ? 'page' : undefined}
                                        className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                                            aktif
                                                ? 'bg-stone-100 font-semibold text-tinta'
                                                : 'text-tinta-redup hover:bg-stone-50 hover:text-tinta'
                                        }`}
                                    >
                                        {m.label}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    <div className="hidden items-center gap-3 lg:flex">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-daun-700 transition-colors hover:bg-daun-50"
                        >
                            <span>Lihat Katalog</span>
                            <span aria-hidden="true">&nearr;</span>
                        </Link>
                        {user && (
                            <div className="flex items-center gap-3 border-l border-garis pl-3">
                                <div className="text-right leading-tight">
                                    <p className="text-xs font-semibold text-tinta">{user.name}</p>
                                    <p className="text-[11px] text-stone-400">{NAMA_PERAN[user.role] ?? user.role}</p>
                                </div>
                                <Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                    className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-stone-500 transition-colors hover:bg-cabai-100/60 hover:text-cabai-700"
                                >
                                    Keluar
                                </Link>
                            </div>
                        )}
                    </div>

                    <button
                        type="button"
                        className="rounded-lg p-2 text-tinta-redup hover:bg-stone-100 lg:hidden"
                        aria-label="Buka menu"
                        aria-expanded={menuTerbuka}
                        onClick={() => setMenuTerbuka((b) => !b)}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                            {menuTerbuka ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                        </svg>
                    </button>
                </div>

                {menuTerbuka && (
                    <div className="border-t border-garis bg-white px-4 pb-4 pt-2 lg:hidden">
                        <nav aria-label="Menu dashboard" className="flex flex-col gap-1">
                            {menu.map((m) => (
                                <Link
                                    key={m.href}
                                    href={m.href}
                                    onClick={() => setMenuTerbuka(false)}
                                    className={`rounded-lg px-3 py-2 text-sm font-medium ${
                                        m.aktif(jalur) ? 'bg-stone-100 font-semibold text-tinta' : 'text-tinta-redup'
                                    }`}
                                >
                                    {m.label}
                                </Link>
                            ))}
                            <Link href="/" className="rounded-lg px-3 py-2 text-sm font-semibold text-daun-700">
                                Lihat Katalog Pelanggan &nearr;
                            </Link>
                        </nav>
                        {user && (
                            <div className="mt-3 flex items-center justify-between border-t border-garis pt-3">
                                <p className="text-xs text-tinta-redup">
                                    <span className="font-semibold text-tinta">{user.name}</span>{' '}
                                    <span>({NAMA_PERAN[user.role] ?? user.role})</span>
                                </p>
                                <Link href="/logout" method="post" as="button" className="text-xs font-semibold text-cabai-600">
                                    Keluar
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </header>

            <main id="isi" className={`mx-auto w-full flex-1 px-4 py-8 sm:px-6 ${lebar}`}>
                <PesanFlash />
                {children}
            </main>

            <footer className="mt-12 border-t border-garis/80 bg-white/60 py-4 text-center text-xs text-stone-400">
                Sistem Pengelolaan Stok &amp; Harga Toko Sayur
            </footer>
        </div>
    );
}