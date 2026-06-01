import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { Ruler, HardHat, Construction, Microscope, Layers, PenTool } from 'lucide-react';

const BlueprintCard = () => {
    return (
        <div className="bg-paper border border-dark/10 rounded-[2rem] p-8 shadow-sm h-96 flex flex-col relative overflow-hidden group">
            <div className="mb-8">
                <h3 className="font-bold font-sans text-xl uppercase tracking-tighter">Precision Blueprints</h3>
                <p className="font-mono text-sm opacity-60 mt-1">CAD.ARCH.SYS_04</p>
            </div>
            <div className="relative flex-1 border border-dark/5 bg-background rounded-2xl overflow-hidden p-4">
                <svg viewBox="0 0 200 150" className="w-full h-full stroke-dark/20 fill-none">
                    {/* Blueprint Grid */}
                    <defs>
                        <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />

                    {/* House Blueprint Animation */}
                    <path d="M40 120 L40 60 L100 20 L160 60 L160 120 Z" className="stroke-accent animate-pulse" strokeWidth="1" />
                    <path d="M40 80 L160 80" strokeWidth="0.5" strokeDasharray="2 2" />
                    <path d="M100 20 L100 120" strokeWidth="0.5" strokeDasharray="2 2" />

                    {/* Dimensions */}
                    <text x="45" y="115" className="fill-dark/40 font-mono text-[6px]">12.5m</text>
                    <text x="105" y="25" className="fill-dark/40 font-mono text-[6px]">RIDGE_HT: 8.4m</text>
                </svg>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-[10px] font-mono opacity-50">
                    <span>SCALE 1:100</span>
                    <span>REF: HMY_RES_P01</span>
                </div>
            </div>
        </div>
    );
};

const MaterialSpecCard = () => {
    const specs = [
        { label: 'GRADE', value: 'M25 / M30' },
        { label: 'STEEL', value: 'Fe550 TMT' },
        { label: 'MIX', value: '1:1.5:3' },
        { label: 'SLUMP', value: '100-125mm' },
        { label: 'FINISH', value: 'EXPOSED' }
    ];

    return (
        <div className="bg-paper border border-dark/10 rounded-[2rem] p-8 shadow-sm h-96 flex flex-col">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h3 className="font-bold font-sans text-xl uppercase tracking-tighter">Concrete Protocol</h3>
                    <p className="font-mono text-sm opacity-60 mt-1">Batch Report #4492</p>
                </div>
                <div className="flex items-center gap-2 bg-accent text-paper px-3 py-1 rounded-full text-xs font-mono">
                    <div className="w-2 h-2 rounded-full bg-paper animate-ping"></div>
                    TESTING
                </div>
            </div>
            <div className="flex-1 space-y-3">
                {specs.map((spec, i) => (
                    <div key={i} className="flex items-center justify-between border-b border-dark/5 pb-2">
                        <span className="font-mono text-xs opacity-50">{spec.label}</span>
                        <span className="font-bold text-sm tracking-tight">{spec.value}</span>
                    </div>
                ))}
                <div className="mt-6 p-4 bg-dark rounded-xl text-[#F5F3EE] font-mono text-[10px] leading-tight opacity-90 overflow-hidden h-24">
                    <span className="text-accent">LOG:</span> STRESS_TEST_VAL: 32.5 MPa<br />
                    <span className="text-accent">LOG:</span> MOISTURE_CONTENT: 4.2%<br />
                    <span className="text-accent">LOG:</span> AGGREGATE_SIZE: 20mm DN<br />
                    <span className="text-accent">LOG:</span> STATUS: COMPLIANT
                </div>
            </div>
        </div>
    );
};

const TimelineCard = () => {
    const phases = [
        { name: 'Excavation', p: 100, color: 'bg-dark' },
        { name: 'Foundation', p: 90, color: 'bg-accent' },
        { name: 'Structural', p: 45, color: 'bg-dark/40' },
        { name: 'Finishing', p: 10, color: 'bg-dark/10' }
    ];

    return (
        <div className="bg-paper border border-dark/10 rounded-[2rem] p-8 shadow-sm h-96 flex flex-col relative overflow-hidden">
            <div className="mb-8">
                <h3 className="font-bold font-sans text-xl uppercase tracking-tighter">Live Timeline</h3>
                <p className="font-mono text-sm opacity-60 mt-1">Phase Optimization</p>
            </div>

            <div className="flex-1 space-y-6">
                {phases.map((phase, i) => (
                    <div key={i} className="space-y-2">
                        <div className="flex justify-between font-mono text-[10px] uppercase">
                            <span>{phase.name}</span>
                            <span>{phase.p}%</span>
                        </div>
                        <div className="h-2 w-full bg-background rounded-full overflow-hidden border border-dark/5">
                            <div
                                className={`h-full ${phase.color} transition-all duration-1000`}
                                style={{ width: `${phase.p}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-8 flex gap-4">
                <div className="flex-1 border border-dark/10 rounded-xl p-3 flex flex-col items-center">
                    <span className="text-[10px] font-mono opacity-50">DAYS</span>
                    <span className="font-bold text-lg leading-none">142</span>
                </div>
                <div className="flex-1 border border-dark/10 rounded-xl p-3 flex flex-col items-center">
                    <span className="text-[10px] font-mono opacity-50">CREW</span>
                    <span className="font-bold text-lg leading-none">28</span>
                </div>
            </div>
        </div>
    );
};

export default function Features() {
    return (
        <section id="features" className="py-24 md:py-32 px-4 md:px-8 max-w-7xl mx-auto">
            <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <h2 className="text-4xl md:text-5xl lg:text-7xl text-drama leading-none border-l-4 border-accent pl-8">
                        Structural <br /> Engineering.
                    </h2>
                </div>
                <div className="max-w-md font-mono text-sm opacity-60">
                    Real-time synchronization between architectural design and site execution. We don't just build; we engineer longevity.
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <BlueprintCard />
                <MaterialSpecCard />
                <TimelineCard />
            </div>
        </section>
    );
}
