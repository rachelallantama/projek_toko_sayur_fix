import { rupiah } from '@/lib/format';

export default function LabelHarga({ harga, satuan, besar = false }) {
    return (
        <div className="inline-flex items-baseline gap-1">
            <span className={`font-display font-bold tracking-tight tabular-nums text-tinta ${besar ? 'text-2xl sm:text-3xl' : 'text-lg'}`}>
                {rupiah(harga)}
            </span>
            {satuan && (
                <span className={`font-medium text-tinta-redup ${besar ? 'text-sm' : 'text-xs'}`}>
                    / {satuan}
                </span>
            )}
        </div>
    );
}