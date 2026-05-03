const Footer = () => {
    const socialLinks = ['Instagram', 'Pinterest', 'Weibo'];
    const legalLinks = ['Privacy', 'Terms', 'Sustainability'];
  
    return (
      <footer id="contact" className="py-20 px-8 md:px-20 border-t border-ivory/5">
  
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10">
          <div>
            <p className="font-display text-3xl text-ivory font-light tracking-ultra mb-2">
              MAISON LUMIERE
            </p>
            <p className="font-body text-xs tracking-ultra text-ivory/30 uppercase">
              Paris & New York & Tokyo
            </p>
          </div>
  
          <div className="flex flex-col md:items-end gap-3">
            <a
              href="mailto:hello@maisonlumiere.com"
              className="font-body text-xs tracking-ultra text-ivory/50 hover:text-gold transition-colors duration-300 cursor-none uppercase"
            >
              hello@maisonlumiere.com
            </a>
            <div className="flex gap-6">
              {socialLinks.map((name) => (
                <a
                  key={name}
                  href="#"
                  className="font-body text-xs tracking-ultra text-ivory/30 hover:text-gold transition-colors duration-300 uppercase cursor-none"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>
        </div>
  
        <div className="gold-line my-10 opacity-10" />
  
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <p className="font-body text-xs text-ivory/20 tracking-ultra uppercase">
            MMXXVI Maison Lumiere. All rights reserved.
          </p>
          <div className="flex gap-6">
            {legalLinks.map((name) => (
              <a
                key={name}
                href="#"
                className="font-body text-xs text-ivory/20 tracking-ultra uppercase hover:text-gold transition-colors duration-300 cursor-none"
              >
                {name}
              </a>
            ))}
          </div>
        </div>
  
      </footer>
    );
  };
  
  export default Footer;