'use client';
import {useState, useRef, useEffect} from 'react';
import styles from './VideoBanner.module.css';
import {PlayIcon, DescriptionIcon, NextdoorIcon} from '@/shared/Icons/Icons';
import Link from 'next/link';
import {InspectionBadge} from "@/features/home/InspectionBadge/InspectionBadge";
import {
    FacebookIcon,
    XIcon,
    HouzzIcon,
    GoogleBusinessIcon
} from "@/shared/Icons/Icons";

interface VideoBannerProps {
    showSubtitle?: boolean;
}

// ── Decoración de Año Nuevo (SVG) ────────────────────────────
// Fuegos artificiales (para fondo oscuro): rayos dorados y blancos
function FireworkIcon({ size = 20 }: { size?: number }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={{ flexShrink: 0 }}>
            <g strokeWidth="1.8" strokeLinecap="round">
                <path d="M12 2.5v4.5" stroke="#f2cc4e" />
                <path d="M12 17v4.5" stroke="#f2cc4e" />
                <path d="M2.5 12H7" stroke="#ffffff" />
                <path d="M17 12h4.5" stroke="#ffffff" />
                <path d="M5.3 5.3l3.2 3.2" stroke="#ffffff" />
                <path d="M15.5 15.5l3.2 3.2" stroke="#ffffff" />
                <path d="M18.7 5.3l-3.2 3.2" stroke="#f2cc4e" />
                <path d="M8.5 15.5l-3.2 3.2" stroke="#f2cc4e" />
            </g>
            <circle cx="12" cy="12" r="1.8" fill="#ff5a6e" />
        </svg>
    );
}

// Dos copas de champagne brindando (para fondo oscuro)
function ChampagneIcon({ size = 20 }: { size?: number }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={{ flexShrink: 0 }}>
            <g transform="translate(8.2 12.5) rotate(-18)">
                <path d="M-2.4 -8 L2.4 -8 L1.7 1 Q0 3 -1.7 1 Z" fill="#ffffff" fillOpacity="0.18" stroke="#ffffff" strokeWidth="1" strokeLinejoin="round" />
                <path d="M-2.1 -4.5 L2.1 -4.5 L1.6 1 Q0 2.6 -1.6 1 Z" fill="#f2cc4e" />
                <path d="M0 3 V8" stroke="#ffffff" strokeWidth="1.1" strokeLinecap="round" />
                <path d="M-2.2 8.3 H2.2" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="-0.6" cy="-1.5" r="0.5" fill="#ffffff" />
                <circle cx="0.7" cy="-3" r="0.4" fill="#ffffff" />
            </g>
            <g transform="translate(15.8 12.5) rotate(18)">
                <path d="M-2.4 -8 L2.4 -8 L1.7 1 Q0 3 -1.7 1 Z" fill="#ffffff" fillOpacity="0.18" stroke="#ffffff" strokeWidth="1" strokeLinejoin="round" />
                <path d="M-2.1 -4.5 L2.1 -4.5 L1.6 1 Q0 2.6 -1.6 1 Z" fill="#f2cc4e" />
                <path d="M0 3 V8" stroke="#ffffff" strokeWidth="1.1" strokeLinecap="round" />
                <path d="M-2.2 8.3 H2.2" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="0.6" cy="-1.5" r="0.5" fill="#ffffff" />
                <circle cx="-0.7" cy="-3" r="0.4" fill="#ffffff" />
            </g>
            <path d="M12 1.2v3.2M10.4 2.8h3.2" stroke="#ff5a6e" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
    );
}

// Guirnalda de estrellas doradas y plateadas en la parte superior del hero (solo opacidad animada = liviana)
const STAR_COLORS = ["#f2cc4e", "#e6edf5", "#ffd98a", "#ffffff"];
const STAR_COUNT = 28;

function NewYearGarland() {
    return (
        <div className="ny-garland" aria-hidden="true">
            <style>{`
                .ny-garland {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 40px;
                    display: flex;
                    overflow: hidden;
                    pointer-events: none;
                    z-index: 3;
                }
                .ny-garland svg { flex: 0 0 auto; }
                .ny-star { animation: nyTwinkle 1.8s ease-in-out infinite; }
                @keyframes nyTwinkle {
                    0%, 100% { opacity: 1; }
                    50%      { opacity: 0.3; }
                }
                @media (prefers-reduced-motion: reduce) {
                    .ny-star { animation: none; }
                }
            `}</style>
            {Array.from({ length: STAR_COUNT }, (_, i) => {
                const color = STAR_COLORS[i % STAR_COLORS.length];
                return (
                    <svg key={i} viewBox="0 0 100 40" width="100" height="40">
                        <path d="M0 2 Q50 22 100 2" stroke="#9aa7b5" strokeWidth="1.4" fill="none" />
                        <g className="ny-star" style={{ animationDelay: `${(i % 4) * 0.45}s` }}>
                            <circle cx="50" cy="22" r="11" fill={color} opacity="0.22" />
                            <polygon
                                points="50,13 52.6,19.4 59.5,19.9 54.2,24.4 55.9,31.1 50,27.5 44.1,31.1 45.8,24.4 40.5,19.9 47.4,19.4"
                                fill={color}
                            />
                        </g>
                    </svg>
                );
            })}
        </div>
    );
}

