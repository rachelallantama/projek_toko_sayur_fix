export function statusDariStok(stok) {
    if (stok === '' || stok === null || stok === undefined) return null;
    const n = Number(stok);
    if (!Number.isFinite(n)) return null;
    if (n === 0) return 'habis';
    return n <= 5 ? 'stok_menipis' : 'tersedia';
}

const GAYA = {
    tersedia: { label: 'Tersedia', badan: 'bg-white/95 text-daun-800 ring-1 ring-inset ring-daun-200/80', titik: 'bg-daun-500' },
    stok_menipis: { label: 'Stok menipis', badan: 'bg-amber-50/95 text-kunyit-700 ring-1 ring-inset ring-amber-200/80', titik: 'bg-kunyit-400' },
    habis: { label: 'Habis', badan: 'bg-red-50/95 text-cabai-700 ring-1 ring-inset ring-red-200/80', titik: 'bg-cabai-500' },
};

export default function StatusBadge({ status }) {
    const gaya = GAYA[status];
    if (!gaya) return null;

    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold shadow-2xs backdrop-blur-xs ${gaya.badan}`}>
            <span className={`size-1.5 rounded-full ${gaya.titik}`} aria-hidden="true" />
            {gaya.label}
        </span>
    );
}

export { GAYA as GAYA_STATUS };