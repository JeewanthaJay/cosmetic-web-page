import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Navbar = () => {
  const navRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(() => {
    gsap.from(navRef.current, {
      yPercent: -100,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      delay: 2.8,
    });
  }, { scope: navRef });

  const links = ['Collection', 'Philosophy', 'Atelier', 'Contact'];

  const span1Class = menuOpen
    ? 'block h-px w-6 bg-ivory transition-all duration-300 rotate-45 translate-y-2'
    : 'block h-px w-6 bg-ivory transition-all duration-300';
  const span2Class = menuOpen
    ? 'block h-px w-6 bg-ivory transition-all duration-300 opacity-0'
    : 'block h-px w-6 bg-ivory transition-all duration-300';
  const span3Class = menuOpen
    ? 'block h-px w-6 bg-ivory transition-all duration-300 -rotate-45 -translate-y-2'
    : 'block h-px w-6 bg-ivory transition-all duration-300';

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-6 mix-blend-difference"
    >
      <div className="font-display text-ivory text-lg tracking-ultra font-light">
        ML
      </div>
      <ul className="hidden md:flex gap-10 items-center">
        {links.map((link) => (
          <li key={link}>
            <a
              href={'#' + link.toLowerCase()}
              className="font-body text-xs tracking-ultra text-ivory/70 hover:text-gold transition-colors duration-500 uppercase"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
      <button
        className="md:hidden flex flex-col gap-1.5 cursor-none"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className={span1Class} />
        <span className={span2Class} />
        <span className={span3Class} />
      </button>
    </nav>
  );
};

export default Navbar;