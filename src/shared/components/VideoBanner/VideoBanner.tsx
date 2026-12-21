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

// ── Decoración navideña (SVG) ────────────────────────────────
function HollyIcon({ size = 20 }: { size?: number }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={{ flexShrink: 0 }}>
            <path d="M11 11.5c-1.2-.6-2-1.9-3.3-1.7-1.3.2-1.5-1-2.8-1.1-1.1-.1-1.9-1.2-3-.8.3 1.1-.2 2.1.9 2.9-.8 1.2.2 2.1.1 3.3 1 .5 1.8 1.6 3 1.2.7 1.1 2 1 3.1.7 1.8-.5 2.8-2.1 2-4.5z" fill="#1f7a3a" />
            <path d="M13 11.5c1.2-.6 2-1.9 3.3-1.7 1.3.2 1.5-1 2.8-1.1 1.1-.1 1.9-1.2 3-.8-.3 1.1.2 2.1-.9 2.9.8 1.2-.2 2.1-.1 3.3-1 .5-1.8 1.6-3 1.2-.7 1.1-2 1-3.1.7-1.8-.5-2.8-2.1-2-4.5z" fill="#2a9348" />
            <circle cx="10.4" cy="14.6" r="2.3" fill="#c8102e" />
            <circle cx="14.2" cy="14.9" r="2.3" fill="#d9182f" />
            <circle cx="12.2" cy="17.6" r="2.3" fill="#b30d27" />
            <circle cx="9.7" cy="13.9" r="0.6" fill="#ffffff" opacity="0.7" />
            <circle cx="13.5" cy="14.2" r="0.6" fill="#ffffff" opacity="0.7" />
            <circle cx="11.5" cy="16.9" r="0.6" fill="#ffffff" opacity="0.7" />
        </svg>
    );
}

function OrnamentIcon({ size = 20 }: { size?: number }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={{ flexShrink: 0 }}>
            <path d="M12 1.6v2.2" stroke="#f2cc4e" strokeWidth="1" strokeLinecap="round" />
            <rect x="9.6" y="3.6" width="4.8" height="2.4" rx="0.7" fill="#d4a017" />
            <circle cx="12" cy="14" r="8" fill="#c8102e" />
            <path d="M5.1 17.6c2.2 2.4 7.2 3.7 11.4 1.4 1.4-.8 2.3-1.9 2.8-3.2C18.7 20.6 12 23 7.6 20.2c-1.2-.8-2.1-1.6-2.5-2.6z" fill="#8f0a20" opacity="0.65" />
            <path d="M4.3 13.4c4.8 2.2 10.6 2.2 15.4 0" stroke="#f2cc4e" strokeWidth="1.1" strokeLinecap="round" fill="none" opacity="0.9" />
            <ellipse cx="8.6" cy="10.4" rx="1.7" ry="2.9" fill="#ffffff" opacity="0.4" transform="rotate(25 8.6 10.4)" />
        </svg>
    );
}

// Guirnalda de luces en la parte superior del hero (solo opacidad animada = liviana)
const BULB_COLORS = ["#ff3b3b", "#ffc83d", "#3ddc84", "#4aa8ff"];
const BULB_COUNT = 28;

function XmasLights() {
    return (
        <div className="xmas-lights" aria-hidden="true">
            <style>{`
                .xmas-lights {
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
                .xmas-lights svg { flex: 0 0 auto; }
                .xmas-bulb { animation: xmasTwinkle 1.8s ease-in-out infinite; }
                @keyframes xmasTwinkle {
                    0%, 100% { opacity: 1; }
                    50%      { opacity: 0.35; }
                }
                @media (prefers-reduced-motion: reduce) {
                    .xmas-bulb { animation: none; }
                }
            `}</style>
            {Array.from({ length: BULB_COUNT }, (_, i) => {
                const color = BULB_COLORS[i % BULB_COLORS.length];
                return (
                    <svg key={i} viewBox="0 0 100 40" width="100" height="40">
                        <path d="M0 2 Q50 22 100 2" stroke="#1b3a28" strokeWidth="1.6" fill="none" />
                        <g className="xmas-bulb" style={{ animationDelay: `${(i % 4) * 0.45}s` }}>
                            <circle cx="50" cy="20" r="10" fill={color} opacity="0.25" />
                            <rect x="47" y="11" width="6" height="5" rx="1" fill="#1b3a28" />
                            <ellipse cx="50" cy="21" rx="4.6" ry="6.2" fill={color} />
                            <ellipse cx="48.5" cy="19" rx="1.2" ry="2" fill="#ffffff" opacity="0.55" />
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

                <XmasLights />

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
                            <p className={styles.heroSubtitle}>
                                Wishing every family a warm and joyful holiday season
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