import { Link, usePage } from '@inertiajs/react';
import PesanFlash from '@/Components/PesanFlash';
import { linkChatUmum } from '@/lib/format';

const MENU = [
    { label: 'Beranda', href: '/', aktif: (j) => j === '/' },
    { label: 'Katalog Sayur', href: '/katalog', aktif: (j) => j.startsWith('/katalog') },
];

export default function PublicLayout({ children }) {
    const { props, url } = usePage();
    const profil = props.profilToko;
    const jalur = (url ?? '/').split('?')[0];
    const chat = linkChatUmum(profil?.nomor_wa_internasional, profil?.nama_toko);

    return (
        <div className="flex min-h-screen flex-col">
            <a
                href="#isi"
                className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:shadow-md"
            >
                Lewati ke konten
            </a>

            <header className="sticky top-0 z-40 border-b border-garis/80 bg-kertas/90 backdrop-blur-md">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
                    <Link href="/" className="group flex min-w-0 items-center gap-3">
                        {profil?.logo_url ? (
                            <img src={profil.logo_url} alt="" className="size-9 rounded-full object-cover ring-1 ring-garis" />
                        ) : (
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-daun-700 text-white transition-transform group-hover:scale-105">
                                <svg className="size-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                                </svg>
                            </span>
                        )}
                        <div className="min-w-0">
                            <span className="block truncate font-display text-lg font-bold leading-none text-tinta">
                                {profil?.nama_toko ?? 'Toko Sayur'}
                            </span>
                            <span className="mt-0.5 hidden text-[11px] font-medium text-tinta-redup sm:block">
                                Segar tiap pagi langsung dari kebun
                            </span>
                        </div>
                    </Link>

                    <nav aria-label="Menu utama" className="flex items-center gap-1.5 sm:gap-2">
                        {MENU.map((m) => {
                            const isAktif = m.aktif(jalur);
                            return (
                                <Link
                                    key={m.href}
                                    href={m.href}
                                    aria-current={isAktif ? 'page' : undefined}
                                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                                        isAktif
                                            ? 'bg-tinta text-white'
                                            : 'text-tinta-redup hover:bg-stone-200/60 hover:text-tinta'
                                    }`}
                                >
                                    {m.label}
                                </Link>
                            );
                        })}
                        {chat && (
                            <a
                                href={chat}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-sm ml-1 hidden rounded-full bg-daun-700 text-white hover:bg-daun-800 sm:inline-flex"
                            >
                                Pesan via WA
                            </a>
                        )}
                    </nav>
                </div>
            </header>

            <main id="isi" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
                <PesanFlash />
                {children}
            </main>

            <footer className="mt-12 border-t border-garis bg-white">
                <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm sm:grid-cols-12 sm:px-6">
                    <div className="sm:col-span-5">
                        <p className="font-display text-lg font-bold text-tinta">{profil?.nama_toko ?? 'Toko Sayur'}</p>
                        <p className="mt-2.5 max-w-sm leading-relaxed text-tinta-redup">
                            Menyediakan sayuran, bumbu dapur, dan bahan pangan segar pilihan setiap hari. Cek ketersediaan stok langsung sebelum memesan.
                        </p>
                    </div>
                    <div className="sm:col-span-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-stone-400">Lokasi Toko</p>
                        <p className="mt-2.5 leading-relaxed text-tinta-redup">{profil?.alamat ?? 'Alamat belum diatur'}</p>
                    </div>
                    <div className="sm:col-span-3">
                        <p className="text-xs font-bold uppercase tracking-wider text-stone-400">Jam Operasional</p>
                        <p className="mt-2.5 text-tinta-redup">{profil?.jam_operasional ?? '-'}</p>
                        {profil?.nomor_wa && (
                            <p className="mt-1.5 font-medium text-daun-700">WA: {profil.nomor_wa}</p>
                        )}
                    </div>
                </div>
                <div className="border-t border-garis/70 bg-kertas/50">
                    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-stone-500 sm:flex-row sm:px-6">
                        <p>&copy; {new Date().getFullYear()} {profil?.nama_toko ?? 'Toko Sayur'}. Hak cipta dilindungi.</p>
                        <Link href="/login" className="font-medium text-stone-500 transition-colors hover:text-tinta">
                            Area Pengelola &rarr;
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}