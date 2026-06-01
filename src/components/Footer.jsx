import React from 'react';
import { ArrowRight } from 'lucide-react';

const GetStarted = () => {
    return (
        <section className="py-24 md:py-32 bg-background flex items-center justify-center px-4">
            <div className="bg-paper border border-dark/10 rounded-[3rem] w-full max-w-5xl p-12 md:p-24 text-center relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')", backgroundBlendMode: 'luminosity', backgroundColor: '#E8E4DD' }}>
                <div className="absolute inset-0 bg-paper/90 backdrop-blur-sm"></div>
                <div className="relative z-10 flex flex-col items-center">
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold tracking-tighter mb-6 uppercase text-dark">
                        Initialize Project
                    </h2>
                    <p className="text-lg md:text-xl font-mono text-dark/70 mb-12 max-w-2xl">
                        Ready to execute your architectural protocol? Connect with us to begin structural analysis and initial blueprints for your dream home.
                    </p>
                    <a href="https://wa.me/919390700433" target="_blank" rel="noreferrer" className="bg-accent text-paper px-8 py-5 rounded-[2rem] btn-magnetic font-bold text-lg flex items-center gap-3">
                        Message us on WhatsApp <ArrowRight size={20} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default function Footer() {
    return (
        <>
            <GetStarted />
            <footer className="bg-dark text-paper rounded-t-[4rem] px-8 py-16 md:py-24 max-w-[100vw] overflow-x-hidden">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-16">
                    <div className="flex-1">
                        <h2 className="text-5xl font-sans tracking-tighter font-bold mb-4">HARMYAM<span className="text-accent">.</span></h2>
                        <p className="font-mono text-paper/60 max-w-sm mb-8">
                            Expert Construction Solutions. Crafting your dreams with quality and efficiency. Every one deserve their dream home.
                        </p>
                        <div className="flex items-center gap-3 bg-paper/10 px-4 py-2 rounded-full w-fit mb-12">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="font-mono text-xs font-bold tracking-widest uppercase">System Operational</span>
                        </div>
                    </div>

                    <div className="flex-1 grid grid-cols-2 gap-8 font-mono text-sm max-w-xl">
                        <div className="flex flex-col gap-4 text-paper/60">
                            <span className="text-paper font-bold uppercase mb-2 text-xs">Navigation</span>
                            <a href="#features" className="hover:text-accent hover-lift">Capabilities</a>
                            <a href="#philosophy" className="hover:text-accent hover-lift">Manifesto</a>
                            <a href="#protocol" className="hover:text-accent hover-lift">Protocol</a>
                        </div>

                        <div className="flex flex-col gap-4 text-paper/60">
                            <span className="text-paper font-bold uppercase mb-2 text-xs">Contact</span>
                            <a href="tel:9390700433" className="hover:text-accent hover-lift">9390700433</a>
                            <a href="mailto:harmyaminfra@gmail.com" className="hover:text-accent hover-lift">harmyaminfra@gmail.com</a>
                            <a href="https://wa.me/919390700433" target="_blank" rel="noreferrer" className="hover:text-accent hover-lift">WhatsApp</a>
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-paper/10 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-paper/40">
                    <div>© 2026 Harmyam Infra. All rights reserved.</div>
                    <div>Locations: Hyderabad · Bangalore · Vishakhapatnam · Rajamahendravaram · Kakinada · Bhimavaram</div>
                </div>
            </footer>
        </>
    );
}
