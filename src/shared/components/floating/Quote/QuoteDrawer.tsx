"use client";

import { useState } from "react";
import styles from "../FloatingActions.module.css";
import { AddressSearch } from "@/features/widget/AddressSearch";
import { RoofMap } from "@/features/widget/RoofMap";
import { QuoteForm } from "@/features/widget/QuoteForm";
import { getRoofData } from "@/lib/google-solar";
import { computeAreaSqFt } from "@/lib/polygon-area";
import { DEFAULT_CENTER } from "@/lib/google-maps";
import { RoofSection, DetectedPitch } from "@/types/roofing";

interface QuoteDrawerProps {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
}

type WidgetStep = "search" | "quote";

const SECTION_COLORS = ["#00589e", "#e65100", "#2e7d32", "#6a1b9a", "#c2185b"];

let sectionIdCounter = 0;
function nextSectionId(): string {
    sectionIdCounter += 1;
    return `section-${sectionIdCounter}`;
}

// ── Decoración de Navidad ────────────────────────────────────
// Acebo: dos hojas verdes con nervadura y tres bayas rojas
function HollyIcon({ size = 18 }: { size?: number }) {
    return (
        <svg
            viewBox="0 0 24 24"
            width={size}
            height={size}
            aria-hidden="true"
            style={{ display: "inline-block", flexShrink: 0 }}
        >
            {/* Hoja izquierda */}
            <path
                d="M11 11.5c-1.2-.6-2-1.9-3.3-1.7-1.3.2-1.5-1-2.8-1.1-1.1-.1-1.9-1.2-3-.8.3 1.1-.2 2.1.9 2.9-.8 1.2.2 2.1.1 3.3 1 .5 1.8 1.6 3 1.2.7 1.1 2 1 3.1.7 1.8-.5 2.8-2.1 2-4.5z"
                fill="#1f7a3a"
            />
            <path d="M3.2 10.6c2.2.9 4.7 1.9 7.2 2.6" stroke="#0f4d22" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.7" />
            {/* Hoja derecha */}
            <path
                d="M13 11.5c1.2-.6 2-1.9 3.3-1.7 1.3.2 1.5-1 2.8-1.1 1.1-.1 1.9-1.2 3-.8-.3 1.1.2 2.1-.9 2.9.8 1.2-.2 2.1-.1 3.3-1 .5-1.8 1.6-3 1.2-.7 1.1-2 1-3.1.7-1.8-.5-2.8-2.1-2-4.5z"
                fill="#2a9348"
            />
            <path d="M20.8 10.6c-2.2.9-4.7 1.9-7.2 2.6" stroke="#0f4d22" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.7" />
            {/* Bayas */}
            <circle cx="10.4" cy="14.6" r="2.3" fill="#c8102e" />
            <circle cx="14.2" cy="14.9" r="2.3" fill="#d9182f" />
            <circle cx="12.2" cy="17.6" r="2.3" fill="#b30d27" />
            <circle cx="9.7" cy="13.9" r="0.6" fill="#ffffff" opacity="0.7" />
            <circle cx="13.5" cy="14.2" r="0.6" fill="#ffffff" opacity="0.7" />
            <circle cx="11.5" cy="16.9" r="0.6" fill="#ffffff" opacity="0.7" />
        </svg>
    );
}

