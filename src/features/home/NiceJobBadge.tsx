'use client';

import Script from 'next/script';

// ── Acebo pequeño para la etiqueta navideña ──────────────────
function HollyIcon({ size = 16 }: { size?: number }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={{ flexShrink: 0 }}>
            <path
                d="M11 11.5c-1.2-.6-2-1.9-3.3-1.7-1.3.2-1.5-1-2.8-1.1-1.1-.1-1.9-1.2-3-.8.3 1.1-.2 2.1.9 2.9-.8 1.2.2 2.1.1 3.3 1 .5 1.8 1.6 3 1.2.7 1.1 2 1 3.1.7 1.8-.5 2.8-2.1 2-4.5z"
                fill="#1f7a3a"
            />
            <path
                d="M13 11.5c1.2-.6 2-1.9 3.3-1.7 1.3.2 1.5-1 2.8-1.1 1.1-.1 1.9-1.2 3-.8-.3 1.1.2 2.1-.9 2.9.8 1.2-.2 2.1-.1 3.3-1 .5-1.8 1.6-3 1.2-.7 1.1-2 1-3.1.7-1.8-.5-2.8-2.1-2-4.5z"
                fill="#2a9348"
            />
            <circle cx="10.4" cy="14.6" r="2.3" fill="#c8102e" />
            <circle cx="14.2" cy="14.9" r="2.3" fill="#d9182f" />
            <circle cx="12.2" cy="17.6" r="2.3" fill="#b30d27" />
        </svg>
    );
}

