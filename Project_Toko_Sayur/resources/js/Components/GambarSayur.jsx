const PALET_ORGANIK = [
    'bg-emerald-50 text-emerald-800 ring-emerald-200/60',
    'bg-amber-50 text-amber-800 ring-amber-200/60',
    'bg-lime-50 text-lime-800 ring-lime-200/60',
    'bg-orange-50 text-orange-800 ring-orange-200/60',
    'bg-teal-50 text-teal-800 ring-teal-200/60',
    'bg-stone-100 text-stone-700 ring-stone-200/60',
];

function pilihWarna(nama = '') {
    let hash = 0;
    for (let i = 0; i < nama.length; i++) {
        hash = nama.charCodeAt(i) + ((hash << 5) - hash);
    }
    return PALET_ORGANIK[Math.abs(hash) % PALET_ORGANIK.length];
}

function inisialNama(nama = '') {
    const kata = nama.trim().split(/\s+/).filter(Boolean);
    if (kata.length === 0) return 'SY';
    if (kata.length === 1) return kata[0].slice(0, 2).toUpperCase();
    return (kata[0][0] + kata[1][0]).toUpperCase();
}

// Dibiarkan kosong agar pemanggilan lama tidak error, namun tidak lagi menampilkan emoji AI
export function emojiSayur() {
    return '';
}

const UKURAN = {
    sm: 'size-12 text-sm rounded-xl',
    md: 'size-16 text-lg rounded-2xl',
    lg: 'size-28 text-2xl rounded-2xl',
    xl: 'aspect-square w-full max-w-sm text-5xl rounded-3xl',
    kartu: 'aspect-[4/3] w-full text-3xl rounded-t-2xl',
};

export default function GambarSayur({ nama, foto, ukuran = 'md', className = '' }) {
    const warnaFallback = pilihWarna(nama);

    return (
        <div
            className={`relative grid shrink-0 place-items-center overflow-hidden ${
                foto ? 'bg-stone-100' : `${warnaFallback} ring-1 ring-inset`
            } ${UKURAN[ukuran] ?? UKURAN.md} ${className}`}
            aria-hidden={foto ? undefined : 'true'}
        >
            {foto ? (
                <img
                    src={foto}
                    alt={nama}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
            ) : (
                <div className="flex flex-col items-center justify-center select-none">
                    <span className="font-display font-bold tracking-tight opacity-85">
                        {inisialNama(nama)}
                    </span>
                    {ukuran === 'kartu' || ukuran === 'xl' ? (
                        <span className="mt-1 text-[11px] font-medium uppercase tracking-widest opacity-50">
                            Segar
                        </span>
                    ) : null}
                </div>
            )}
        </div>
    );
}