// Esfera navideña roja con casquillo dorado y brillo
function OrnamentIcon({ size = 18 }: { size?: number }) {
    return (
        <svg
            viewBox="0 0 24 24"
            width={size}
            height={size}
            aria-hidden="true"
            style={{ display: "inline-block", flexShrink: 0 }}
        >
            {/* Hilo */}
            <path d="M12 1.6v2.2" stroke="#8a6d1d" strokeWidth="1" strokeLinecap="round" />
            {/* Casquillo */}
            <rect x="9.6" y="3.6" width="4.8" height="2.4" rx="0.7" fill="#d4a017" />
            <rect x="10.4" y="3.6" width="3.2" height="0.8" rx="0.4" fill="#f2cc4e" opacity="0.8" />
            {/* Esfera */}
            <circle cx="12" cy="14" r="8" fill="#c8102e" />
            <path d="M5.1 17.6c2.2 2.4 7.2 3.7 11.4 1.4 1.4-.8 2.3-1.9 2.8-3.2C18.7 20.6 12 23 7.6 20.2c-1.2-.8-2.1-1.6-2.5-2.6z" fill="#8f0a20" opacity="0.65" />
            {/* Franja decorativa dorada */}
            <path d="M4.3 13.4c4.8 2.2 10.6 2.2 15.4 0" stroke="#f2cc4e" strokeWidth="1.1" strokeLinecap="round" fill="none" opacity="0.9" />
            {/* Brillo */}
            <ellipse cx="8.6" cy="10.4" rx="1.7" ry="2.9" fill="#ffffff" opacity="0.4" transform="rotate(25 8.6 10.4)" />
        </svg>
    );
}

// ── Powered by VCM — watermark sutil ─────────────────────────
function PoweredByVCM() {
    return (
        <div className="flex items-center justify-center mt-12 pb-2 opacity-90 hover:opacity-100 transition-opacity">
            <a
                href="https://discovervcm.com/"
                target="_blank"
                rel="noopener noreferrer"
            >
                <img
                    src="https://res.cloudinary.com/dca79rb3c/image/upload/v1791407705/vcm_water_opcylu.png"
                    alt="Powered by VCM"
                    width={160}
                    height={18}
                    style={{ display: "block" }}
                />
            </a>
        </div>
    );
}

