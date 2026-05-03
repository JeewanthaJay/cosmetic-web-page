import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef(null);
  const bgRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const scrollRef = useRef(null);

  useGSAP(() => {
    gsap.to(bgRef.current, {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    const tl = gsap.timeline({ delay: 2.2 });

    tl.fromTo(
      line1Ref.current.children,
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.1, ease: 'power4.out' }
    )
    .fromTo(
      line2Ref.current.children,
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.1, ease: 'power4.out' },
      '-=0.75'
    )
    .fromTo(
      line3Ref.current.children,
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.1, ease: 'power4.out' },
      '-=0.75'
    )
    .fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
      '-=0.4'
    )
    .fromTo(
      ctaRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
      '-=0.6'
    )
    .fromTo(
      scrollRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1 },
      '-=0.4'
    );
  }, { scope: containerRef });

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden flex items-end"
    >
      <div ref={bgRef} className="absolute inset-0 scale-110">
        <img
          src="https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?w=1800&auto=format&fit=crop&q=80"
          alt="Hero background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-obsidian/10" />
      </div>

      {/* Main bottom content - left & center */}
      <div className="relative z-10 px-8 md:px-20 pb-20 md:pb-28 w-full">
        <div className="mb-3">
          <div ref={line1Ref} className="overflow-hidden">
            <span className="block font-display text-8xl md:text-9xl leading-none font-light text-ivory tracking-tight">
              The Art of
            </span>
          </div>
          <div ref={line2Ref} className="overflow-hidden">
            <span className="block font-display text-8xl md:text-9xl leading-none font-light italic text-gold">
              Transformation
            </span>
          </div>
          <div ref={line3Ref} className="overflow-hidden">
            <span className="block font-display text-8xl md:text-9xl leading-none font-light text-ivory tracking-tight">
              Begins Here
            </span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between mt-8 gap-6">
          <p
            ref={subtitleRef}
            className="text-ivory/50 font-body text-xs tracking-ultra max-w-xs uppercase leading-loose"
          >
            Crafted in Paris | Est. MMXII
          </p>
          {/* CTA — constrained so it never reaches the far right edge */}
          <div ref={ctaRef} className="md:max-w-xs">
            <a
              href="#collection"
              className="group inline-flex items-center gap-4 cursor-none"
            >
              <span className="font-body text-xs tracking-ultra text-ivory uppercase">
                Discover Collection
              </span>
              <span className="block h-px w-12 bg-gold group-hover:w-20 transition-all duration-500" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator — fixed to bottom-right, clear of CTA */}
      <div
        ref={scrollRef}
        className="absolute bottom-10 right-8 z-20 flex flex-col items-center gap-3"
      >
        <div className="w-px h-14 bg-gradient-to-b from-gold/70 to-transparent animate-pulse" />
        <span
          className="font-body text-xs text-ivory/30 uppercase"
          style={{ writingMode: 'vertical-rl', letterSpacing: '0.25em' }}
        >
          Scroll
        </span>
      </div>
    </section>
  );
};

export default Hero;