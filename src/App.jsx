import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MoveUpRight, HardHat, Compass } from 'lucide-react';
import Features from './components/Features';
import Philosophy from './components/Philosophy';
import Protocol from './components/Protocol';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

const TapeMeasure = () => {
  return (
    <div className="fixed bottom-0 left-0 w-full h-8 bg-paper border-t border-dark/10 z-[100] overflow-hidden flex items-center select-none pointer-events-none opacity-40 md:opacity-100">
      <div className="flex items-center whitespace-nowrap animate-tape">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="flex items-center">
            <div className="h-4 w-px bg-dark/40 mx-2"></div>
            <div className="h-2 w-px bg-dark/20 mx-2"></div>
            <div className="h-2 w-px bg-dark/20 mx-2"></div>
            <div className="h-2 w-px bg-dark/20 mx-2"></div>
            <div className="font-mono text-[8px] mx-4">{i * 10}CM</div>
          </div>
        ))}
      </div>
      <style>{`
                @keyframes tape {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-200px); }
                }
                .animate-tape {
                    animation: tape 10s linear infinite;
                }
            `}</style>
    </div>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 px-6 py-4 md:px-12 md:py-8 flex items-center justify-between ${scrolled ? 'bg-background/90 backdrop-blur-md border-b border-dark/10 py-4 md:py-4' : ''}`}>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 md:w-10 md:h-10 border-2 border-accent flex items-center justify-center font-bold text-accent">H</div>
        <div className="font-bold tracking-tighter text-xl md:text-2xl text-dark">HARMYAM</div>
      </div>

      <div className="hidden lg:flex items-center gap-12 font-mono text-[11px] uppercase tracking-widest font-bold opacity-60">
        <a href="#features" className="hover:text-accent transition-colors">Engineering</a>
        <a href="#philosophy" className="hover:text-accent transition-colors">Philosophy</a>
        <a href="#protocol" className="hover:text-accent transition-colors">Phases</a>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] opacity-40">
          <Compass size={14} /> 17.3850° N, 78.4867° E
        </div>
        <a href="https://wa.me/919390700433" className="bg-dark text-paper px-6 py-3 rounded-none flex items-center gap-3 font-bold text-xs uppercase tracking-widest hover:bg-accent transition-colors group">
          Contact <MoveUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </a>
      </div>
    </nav>
  );
};

const Hero = () => {
  const container = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.hero-text', {
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: 'expo.out',
      });
      gsap.from('.plumb-line', {
        height: 0,
        duration: 2,
        ease: 'power4.inOut'
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative h-screen w-full bg-background overflow-hidden flex items-center pt-24">
      {/* Plumb Line Graphic */}
      <div className="absolute top-0 right-[15%] w-px h-[60%] bg-accent/20 hidden md:block plumb-line">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-accent rotate-45"></div>
      </div>

      <div className="relative z-10 w-full px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <div className="max-w-6xl">
          <h1 className="flex flex-col">
            <span className="hero-text text-accent font-mono text-sm md:text-base tracking-[0.4em] uppercase mb-4 block">
              Structural Excellence // India
            </span>
            <span className="hero-text text-[4rem] md:text-[8rem] lg:text-[10rem] tracking-tighter text-dark leading-[0.8] font-bold md:-ml-2">
              Building the Future<span className="text-accent">_</span>
            </span>
            <span className="hero-text text-[3rem] md:text-[6rem] lg:text-[8rem] text-drama italic text-dark opacity-30 leading-none">
              Brick by Precision.
            </span>
          </h1>

          <div className="hero-text grid grid-cols-1 md:grid-cols-2 gap-12 mt-16 md:mt-24">
            <p className="text-lg md:text-xl font-mono text-dark/70 leading-relaxed border-l-2 border-dark/10 pl-8">
              Expert Construction Solutions. Crafting dreams with 1,40,000 sq ft of uncompromised structural engineering. From commercial hubs to residential sanctuaries.
            </p>
            <div className="flex flex-col justify-end gap-6">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-dark/20 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all">
                  <ArrowRight className="group-hover:text-paper" />
                </div>
                <span className="font-bold uppercase tracking-widest text-sm underline underline-offset-8">Explore Our Expertise</span>
              </div>
              <div className="font-mono text-[10px] opacity-40 mt-4">
                EST_2024 // PROJECTS: 24+ // SITE_ACTIVE: TRUE
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const MaterialsStrip = () => {
  const materials = ['HEAVY_CONCRETE', 'TMT_STEEL_FE550', 'TEMPERED_GLASS', 'RAW_GRANITE', 'ENGINEERED_WOOD', 'PORCELAIN_TILES'];
  return (
    <div className="bg-dark py-4 overflow-hidden border-y border-paper/10">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...materials, ...materials, ...materials].map((m, i) => (
          <span key={i} className="text-paper/20 font-mono text-[10px] tracking-[0.5em] px-16 uppercase flex items-center gap-4">
            <span className="w-1 h-1 bg-accent rounded-full"></span> {m}
          </span>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div className="bg-background min-h-screen text-dark selection:bg-accent selection:text-paper font-sans overflow-x-hidden">
      <TapeMeasure />
      <Navbar />
      <Hero />
      <MaterialsStrip />
      <Features />
      <Philosophy />
      <Protocol />
      <Footer />
    </div>
  );
}