export const QuoteDrawer = ({ isOpen, setIsOpen }: QuoteDrawerProps) => {
    const [step, setStep]                       = useState<WidgetStep>("search");
    const [location, setLocation]               = useState(DEFAULT_CENTER);
    const [selectedAddress, setSelectedAddress] = useState("");
    const [sections, setSections]               = useState<RoofSection[]>([]);
    const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
    const [mapZoom, setMapZoom]                 = useState(11);
    const [roofError, setRoofError]             = useState<string | null>(null);
    const [isLoading, setIsLoading]             = useState(false);
    const [isDrawingMode, setIsDrawingMode]     = useState(false);
    const [showHint, setShowHint]               = useState(true);

    const handleAddressSelect = async (address: string, lat: number, lng: number) => {
        setLocation({ lat, lng });
        setSelectedAddress(address);
        setMapZoom(19);
        setRoofError(null);
        setIsLoading(true);

        try {
            const data = await getRoofData(lat, lng);
            if (!data.areaSqFt || data.areaSqFt < 300) {
                setRoofError("no_building");
                return;
            }

            let pitch: DetectedPitch = "medium";
            if (data.pitchDegrees < 5)       pitch = "flat";
            else if (data.pitchDegrees < 15) pitch = "shallow";
            else if (data.pitchDegrees < 30) pitch = "medium";
            else                             pitch = "steep";

            const mainSection: RoofSection = {
                id:             "section-main",
                name:           "Main Roof",
                coords:         data.coords,
                areaSqFt:       data.areaSqFt,
                material:       pitch === "flat" ? "flat_tpo" : "asphalt_shingle",
                pitch:          pitch === "flat" ? "shallow" : pitch,
                layersToRemove: 1,
                color:          SECTION_COLORS[0],
            };

            setSections([mainSection]);
            setActiveSectionId(mainSection.id);
        } catch {
            setRoofError("api_error");
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdateCoords = (id: string, newCoords: { lat: number; lng: number }[]) => {
        const newArea = computeAreaSqFt(newCoords);
        setSections((prev) =>
            prev.map((sec) =>
                sec.id === id
                    ? { ...sec, coords: newCoords, areaSqFt: newArea || sec.areaSqFt }
                    : sec
            )
        );
    };

    const handleSectionDrawn = (coords: { lat: number; lng: number }[]) => {
        setIsDrawingMode(false);
        if (coords.length < 3) return;

        const newId = nextSectionId();
        const newSection: RoofSection = {
            id:             newId,
            name:           `Section ${String.fromCharCode(65 + sections.length)}`,
            coords,
            areaSqFt:       computeAreaSqFt(coords) || 400,
            material:       "asphalt_shingle",
            pitch:          "medium",
            layersToRemove: 1,
            color:          SECTION_COLORS[sections.length % SECTION_COLORS.length],
        };

        setSections((prev) => [...prev, newSection]);
        setActiveSectionId(newId);
    };

    const handleRemoveSection = (id: string) => {
        if (sections.length <= 1) return;
        const filtered = sections.filter((s) => s.id !== id);
        setSections(filtered);
        setActiveSectionId(filtered[0].id);
    };

    const handleReset = () => {
        setStep("search");
        setSelectedAddress("");
        setSections([]);
        setActiveSectionId(null);
        setLocation(DEFAULT_CENTER);
        setRoofError(null);
        setMapZoom(11);
        setIsDrawingMode(false);
    };

    const totalSqFt = sections.reduce((acc, s) => acc + s.areaSqFt, 0);

    return (
        <div className={`${styles.quoteWrapper} ${isOpen ? styles.wrapperOpen : ""}`}>

            {!isOpen && showHint && (
                <div className={styles.quoteHint}>
                    <span className={styles.pp1} /><span className={styles.pp2} />
                    <span className={styles.pp3} /><span className={styles.pp4} />
                    <span className={styles.pp5} /><span className={styles.pp6} />
                    <span className={styles.pp7} /><span className={styles.pp8} />
                    <span className={styles.pp9} /><span className={styles.pp10} />
                    <span className={styles.pp11} /><span className={styles.pp12} />
                    <span className={styles.pp13} /><span className={styles.pp14} />
                    <button className={styles.closeHint} onClick={(e) => { e.stopPropagation(); setShowHint(false); }}>×</button>
                    <div className={styles.hintInner}>
                        {/* Navidad — después de las fiestas, cambiar el subtítulo por el mensaje de la nueva temporada */}
                        <p className={styles.hintTitle}>Special offers!</p>
                        <p className={styles.hintSubtitle}>
                            <span style={{ display: "inline-block", verticalAlign: "middle", marginRight: 4 }}>
                                <HollyIcon size={20} />
                            </span>
                            Happy Holidays!
                            <br />
                            Offer ends with the season{" "}
                            <span style={{ display: "inline-block", verticalAlign: "middle", marginLeft: 2 }}>
                                <OrnamentIcon size={18} />
                            </span>
                        </p>
                    </div>
                    <div className={styles.hintArrow} />
                </div>
            )}

            <button className={styles.quoteSideBtn} onClick={() => setIsOpen(!isOpen)} data-no-scale>
                <span className={styles.quoteText}>Instant Roof Quote</span>
            </button>

            <div className={styles.quoteDrawer}>
                <div className="flex flex-col h-full bg-white overflow-y-auto pr-2 custom-scrollbar">
                    <div className="flex justify-end p-4">
                        <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-black" aria-label="Close quote drawer">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    </div>

                    <div className={styles.drawerContent}>

                        {/* ── STEP 1 ── */}
                        {step === "search" && (
                            <div className="flex flex-col flex-1 px-4 sm:px-8 md:px-12 pb-4">
                                <div className="text-center mb-8">
                                    <h1 className="text-4xl font-black text-[#00589e] mb-2 tracking-tight">
                                        What Will My Roof Cost?
                                    </h1>
                                    <p className="text-gray-500 text-lg font-medium">
                                        Enter your address — we detect all roof sections automatically
                                    </p>
                                </div>

                                <div className="mb-4 relative">
                                    <AddressSearch
                                        onAddressSelect={handleAddressSelect}
                                        variant="default"
                                        placeholder="Enter your street address to see your price"
                                    />
                                </div>

                                {roofError && (
                                    <div className="mb-4 p-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl animate-in fade-in duration-300">
                                        <p className="text-sm font-bold text-amber-800">
                                            {roofError === "no_building"
                                                ? "No roof detected. Try another address or draw the outline manually."
                                                : "Could not retrieve roof data. Please try again."}
                                        </p>
                                    </div>
                                )}

                                {selectedAddress && !isLoading && sections.length > 0 && (
                                    <div className="mb-3 flex items-center gap-3 bg-blue-50 border border-blue-100 px-4 py-2 rounded-xl text-sm">
                                        <span className="text-[#00589e] font-black">{totalSqFt.toLocaleString()} sq ft</span>
                                        <span className="text-gray-400">·</span>
                                        <span className="text-gray-600 font-semibold">
                                            {sections.length} {sections.length === 1 ? "section" : "sections"} detected
                                        </span>
                                    </div>
                                )}

                                <div className="flex-1 min-h-[400px] rounded-2xl overflow-hidden border-4 border-white relative">
                                    <RoofMap
                                        center={location}
                                        zoom={mapZoom}
                                        sections={sections}
                                        activeSectionId={activeSectionId}
                                        onSelectSection={setActiveSectionId}
                                        onUpdateSectionCoords={handleUpdateCoords}
                                        isDrawingMode={isDrawingMode}
                                        onStartAddSection={() => setIsDrawingMode(true)}
                                        onSectionDrawn={handleSectionDrawn}
                                        onCancelDrawing={() => setIsDrawingMode(false)}
                                        onRemoveSection={handleRemoveSection}
                                        hideControls={!selectedAddress}
                                    />
                                    {isLoading && (
                                        <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex flex-col items-center justify-center z-20 gap-3">
                                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00589e]" />
                                            <p className="text-sm font-bold text-[#00589e] uppercase tracking-wider">
                                                Analyzing roof structures...
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {selectedAddress && !isLoading && sections.length > 0 && (
                                    <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                        <button
                                            onClick={() => setStep("quote")}
                                            disabled={isDrawingMode}
                                            className="w-full py-5 bg-[#00589e] text-white font-black text-xl uppercase tracking-widest rounded-xl hover:bg-[#00437a] cursor-pointer transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#00589e]"
                                        >
                                            See My Estimate →
                                        </button>
                                    </div>
                                )}

                                {/* Powered by VCM */}
                                <PoweredByVCM />
                            </div>
                        )}

                        {/* ── STEP 2 ── */}
                        {step === "quote" && (
                            <div className="flex flex-col flex-1 pl-2 pr-1 sm:pl-4 sm:pr-1 md:pl-10 md:pr-2 pb-4 animate-in fade-in duration-500">
                                <div className="mb-8">
                                    <button
                                        onClick={handleReset}
                                        className="flex items-center gap-2 text-gray-500 hover:text-[#00589e] cursor-pointer transition-colors font-bold text-sm uppercase tracking-wider"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                            <line x1="19" y1="12" x2="5" y2="12" />
                                            <polyline points="12 19 5 12 12 5" />
                                        </svg>
                                        Back to Map
                                    </button>
                                </div>

                                <div className="mb-8">
                                    <h2 className="text-5xl font-prompt text-[#00589e] mb-5">Your Instant Estimate</h2>
                                    <div className="bg-gray-50 border-l-4 border-[#00589e] p-4 rounded-r-xl">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Property Address</p>
                                        <p className="text-sm font-bold text-gray-800 truncate">{selectedAddress}</p>
                                    </div>
                                </div>

                                <div className="bg-white rounded-2xl border border-gray-100 p-2">
                                    <QuoteForm
                                        sections={sections}
                                        onUpdateSections={setSections}
                                        address={selectedAddress}
                                        location={location}
                                    />
                                </div>

                                {/* Powered by VCM */}
                                <PoweredByVCM />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};