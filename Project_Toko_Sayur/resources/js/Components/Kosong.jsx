export default function Kosong({ ikon, judul, pesan, aksi }) {
    return (
        <div className="kartu flex flex-col items-center px-6 py-14 text-center">
            <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-stone-100 text-stone-500" aria-hidden="true">
                {ikon ?? (
                    <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                        <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
                    </svg>
                )}
            </div>
            <h2 className="text-base font-bold text-tinta">{judul}</h2>
            {pesan && <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-tinta-redup">{pesan}</p>}
            {aksi && <div className="mt-5">{aksi}</div>}
        </div>
    );
}