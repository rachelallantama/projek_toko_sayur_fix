import { useState } from 'react';

function Ikon({ penuh, kelas = 'size-4' }) {
    return (
        <svg viewBox="0 0 20 20" className={`${kelas} ${penuh ? 'fill-kunyit-400' : 'fill-daun-100'}`} aria-hidden="true">
            <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8L10 1.5z" />
        </svg>
    );
}

/** Tampilan rating (hanya baca). */
export default function Bintang({ nilai = 0, jumlah, kelas }) {
    const bulat = Math.round(Number(nilai) || 0);

    return (
        <span className="inline-flex items-center gap-1.5">
            <span className="inline-flex" role="img" aria-label={`Rating ${Number(nilai || 0).toFixed(1)} dari 5`}>
                {[1, 2, 3, 4, 5].map((n) => <Ikon key={n} penuh={n <= bulat} kelas={kelas} />)}
            </span>
            {jumlah !== undefined && (
                <span className="text-xs text-daun-700">
                    {jumlah > 0 ? `${Number(nilai).toFixed(1)} (${jumlah} ulasan)` : 'Belum ada ulasan'}
                </span>
            )}
        </span>
    );
}

/** Pilihan rating 1-5 untuk formulir testimoni. */
export function InputRating({ nilai, onUbah }) {
    const [sorot, setSorot] = useState(0);
    const aktif = sorot || nilai;

    return (
        <div role="radiogroup" aria-label="Rating" className="flex gap-1" onMouseLeave={() => setSorot(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
                <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={nilai === n}
                    aria-label={`${n} bintang`}
                    onClick={() => onUbah(n)}
                    onMouseEnter={() => setSorot(n)}
                    className="rounded p-0.5 focus-visible:outline-2 focus-visible:outline-daun-600"
                >
                    <Ikon penuh={n <= aktif} kelas="size-8" />
                </button>
            ))}
        </div>
    );
}
