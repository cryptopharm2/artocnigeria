import { ArrowUp, MessageCircle, MapPin, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog.js';

export default function Footer({ onNavigate, onSelectCategory, onScrollToTop }) {
  const scrollToTop = () => {
    if (onScrollToTop) {
      onScrollToTop();
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white text-[#242424] border-t border-black/[0.06]">
      <div className="w-[92%] max-w-[1320px] mx-auto py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-serif-brand text-3xl tracking-[0.14em] text-[#242424]"
            >
              {BRAND_INFO.name}
            </button>
            <p className="text-[13.5px] text-[#242424]/70 leading-relaxed max-w-xs">
              {BRAND_INFO.fullName} — Curated cosmetics and natural skincare essentials designed to
              elevate your everyday confidence.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-black/15 hover:border-[#242424] px-3.5 py-2 rounded-[4px] text-[12px] text-[#242424] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1.5 border border-black/15 hover:border-[#242424] px-3.5 py-2 rounded-[4px] text-[12px] text-[#242424] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Visit Lagos Store</span>
              </button>
            </div>
          </div>

          {/* Navigate */}
          <div className="md:col-span-2">
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#606D5E] font-medium mb-4">
              NAVIGATE
            </p>
            <ul className="space-y-2.5 text-[13.5px] text-[#242424]/80">
              {[
                { label: 'Home', id: 'home' },
                { label: 'Shop', id: 'shop' },
                { label: 'Collections', id: 'collections' },
                { label: 'About', id: 'about' },
                { label: 'Blog', id: 'blog' },
                { label: 'Contact', id: 'contact' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-[#242424] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#606D5E] font-medium mb-4">
              CATEGORIES
            </p>
            <ul className="space-y-2.5 text-[13.5px] text-[#242424]/80">
              {['Face Care', 'Body Care', 'Serums', 'Moisturizers', 'Sunscreen', 'Fragrances'].map(
                (cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(cat)}
                      className="hover:text-[#242424] transition-colors"
                    >
                      {cat}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Location & Support */}
          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#606D5E] font-medium mb-4">
              SHOWROOM &amp; CONCIERGE
            </p>
            <div className="space-y-3 text-[13px] text-[#242424]/80 leading-relaxed">
              <p className="font-medium text-[#242424]">{BRAND_INFO.fullName}</p>
              <p>
                {BRAND_INFO.addressLine1}
                <br />
                {BRAND_INFO.addressLine2}
                <br />
                {BRAND_INFO.cityCountry}
              </p>
              <a
                href="tel:+2348037296570"
                className="inline-flex items-center gap-1.5 text-[#242424] hover:text-[#606D5E] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{BRAND_INFO.phone}</span>
              </a>
              <p className="text-[12px] text-[#242424]/55">{BRAND_INFO.hours}</p>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Scroll to Top */}
        <div className="mt-14 pt-6 border-t border-black/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#242424]/60">
          <p>© {new Date().getFullYear()} ARTOC NIGERIA LIMITED. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="hover:text-[#242424] transition-colors"
            >
              Our Standards
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-[#242424] transition-colors"
            >
              Customer Support
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-9 h-9 rounded-full bg-[#242424] hover:bg-[#606D5E] text-white flex items-center justify-center transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
