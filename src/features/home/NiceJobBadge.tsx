'use client';

import { useEffect, useRef, useState } from 'react';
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
    const sectionRef = useRef<HTMLElement>(null);
    const badgeRef = useRef<HTMLDivElement>(null);
    const [loadSdk, setLoadSdk] = useState(false);
    const [badgeReady, setBadgeReady] = useState(false);

    // Carga el SDK solo cuando la sección está cerca de la pantalla
    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setLoadSdk(true);
                    io.disconnect();
                }
            },
            { rootMargin: '600px' } // empieza a cargar 600px antes de llegar
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    // Oculta el skeleton cuando el SDK de NiceJob inyecta el badge
    // Oculta el skeleton cuando el badge ya tiene su alto real (no solo el loader)
    useEffect(() => {
        if (!loadSdk) return;
        const el = badgeRef.current;
        if (!el) return;

        const ro = new ResizeObserver(() => {
            if (el.offsetHeight > 200) {
                setBadgeReady(true);
                ro.disconnect();
            }
        });
        ro.observe(el);

        // Respaldo: si el SDK no carga, no dejar el skeleton para siempre
        const t = setTimeout(() => {
            setBadgeReady(true);
            ro.disconnect();
        }, 8000);

        return () => {
            ro.disconnect();
            clearTimeout(t);
        };
    }, [loadSdk]);

    return (
        <section ref={sectionRef} className="w-full bg-[#F2F2F2] py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">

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

                    {/* Columna Izquierda: Trust Badge con skeleton mientras carga */}
                    <div className="flex justify-center w-full">
                        <div className="relative w-full max-w-[320px] min-h-[510px]">

                            {/* Skeleton */}
                            <div
                                aria-hidden="true"
                                className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${badgeReady ? 'opacity-0' : 'opacity-100'}`}
                            >
                                <div className="h-full rounded-lg bg-white shadow-md p-6 animate-pulse">
                                    {/* Rated + reviews */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="h-4 w-4 rounded-full bg-gray-200" />
                                            <div className="h-3 w-10 rounded bg-gray-200" />
                                        </div>
                                        <div className="h-3 w-20 rounded bg-gray-200" />
                                    </div>
                                    <div className="mt-3 h-3 w-28 rounded bg-gray-200" />

                                    {/* Puntaje + estrellas por plataforma */}
                                    <div className="mt-4 flex items-start justify-between">
                                        <div>
                                            <div className="h-12 w-20 rounded bg-gray-200" />
                                            <div className="mt-3 h-5 w-32 rounded bg-gray-200" />
                                        </div>
                                        <div className="space-y-3 pt-2">
                                            <div className="h-3.5 w-24 rounded bg-gray-200" />
                                            <div className="h-3.5 w-24 rounded bg-gray-200" />
                                        </div>
                                    </div>

                                    <div className="my-6 h-px w-full bg-gray-200" />

                                    {/* Reseñas */}
                                    {[0, 1, 2].map((i) => (
                                        <div key={i} className="mb-7 flex items-start gap-4">
                                            <div className="h-10 w-10 shrink-0 rounded-full bg-gray-200" />
                                            <div className="flex-1 space-y-2.5 pt-1">
                                                <div className="h-3.5 w-full rounded bg-gray-200" />
                                                <div className="h-3.5 w-5/6 rounded bg-gray-200" />
                                                <div className="h-3.5 w-2/3 rounded bg-gray-200" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Badge real de NiceJob */}
                            <div ref={badgeRef} className="nj-badge" data-show-reviews="1" />
                        </div>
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

            {/* El SDK se carga solo cuando la sección está cerca de la pantalla */}
            {loadSdk && (
                <Script
                    src="https://cdn.nicejob.co/js/sdk.min.js?id=7831c254-c2ab-4227-b769-bdeaec036bef"
                    strategy="afterInteractive"
                />
            )}
        </section>
    );
}