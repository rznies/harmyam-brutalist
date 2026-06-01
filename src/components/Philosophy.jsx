import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
    const container = useRef(null);
    const imageRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.to(imageRef.current, {
                yPercent: 30,
                ease: 'none',
                scrollTrigger: {
                    trigger: container.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
            });

            const words = textRef.current.querySelectorAll('.word');
            gsap.from(words, {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.05,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: textRef.current,
                    start: 'top 85%',
                },
            });
        }, container);
        return () => ctx.revert();
    }, []);

    const WrapWords = ({ text, className = '' }) => {
        return (
            <span className={className}>
                {text.split(' ').map((word, i) => (
                    <span key={i} className="word inline-block mr-2 lg:mr-4">
                        {word}
                    </span>
                ))}
            </span>
        );
    };

    return (
        <section ref={container} id="philosophy" className="relative py-32 md:py-64 bg-[#111111] text-paper overflow-hidden">
            <div className="absolute inset-0 z-0">
                <img
                    ref={imageRef}
                    src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=2000&auto=format&fit=crop"
                    alt="Concrete Texture"
                    className="w-full h-[140%] object-cover opacity-15 grayscale mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-transparent to-dark/80"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
                <div ref={textRef} className="max-w-5xl">
                    <div className="flex items-center gap-4 mb-12 opacity-40">
                        <div className="w-12 h-px bg-accent"></div>
                        <span className="font-mono text-xs uppercase tracking-widest">Engineering Rigor</span>
                    </div>

                    <p className="text-xl md:text-3xl font-mono opacity-50 mb-12 max-w-3xl leading-relaxed">
                        <WrapWords text="Industry standards often compromise site safety for speed. We reject that protocol." />
                    </p>

                    <h2 className="text-[3.5rem] md:text-[6rem] lg:text-[9rem] leading-[0.85] text-drama tracking-tighter">
                        <WrapWords text="Structural integrity is our" />
                        <br />
                        <span className="word inline-block text-accent">non-negotiable</span>
                        <br />
                        <WrapWords text="foundational ethic." />
                    </h2>

                    <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-paper/10 pt-12">
                        <div>
                            <span className="font-mono text-[10px] uppercase opacity-40">Load Verification</span>
                            <p className="font-bold mt-2">Certified to exceed 120% of required static load capacity.</p>
                        </div>
                        <div>
                            <span className="font-mono text-[10px] uppercase opacity-40">Material Testing</span>
                            <p className="font-bold mt-2">Independent slab testing for every cubic meter of concrete.</p>
                        </div>
                        <div>
                            <span className="font-mono text-[10px] uppercase opacity-40">Zero Slump Error</span>
                            <p className="font-bold mt-2">Strict moisture control for uncompromised structural density.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
