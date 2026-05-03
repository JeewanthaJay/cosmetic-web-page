import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '12+', label: 'Years of Mastery' },
  { value: '03', label: 'Flagship Ateliers' },
  { value: '100%', label: 'Natural Ingredients' },
];

const Philosophy = () => {
  const sectionRef = useRef(null);
  const labelRef = useRef(null);
  const headingRef = useRef(null);
  const bodyRef = useRef(null);
  const imageRef = useRef(null);
  const statsRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.from(labelRef.current, { opacity: 0, y: 20, duration: 0.8, ease: 'power2.out' })
    .from(
      headingRef.current.children,
      { yPercent: 100, opacity: 0, duration: 1.1, stagger: 0.15, ease: 'power4.out' },
      '-=0.4'
    )
    .from(bodyRef.current, { opacity: 0, y: 30, duration: 1, ease: 'power2.out' }, '-=0.6')
    .from(imageRef.current, { scale: 1.1, opacity: 0, duration: 1.4, ease: 'power3.out' }, '-=1')
    .from(
      statsRef.current.children,
      { opacity: 0, y: 20, duration: 0.8, stagger: 0.15, ease: 'power2.out' },
      '-=0.8'
    );
  }, { scope: sectionRef });

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative py-32 md:py-48 px-8 md:px-20 overflow-hidden"
    >
      <div className="gold-line mb-24 opacity-20" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
        <div>
          <p ref={labelRef} className="font-body text-xs tracking-ultra text-gold uppercase mb-8">
            Our Philosophy
          </p>

          <div ref={headingRef} className="mb-8">
            <div className="overflow-hidden">
              <span className="block font-display text-5xl md:text-7xl leading-tight text-ivory font-light">
                Beauty is not
              </span>
            </div>
            <div className="overflow-hidden">
              <span className="block font-display text-5xl md:text-7xl leading-tight italic text-gold">
                a luxury -
              </span>
            </div>
            <div className="overflow-hidden">
              <span className="block font-display text-5xl md:text-7xl leading-tight text-ivory font-light">
                it is a ritual.
              </span>
            </div>
          </div>

          <p ref={bodyRef} className="font-body text-sm text-ivory/50 leading-loose max-w-sm font-light">
            Each formula is a meditation. Sourced from the rarest botanicals,
            refined over decades, and applied with intention. Maison Lumiere
            does not follow trends. We define them through the quiet power
            of restraint.
          </p>

          <div ref={statsRef} className="flex gap-10 mt-14">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl text-gold font-light">{s.value}</p>
                <p className="font-body text-xs tracking-ultra text-ivory/30 uppercase mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div ref={imageRef} className="relative aspect-[3/4] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=900&auto=format&fit=crop&q=80"
            alt="Philosophy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <p className="font-display italic text-ivory/60 text-sm">Essence No. 01</p>
          </div>
        </div>
      </div>

      <div className="gold-line mt-24 opacity-20" />
    </section>
  );
};

export default Philosophy;