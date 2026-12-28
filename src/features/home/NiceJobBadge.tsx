'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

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

            {/* Fuegos artificiales — top right */}
            <svg className="absolute -top-8 -right-6 w-80 h-80 opacity-[0.10] pointer-events-none select-none" viewBox="0 0 100 100" fill="none">
                <g>
                    <path d="M50.0 37.0 L50.0 12.0" stroke="#D4A017" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="50.0" cy="7.0" r="2.4" fill="#D4A017" />
                    <path d="M56.5 38.7 L64.5 24.9" stroke="#C8102E" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="67.0" cy="20.6" r="2.4" fill="#C8102E" />
                    <path d="M61.3 43.5 L82.9 31.0" stroke="#00589E" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="87.2" cy="28.5" r="2.4" fill="#00589E" />
                    <path d="M63.0 50.0 L79.0 50.0" stroke="#D4A017" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="84.0" cy="50.0" r="2.4" fill="#D4A017" />
                    <path d="M61.3 56.5 L82.9 69.0" stroke="#C8102E" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="87.2" cy="71.5" r="2.4" fill="#C8102E" />
                    <path d="M56.5 61.3 L64.5 75.1" stroke="#00589E" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="67.0" cy="79.4" r="2.4" fill="#00589E" />
                    <path d="M50.0 63.0 L50.0 88.0" stroke="#D4A017" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="50.0" cy="93.0" r="2.4" fill="#D4A017" />
                    <path d="M43.5 61.3 L35.5 75.1" stroke="#C8102E" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="33.0" cy="79.4" r="2.4" fill="#C8102E" />
                    <path d="M38.7 56.5 L17.1 69.0" stroke="#00589E" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="12.8" cy="71.5" r="2.4" fill="#00589E" />
                    <path d="M37.0 50.0 L21.0 50.0" stroke="#D4A017" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="16.0" cy="50.0" r="2.4" fill="#D4A017" />
                    <path d="M38.7 43.5 L17.1 31.0" stroke="#C8102E" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="12.8" cy="28.5" r="2.4" fill="#C8102E" />
                    <path d="M43.5 38.7 L35.5 24.9" stroke="#00589E" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="33.0" cy="20.6" r="2.4" fill="#00589E" />
                    <circle cx="50" cy="50" r="3.2" fill="#D4A017" />
                </g>
            </svg>

            {/* Fuego artificial pequeño — top right, más abajo */}
            <svg className="absolute top-48 right-24 w-28 h-28 opacity-[0.09] pointer-events-none select-none hidden md:block" viewBox="-24 -24 48 48" fill="none">
                <g>
                    <path d="M0.0 -6.0 L0.0 -15.0" stroke="#D4A017" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="0.0" cy="-20.0" r="1.6" fill="#D4A017" />
                    <path d="M3.5 -4.9 L6.5 -8.9" stroke="#C8102E" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="9.4" cy="-12.9" r="1.6" fill="#C8102E" />
                    <path d="M5.7 -1.9 L14.3 -4.6" stroke="#00589E" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="19.0" cy="-6.2" r="1.6" fill="#00589E" />
                    <path d="M5.7 1.9 L10.5 3.4" stroke="#D4A017" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="15.2" cy="4.9" r="1.6" fill="#D4A017" />
                    <path d="M3.5 4.9 L8.8 12.1" stroke="#C8102E" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="11.8" cy="16.2" r="1.6" fill="#C8102E" />
                    <path d="M0.0 6.0 L0.0 11.0" stroke="#00589E" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="0.0" cy="16.0" r="1.6" fill="#00589E" />
                    <path d="M-3.5 4.9 L-8.8 12.1" stroke="#D4A017" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="-11.8" cy="16.2" r="1.6" fill="#D4A017" />
                    <path d="M-5.7 1.9 L-10.5 3.4" stroke="#C8102E" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="-15.2" cy="4.9" r="1.6" fill="#C8102E" />
                    <path d="M-5.7 -1.9 L-14.3 -4.6" stroke="#00589E" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="-19.0" cy="-6.2" r="1.6" fill="#00589E" />
                    <path d="M-3.5 -4.9 L-6.5 -8.9" stroke="#D4A017" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="-9.4" cy="-12.9" r="1.6" fill="#D4A017" />
                    <circle cx="0" cy="0" r="1.8" fill="#D4A017" />
                </g>
            </svg>

            {/* Copas de champagne — bottom left */}
            <svg className="absolute -bottom-6 -left-4 w-56 h-56 opacity-[0.10] pointer-events-none select-none" viewBox="0 0 120 120" fill="none">
                <g transform="translate(40 70) rotate(-18) scale(5.5)">
                    <path d="M-2.4 -8 L2.4 -8 L1.7 1 Q0 3 -1.7 1 Z" fill="#FFFFFF" fillOpacity="0.6" stroke="#00589E" strokeWidth="0.5" strokeLinejoin="round" />
                    <path d="M-2.1 -4.5 L2.1 -4.5 L1.6 1 Q0 2.6 -1.6 1 Z" fill="#D4A017" />
                    <path d="M0 3 V8" stroke="#00589E" strokeWidth="0.6" strokeLinecap="round" />
                    <path d="M-2.2 8.3 H2.2" stroke="#00589E" strokeWidth="0.7" strokeLinecap="round" />
                    <circle cx="-0.6" cy="-1.5" r="0.45" fill="#FFFFFF" />
                    <circle cx="0.7" cy="-3" r="0.35" fill="#FFFFFF" />
                </g>
                <g transform="translate(82 70) rotate(18) scale(5.5)">
                    <path d="M-2.4 -8 L2.4 -8 L1.7 1 Q0 3 -1.7 1 Z" fill="#FFFFFF" fillOpacity="0.6" stroke="#00589E" strokeWidth="0.5" strokeLinejoin="round" />
                    <path d="M-2.1 -4.5 L2.1 -4.5 L1.6 1 Q0 2.6 -1.6 1 Z" fill="#D4A017" />
                    <path d="M0 3 V8" stroke="#00589E" strokeWidth="0.6" strokeLinecap="round" />
                    <path d="M-2.2 8.3 H2.2" stroke="#00589E" strokeWidth="0.7" strokeLinecap="round" />
                    <circle cx="0.6" cy="-1.5" r="0.45" fill="#FFFFFF" />
                    <circle cx="-0.7" cy="-3" r="0.35" fill="#FFFFFF" />
                </g>
                {/* Destello del brindis */}
                <path d="M61 8 V30 M50 19 H72" stroke="#C8102E" strokeWidth="3" strokeLinecap="round" />
            </svg>

            {/* Confeti — bottom right */}
            <svg className="absolute bottom-2 right-6 w-44 h-32 opacity-[0.14] pointer-events-none select-none" viewBox="0 0 160 110" fill="none">
                <rect x="12" y="20" width="16" height="6" rx="1" fill="#C8102E" transform="rotate(25 20 23)" />
                <rect x="48" y="62" width="14" height="5" rx="1" fill="#00589E" transform="rotate(-30 55 64)" />
                <rect x="84" y="14" width="16" height="6" rx="1" fill="#D4A017" transform="rotate(60 92 17)" />
                <rect x="118" y="52" width="14" height="5" rx="1" fill="#E6397A" transform="rotate(-15 125 54)" />
                <rect x="30" y="88" width="15" height="5" rx="1" fill="#1FA3A3" transform="rotate(40 37 90)" />
                <rect x="102" y="88" width="16" height="6" rx="1" fill="#C8102E" transform="rotate(-50 110 91)" />
                <circle cx="70" cy="36" r="4" fill="#E6397A" />
                <circle cx="140" cy="24" r="3.5" fill="#00589E" />
                <circle cx="14" cy="60" r="3" fill="#D4A017" />
                <circle cx="150" cy="86" r="4" fill="#1FA3A3" />
                <path d="M120 8 l2.4 6.6 6.6 2.4 -6.6 2.4 -2.4 6.6 -2.4 -6.6 -6.6 -2.4 6.6 -2.4z" fill="#D4A017" />
                <path d="M62 94 l1.8 4.6 4.6 1.8 -4.6 1.8 -1.8 4.6 -1.8 -4.6 -4.6 -1.8 4.6 -1.8z" fill="#D4A017" />
            </svg>

            {/* Destellos — top left sutil */}
            <svg className="absolute top-6 left-1/4 w-20 h-20 opacity-[0.14] pointer-events-none select-none" viewBox="0 0 60 60" fill="none">
                <path d="M30 6 L35 25 L54 30 L35 35 L30 54 L25 35 L6 30 L25 25 Z" fill="#D4A017" />
                <path d="M50 6 L52 12 L58 14 L52 16 L50 22 L48 16 L42 14 L48 12 Z" fill="#D4A017" />
                <path d="M10 44 L11.6 48.4 L16 50 L11.6 51.6 L10 56 L8.4 51.6 L4 50 L8.4 48.4 Z" fill="#D4A017" />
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
                        {/* Año Nuevo — quitar el eyebrow después de la primera semana de enero */}
                        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-[#8a6d1d]">
                            <span className="h-px w-10 bg-[#d4a017]" aria-hidden="true" />
                            Here&apos;s to 2027
                            <span className="h-px w-10 bg-[#d4a017] md:hidden" aria-hidden="true" />
                        </p>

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