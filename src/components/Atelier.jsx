import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Atelier = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  useGSAP(() => {
    const triggerConfig = {
      trigger: sectionRef.current,
      start: 'top 70%',
      toggleActions: 'play none none reverse',
    };

    gsap.from(imageRef.current, {
      xPercent: -10,
      opacity: 0,
      duration: 1.4,
      ease: 'power3.out',
      scrollTrigger: triggerConfig,
    });

    gsap.from(contentRef.current.children, {
      opacity: 0,
      x: 40,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: triggerConfig,
    });
  }, { scope: sectionRef });

  return (
    <section
      id="atelier"
      ref={sectionRef}
      className="py-32 md:py-48 px-8 md:px-20 bg-[#0e0d0b]"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">

        <div ref={imageRef} className="relative overflow-hidden" style={{ aspectRatio: '4/5' }}>
          <img
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&auto=format&fit=crop&q=80"
            alt="Atelier"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-obsidian/30 to-transparent" />
        </div>

        <div ref={contentRef}>
          <p className="font-body text-xs tracking-ultra text-gold uppercase mb-8">
            Our Atelier
          </p>
          <h2 className="font-display text-5xl md:text-7xl font-light text-ivory leading-tight mb-8">
            Where science
            <br />
            <span className="italic text-gold">meets soul.</span>
          </h2>
          <p className="font-body text-sm text-ivory/50 leading-loose mb-8 max-w-sm font-light">
            Deep within our Parisian laboratory, master perfumers and
            biochemists collaborate on formulas that transcend the ordinary.
            Each ingredient is chosen with surgical precision and poetic intent.
          </p>
          <p className="font-body text-sm text-ivory/50 leading-loose max-w-sm font-light">
            We believe that true luxury is invisible. It is felt in the skin,
            seen in the glow, remembered in the way you carry yourself
            the morning after.
          </p>
          <div className="mt-12">
            <a
              href="#contact"
              className="inline-flex items-center gap-4 group cursor-none"
            >
              <span className="font-body text-xs tracking-ultra text-ivory uppercase">
                Book a Consultation
              </span>
              <span className="block h-px w-10 bg-gold group-hover:w-20 transition-all duration-500" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Atelier;