export default function NiceJobReviewsSection() {
    return (
        <section className="w-full bg-[#F2F2F2] py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">

            {/* Esfera navideña — top right */}
            <svg className="absolute -top-6 right-0 w-72 h-72 opacity-[0.08] pointer-events-none select-none" viewBox="0 0 100 100" fill="none">
                {/* Hilo */}
                <path d="M50 0 L50 14" stroke="#8A6A12" strokeWidth="1.6" strokeLinecap="round" />
                {/* Casquillo */}
                <rect x="42" y="14" width="16" height="8" rx="2" fill="#D4A017" />
                <rect x="45" y="14" width="10" height="2.4" rx="1.2" fill="#F2CC4E" opacity="0.8" />
                {/* Esfera */}
                <circle cx="50" cy="58" r="34" fill="#C8102E" />
                {/* Sombra inferior */}
                <path d="M20 72 C28 90 60 98 78 82 C84 77 87 72 88 66 C88 86 66 98 44 94 C32 91 24 82 20 72 Z" fill="#8F0A20" opacity="0.6" />
                {/* Franja dorada */}
                <path d="M17 54 C38 66 62 66 83 54" stroke="#F2CC4E" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
                <path d="M19 66 C40 77 60 77 81 66" stroke="#F2CC4E" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
                {/* Brillo */}
                <ellipse cx="36" cy="40" rx="5" ry="12" fill="#FFFFFF" opacity="0.3" transform="rotate(25 36 40)" />
            </svg>

            {/* Ramitas de acebo — bottom left */}
            <svg className="absolute -bottom-4 -left-4 w-56 h-56 opacity-[0.10] pointer-events-none select-none" viewBox="0 0 120 120" fill="none">
                <defs>
                    <g id="nj-holly">
                        <path
                            d="M11 11.5c-1.2-.6-2-1.9-3.3-1.7-1.3.2-1.5-1-2.8-1.1-1.1-.1-1.9-1.2-3-.8.3 1.1-.2 2.1.9 2.9-.8 1.2.2 2.1.1 3.3 1 .5 1.8 1.6 3 1.2.7 1.1 2 1 3.1.7 1.8-.5 2.8-2.1 2-4.5z"
                            fill="#1f7a3a"
                        />
                        <path d="M3.2 10.6c2.2.9 4.7 1.9 7.2 2.6" stroke="#0f4d22" strokeWidth="0.6" strokeLinecap="round" opacity="0.7" />
                        <path
                            d="M13 11.5c1.2-.6 2-1.9 3.3-1.7 1.3.2 1.5-1 2.8-1.1 1.1-.1 1.9-1.2 3-.8-.3 1.1.2 2.1-.9 2.9.8 1.2-.2 2.1-.1 3.3-1 .5-1.8 1.6-3 1.2-.7 1.1-2 1-3.1.7-1.8-.5-2.8-2.1-2-4.5z"
                            fill="#2a9348"
                        />
                        <path d="M20.8 10.6c-2.2.9-4.7 1.9-7.2 2.6" stroke="#0f4d22" strokeWidth="0.6" strokeLinecap="round" opacity="0.7" />
                        <circle cx="10.4" cy="14.6" r="2.3" fill="#c8102e" />
                        <circle cx="14.2" cy="14.9" r="2.3" fill="#d9182f" />
                        <circle cx="12.2" cy="17.6" r="2.3" fill="#b30d27" />
                    </g>
                </defs>
                {/* Ramita grande */}
                <use href="#nj-holly" transform="translate(6 42) scale(4.4)" />
                {/* Ramita mediana */}
                <use href="#nj-holly" transform="translate(52 62) rotate(-18 12 12) scale(2.8)" opacity="0.9" />
                {/* Ramita pequeña */}
                <use href="#nj-holly" transform="translate(2 14) rotate(14 12 12) scale(1.8)" opacity="0.8" />
            </svg>

            {/* Bastón de caramelo — bottom right */}
            <svg className="absolute bottom-0 right-10 w-16 h-36 opacity-[0.12] pointer-events-none select-none rotate-12" viewBox="0 0 60 130" fill="none">
                <path d="M40 128 L40 42 C40 10 8 10 8 38" stroke="#C8102E" strokeWidth="10" strokeLinecap="round" />
                <path d="M40 128 L40 42 C40 10 8 10 8 38" stroke="#FFFFFF" strokeWidth="10" strokeDasharray="7 11" strokeDashoffset="2" />
            </svg>

            {/* Copo de nieve flotando — top left sutil */}
            <svg className="absolute top-8 left-1/4 w-16 h-16 opacity-[0.10] pointer-events-none select-none -rotate-12" viewBox="0 0 60 60" fill="none">
                <g stroke="#5b9ac4" strokeWidth="2" strokeLinecap="round">
                    <g>
                        <path d="M30 6 L30 54" />
                        <path d="M30 14 L24 8 M30 14 L36 8" />
                        <path d="M30 46 L24 52 M30 46 L36 52" />
                    </g>
                    <g transform="rotate(60 30 30)">
                        <path d="M30 6 L30 54" />
                        <path d="M30 14 L24 8 M30 14 L36 8" />
                        <path d="M30 46 L24 52 M30 46 L36 52" />
                    </g>
                    <g transform="rotate(120 30 30)">
                        <path d="M30 6 L30 54" />
                        <path d="M30 14 L24 8 M30 14 L36 8" />
                        <path d="M30 46 L24 52 M30 46 L36 52" />
                    </g>
                </g>
            </svg>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center rounded-none p-4 sm:p-6 md:p-10">

                    {/* Columna Izquierda: El Trust Badge centrado */}
                    <div className="flex justify-center w-full">
                        <div className="nj-badge" data-show-reviews="1" />
                    </div>

                    {/* Columna Derecha: Texto explicativo y botón */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6">
                        {/* Navidad — quitar después de las fiestas */}
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#c8102e]/30 bg-[#c8102e]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#9b0d23]">
                            <HollyIcon size={16} />
                            Happy Holidays
                        </span>

                        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
                            Did you work with us?
                        </h3>
                        <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-md">
                            Your feedback is essential to help us keep improving and serving you better. Share your experience with us!
                        </p>

                        {/* Fallback rastreable para crawlers — NiceJob SDK reemplaza el href en runtime */}
                        <a
                            href="https://nicejob.com/advanced-roofing-team/invite"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="nj-review inline-flex items-center justify-center rounded-none bg-[#0052A3] px-8 py-4 text-base font-bold text-white shadow-md transition-all hover:bg-[#003d7a]"
                            data-fallback-href="https://nicejob.com/advanced-roofing-team/invite"
                        >
                            Leave us a review!
                        </a>
                    </div>

                </div>
            </div>

            <Script
                src="https://cdn.nicejob.co/js/sdk.min.js?id=7831c254-c2ab-4227-b769-bdeaec036bef"
                strategy="lazyOnload"
            />
        </section>
    );
}