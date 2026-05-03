import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: '01',
    name: 'Serum Lumiere',
    tagline: 'Radiance Activating Serum',
    price: '380',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700&auto=format&fit=crop&q=80',
  },
  {
    id: '02',
    name: "Huile d'Or",
    tagline: '24K Gold Facial Oil',
    price: '520',
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700&auto=format&fit=crop&q=80',
  },
  {
    id: '03',
    name: 'Creme Noire',
    tagline: 'Midnight Recovery Cream',
    price: '460',
    image: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=700&auto=format&fit=crop&q=80',
  },
];

const ProductCard = ({ product, index }) => {
  const cardRef = useRef(null);
  const imageRef = useRef(null);
  const overlayRef = useRef(null);

  useGSAP(() => {
    gsap.from(cardRef.current, {
      opacity: 0,
      y: 60,
      duration: 1,
      ease: 'power3.out',
      delay: index * 0.15,
      scrollTrigger: {
        trigger: cardRef.current,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });
  }, { scope: cardRef });

  const handleEnter = () => {
    gsap.to(imageRef.current, { scale: 1.07, duration: 0.8, ease: 'power2.out' });
    gsap.to(overlayRef.current, { opacity: 1, duration: 0.5 });
  };

  const handleLeave = () => {
    gsap.to(imageRef.current, { scale: 1, duration: 0.8, ease: 'power2.out' });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.5 });
  };

  return (
    <div
      ref={cardRef}
      className="group cursor-none"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div className="relative overflow-hidden aspect-[3/4] mb-6">
        <img
          ref={imageRef}
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <div
          ref={overlayRef}
          className="absolute inset-0 bg-obsidian/50 flex items-center justify-center"
          style={{ opacity: 0 }}
        >
          <button className="border border-gold text-gold font-body text-xs tracking-ultra px-8 py-3 uppercase hover:bg-gold hover:text-obsidian transition-colors duration-300 cursor-none">
            Add to Cart
          </button>
        </div>
        <span className="absolute top-4 left-4 font-body text-xs tracking-ultra text-ivory/40">
          {product.id}
        </span>
      </div>

      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-display text-xl text-ivory font-light italic">{product.name}</h3>
          <p className="font-body text-xs tracking-ultra text-ivory/40 uppercase mt-1">{product.tagline}</p>
        </div>
        <p className="font-display text-lg text-gold font-light">{'EUR ' + product.price}</p>
      </div>
    </div>
  );
};

const Products = () => {
  const sectionRef = useRef(null);
  const labelRef = useRef(null);
  const headingRef = useRef(null);

  useGSAP(() => {
    gsap.from([labelRef.current, headingRef.current], {
      opacity: 0,
      y: 30,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    });
  }, { scope: sectionRef });

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="py-32 md:py-48 px-8 md:px-20"
    >
      <div className="mb-20">
        <p ref={labelRef} className="font-body text-xs tracking-ultra text-gold uppercase mb-6">
          The Collection
        </p>
        <div ref={headingRef} className="overflow-hidden">
          <h2 className="font-display text-6xl md:text-8xl font-light text-ivory">
            Editions <span className="italic text-gold">Limitees</span>
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
};

export default Products;