export default function VideoBanner({ showSubtitle = true }: VideoBannerProps) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isPlaying, setIsPlaying] = useState(true);
    const videoRef = useRef<HTMLVideoElement>(null);

    const togglePlay = () => {
        const video = videoRef.current;
        if (!video) return;
        if (isPlaying) {
            video.pause();
        } else {
            video.play();
        }
        setIsPlaying(!isPlaying);
    };

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.muted = true;
        }
    }, []);

    return (
        <>
            <section className={styles.heroSection}>
                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className={styles.videoBg}
                    poster="/assets/images/features/home/hero-mobile-bg.webp"
                    onCanPlay={(e) => (e.currentTarget.muted = true)}
                >
                    <source src="/assets/videos/hero_optimized.mp4" type="video/mp4" />
                </video>

                <div className={styles.heroOverlay}></div>

                <NewYearGarland />

                <div className={styles.heroContent}>
                    <svg className={styles.flairSvg} viewBox="0 0 24 24">
                        <path
                            d="M23.996 13.743C23.982 13.798 23.933 13.833 23.879 13.833C23.869 13.833 23.86 13.832 23.85 13.829L12 10.814L0.151 13.829C0.087 13.846 0.021 13.808 0.004 13.743C-0.013 13.68 0.024 13.613 0.088 13.595L11.967 10.17C11.989 10.164 12.012 10.164 12.034 10.17L23.913 13.595C23.976 13.613 24.013 13.68 23.996 13.743Z"
                            fill="white"
                        />
                    </svg>

                    <h1 className={styles.heroTitle}>We&apos;ve Got You Covered</h1>
                    {showSubtitle && (
                        <>
                            {/* Año Nuevo — quitar la insignia y la guirnalda después de la primera semana de enero */}
                            <p className={styles.heroSubtitle}>
                                Here&apos;s to a strong roof and a great year ahead
                                {/*Wishing every family a warm and joyful holiday season*/}
                                {/*Grateful for the families who trust us with their homes*/}
                                {/*A Strong Roof Makes a Cozy Fall*/}
                                {/*Chicago&apos;s Trusted Roofing & Storm Recovery Team*/}
                            </p>
                        </>
                    )}


                    <Link href="/contact-us" className={styles.contactBtn} title="Go to our contact page">
                        Contact Us
                    </Link>

                </div>

                <div className={styles.socialIcons}>
                    <Link
                        href="https://www.facebook.com/profile.php?id=61580667170717"
                        className={styles.socialIcon}
                        target="_blank"
                        aria-label="Visit our Facebook page"
                        rel="noopener noreferrer"
                    >
                        <FacebookIcon />
                    </Link>

                    <Link
                        href="https://x.com/advanced_team26"
                        className={styles.socialIcon}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Follow us on X (Twitter)"
                    >
                        <XIcon />
                    </Link>

                    <Link
                        href="https://nextdoor.com/pages/advanced-roofing-team-construction-rolling-meadows-il-1/"
                        className={styles.socialIcon}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View our profile on NextDoor"
                    >
                        <NextdoorIcon />
                    </Link>

                    <Link
                        href="https://www.houzz.com/hznb/professionals/roofing-and-gutters/advanced-roofing-team-construction-pfvwus-pf~314416282"
                        className={styles.socialIcon}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Check our reviews on Houzz"
                    >
                        <HouzzIcon />
                    </Link>

                    <Link
                        href="https://www.google.com/maps"
                        className={styles.socialIcon}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Find us on Google Business"
                    >
                        <GoogleBusinessIcon />
                    </Link>

                </div>

                <div className={styles.videoControls}>
                    <div className={styles.buttonContainer}>
                        <button className={styles.controlBtn} aria-label="Play/Pause" onClick={togglePlay}>
        <span className="material-icons">
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
        </span>
                        </button>
                        <button
                            className={styles.controlBtn}
                            onClick={() => setIsDialogOpen(true)}
                            aria-label="Process info"
                        >
                            <span className="material-icons"><DescriptionIcon /></span>
                        </button>
                    </div>


                    <div className={styles.pushRight}>
                        <InspectionBadge/>
                    </div>
                </div>
            </section>

            {isDialogOpen && (
                <div className={styles.dialogOverlay} onClick={() => setIsDialogOpen(false)}>
                    <div className={styles.dialogWrapper} onClick={(e) => e.stopPropagation()}>
                        <button className={styles.dialogCloseBtn} onClick={() => setIsDialogOpen(false)}>✕</button>
                        <div className={styles.dialogContent}>
                            <h2>Commercial roof installation process</h2>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

const PauseIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
    </svg>
);