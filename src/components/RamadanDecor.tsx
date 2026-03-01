import React from 'react';

const RamadanDecor = () => {
    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden islamic-pattern">
            <div className="absolute inset-0 bg-gradient-to-b from-[#FDFBF7]/80 via-transparent to-[#FDFBF7]/80"></div>

            {/* Main Crescent Moon - More visible but elegant */}
            <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] text-ramadan-gold opacity-[0.08] animate-slow-spin">
                <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8z" />
                </svg>
            </div>

            {/* Detailed Hanging Lanterns */}
            <div className="absolute top-0 left-[15%] w-20 h-40 opacity-40 animate-float-gentle" style={{ animationDelay: '0s' }}>
                <svg viewBox="0 0 100 200" fill="currentColor" className="text-ramadan-gold ramadan-glow-gold">
                    <line x1="50" y1="0" x2="50" y2="30" stroke="currentColor" strokeWidth="2" />
                    <path d="M50 30 L75 60 L25 60 Z" />
                    <rect x="25" y="60" width="50" height="80" rx="4" />
                    <rect x="35" y="80" width="30" height="40" rx="2" fill="white" fillOpacity="0.3" className="animate-pulse" />
                    <path d="M25 140 L75 140 L50 170 Z" />
                </svg>
            </div>

            <div className="absolute top-0 right-[25%] w-16 h-32 opacity-25 animate-float-gentle" style={{ animationDelay: '2s' }}>
                <svg viewBox="0 0 100 200" fill="currentColor" className="text-sony-orange opacity-60">
                    <line x1="50" y1="0" x2="50" y2="40" stroke="currentColor" strokeWidth="2" />
                    <path d="M50 40 L70 60 L30 60 Z" />
                    <rect x="30" y="60" width="40" height="70" rx="4" />
                    <path d="M30 130 L70 130 L50 150 Z" />
                </svg>
            </div>

            {/* Subtle Floating Stars/Points */}
            {[...Array(20)].map((_, i) => (
                <div
                    key={i}
                    className="absolute bg-ramadan-gold rounded-full opacity-20 animate-pulse"
                    style={{
                        width: `${Math.random() * 4 + 2}px`,
                        height: `${Math.random() * 4 + 2}px`,
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 5}s`,
                    }}
                />
            ))}

            {/* Modern Calligraphy Aesthetic */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none">
                <span className="text-[20vw] font-serif tracking-[0.5em] whitespace-nowrap">Ramadan</span>
            </div>
        </div>
    );
};

export default RamadanDecor;
