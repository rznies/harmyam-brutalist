import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const protocols = [
    {
        step: '01',
        title: 'Load Analysis & CAD',
        desc: 'Bespoke structural engineering ensuring every beam and column is optimized for maximum load-bearing efficiency.',
        animation: 'blueprint'
    },
    {
        step: '02',
        title: 'Reinforced Core Sourcing',
        desc: 'Deploying high-grade Fe550 TMT steel and specialized concrete mixes tested in independent laboratories.',
        animation: 'grid'
    },
    {
        step: '03',
        title: 'Structural Integrity',
        desc: 'Final execution with real-time site monitoring, ensuring the physical artifact matches the digital precision.',
        animation: 'seismic'
    }
];

const AnimationBlueprint = () => (
    <div className="w-full h-full flex items-center justify-center p-12 overflow-hidden opacity-40">
        <svg viewBox="0 0 200 200" className="w-full h-full stroke-paper fill-none">
            <rect x="50" y="50" width="100" height="100" strokeWidth="1" />
            <circle cx="100" cy="100" r="50" strokeWidth="0.5" strokeDasharray="4 4" />
            <line x1="0" y1="100" x2="200" y2="100" strokeWidth="0.2" />
            <line x1="100" y1="0" x2="100" y2="200" strokeWidth="0.2" />
            <path d="M50 50 L150 150 M150 50 L50 150" strokeWidth="0.2" />
            <text x="55" y="45" className="fill-paper font-mono text-[8px]">XY_COORD: 104.2</text>
        </svg>
    </div>
);

const AnimationGrid = () => {
    const lineRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.to(lineRef.current, {
                y: 200,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: 'power2.inOut'
            });
        });
        return () => ctx.revert();
    }, []);

    return (
        <div className="w-full h-full relative overflow-hidden flex items-center justify-center p-12 opacity-30">
            <div className="w-full max-w-sm aspect-square border-2 border-paper/20 grid grid-cols-6 grid-rows-6">
                {Array.from({ length: 36 }).map((_, i) => (
                    <div key={i} className="border border-paper/10 flex items-center justify-center">
                        <div className="w-1 h-1 bg-accent rounded-full animate-pulse" style={{ animationDelay: `${i * 100}ms` }}></div>
                    </div>
                ))}
            </div>
            <div ref={lineRef} className="absolute top-0 left-0 w-full h-px bg-accent shadow-[0_0_10px_#E63B2E]"></div>
        </div>
    );
};

const AnimationSeismic = () => {
    return (
        <div className="w-full h-full flex items-center justify-center p-12">
            <svg viewBox="0 0 300 100" className="w-full h-48 stroke-accent fill-none stroke-[2] opacity-40">
                <path
                    d="M0 50 Q 25 20, 50 50 T 100 50 T 150 50 T 200 50 T 250 50 T 300 50"
                    className="waveform-path"
                    style={{
                        strokeDasharray: '600',
                        strokeDashoffset: '600',
                        animation: 'dash 4s linear infinite'
                    }}
                />
                <line x1="0" y1="50" x2="300" y2="50" stroke="white" strokeWidth="0.1" />
            </svg>
            <style>{`
        @keyframes dash {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
        </div>
    );
};

export default function Protocol() {
    const containerRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        let ctx = gsap.context(() => {
            cardsRef.current.forEach((card, index) => {
                if (index === 0) return;
                const previousCard = cardsRef.current[index - 1];
                ScrollTrigger.create({
                    trigger: card,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                    animation: gsap.to(previousCard, {
                        scale: 0.85,
                        opacity: 0.3,
                        filter: 'blur(10px)',
                        ease: 'none',
                    })
                });
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="protocol" className="relative bg-background border-t border-dark/5">
            <div className="py-24 px-4 md:px-8 max-w-7xl mx-auto flex justify-between items-baseline border-b border-dark/10 mb-12">
                <h2 className="text-4xl md:text-6xl lg:text-8xl text-drama leading-none text-dark">
                    Precision Phases.
                </h2>
                <span className="font-mono text-xs opacity-40">MET_VER: 2.0.4</span>
            </div>

            <div className="relative">
                {protocols.map((protocol, index) => (
                    <div
                        key={index}
                        ref={(el) => (cardsRef.current[index] = el)}
                        className="sticky top-0 h-screen w-full flex items-center justify-center p-4 md:p-8"
                    >
                        <div className="bg-paper border border-dark/20 rounded-[1rem] w-full max-w-7xl h-[85vh] flex flex-col md:flex-row overflow-hidden shadow-2xl relative">

                            <div className="w-full md:w-1/2 p-12 md:p-20 flex flex-col justify-center relative z-10">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-12 h-px bg-accent"></div>
                                    <div className="font-mono text-dark text-sm tracking-widest uppercase">Phase_{protocol.step}</div>
                                </div>
                                <h3 className="text-4xl md:text-6xl font-bold font-sans tracking-tighter mb-8 leading-none">
                                    {protocol.title}
                                </h3>
                                <p className="text-lg md:text-xl font-mono opacity-60 max-w-md leading-relaxed">
                                    {protocol.desc}
                                </p>
                                <div className="mt-12 flex gap-8 font-mono text-[10px] opacity-40 underline underline-offset-4">
                                    <span>SPEC_SHEET_V1</span>
                                    <span>STRUCT_LOG_04</span>
                                </div>
                            </div>

                            <div className="w-full md:w-1/2 h-full bg-[#111111] flex flex-col items-center justify-center relative">
                                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                                <div className="relative z-10 w-full h-full flex items-center justify-center">
                                    {protocol.animation === 'blueprint' && <AnimationBlueprint />}
                                    {protocol.animation === 'grid' && <AnimationGrid />}
                                    {protocol.animation === 'seismic' && <AnimationSeismic />}
                                </div>
                                <div className="absolute bottom-8 right-8 font-mono text-[10px] text-paper opacity-30">
                                    CALIB: STABLE // 293K
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
