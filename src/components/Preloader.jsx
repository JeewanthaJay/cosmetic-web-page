import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Preloader = ({ onComplete }) => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const lineRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 1,
          ease: 'power4.inOut',
          delay: 0.3,
          onComplete,
        });
      },
    });

    tl.from(lineRef.current, {
      scaleX: 0,
      duration: 1.2,
      ease: 'power4.inOut',
    })
    .from(
      textRef.current.children,
      {
        yPercent: 120,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: 'power3.out',
      },
      '-=0.6'
    )
    .to(
      [textRef.current.children, lineRef.current],
      {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.in',
        delay: 0.5,
      }
    );
  }, { scope: containerRef });

  const letters = 'MAISON LUMIERE'.split('');

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian"
    >
      <div
        ref={lineRef}
        className="gold-line w-24 mx-auto mb-6"
        style={{ transformOrigin: 'left' }}
      />
      <div ref={textRef} className="flex gap-1">
        {letters.map((char, i) => (
          <span
            key={i}
            style={{ display: 'inline-block' }}
            className="font-display text-2xl md:text-4xl tracking-mega text-ivory"
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Preloader;