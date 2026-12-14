import { useState, useEffect } from 'react';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_INFO } from '../data/catalog.js';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'collections', label: 'Collections' },
  { id: 'about', label: 'About' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  currentPage,
  onNavigate,
  cartCount,
  onOpenCart,
  onOpenSearch,
  onOpenAccount,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (pageId) => {
    setMobileOpen(false);
    onNavigate(pageId);
  };

  return (
    <>
      <header
        className={`fixed top-4 md:top-5 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-[1380px] transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 shadow-[0_8px_30px_rgba(36,36,36,0.08)]'
            : 'bg-white/92 shadow-[0_4px_24px_rgba(36,36,36,0.05)]'
        } backdrop-blur-md rounded-lg border border-black/[0.05]`}
      >
        <div className="flex items-center justify-between h-14 md:h-[60px] px-4 md:px-7">
          {/* LEFT ZONE: Mobile Hamburger + Desktop Links */}
          <div className="flex items-center gap-5 lg:gap-6 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 -ml-2 text-[#242424] hover:opacity-70 transition-opacity focus-visible:outline-2 focus-visible:outline-[#242424] rounded-md"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <nav aria-label="Primary" className="hidden lg:flex items-center gap-5 xl:gap-6">
              {NAV_LINKS.map((link) => {
                const isActive = currentPage === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleLinkClick(link.id)}
                    className={`relative text-[13px] tracking-[0.01em] whitespace-nowrap shrink-0 py-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#242424] rounded-sm ${
                      isActive
                        ? 'text-[#242424] font-medium'
                        : 'text-[#242424]/70 hover:text-[#242424]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#242424]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* CENTER ZONE: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="font-serif-brand text-2xl md:text-[27px] font-medium tracking-[0.14em] text-[#242424] whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity focus-visible:outline-2 focus-visible:outline-[#242424] rounded-sm px-2"
          >
            {BRAND_INFO.name}
          </button>

          {/* RIGHT ZONE: Currency, Search, Cart, Account */}
          <div className="flex items-center justify-end gap-2 sm:gap-4 flex-1 min-w-0">
            <span className="hidden sm:inline-block text-[11px] font-medium tracking-[0.08em] text-[#242424]/75 uppercase whitespace-nowrap shrink-0 pr-1 border-r border-black/10">
              NGN ₦
            </span>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products"
              className="inline-flex items-center justify-center w-9 h-9 text-[#242424]/85 hover:text-[#242424] hover:bg-black/[0.04] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-[#242424]"
            >
              <Search className="w-[17px] h-[17px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping bag with ${cartCount} items`}
              className="relative inline-flex items-center justify-center w-9 h-9 text-[#242424]/85 hover:text-[#242424] hover:bg-black/[0.04] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-[#242424]"
            >
              <ShoppingBag className="w-[17px] h-[17px]" strokeWidth={1.6} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                    className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 flex items-center justify-center rounded-full bg-[#242424] text-white text-[10px] font-medium tabular-nums"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Saved items and account"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 text-[#242424]/85 hover:text-[#242424] hover:bg-black/[0.04] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-[#242424]"
            >
              <User className="w-[17px] h-[17px]" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="w-[82%] max-w-xs h-full bg-[#F7F5F0] text-[#242424] flex flex-col justify-between p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-black/10">
                  <span className="font-serif-brand text-2xl tracking-[0.14em]">{BRAND_INFO.name}</span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-md hover:bg-black/5"
                  >
                    <X className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-2">
                  {NAV_LINKS.map((link) => {
                    const isActive = currentPage === link.id;
                    return (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => handleLinkClick(link.id)}
                        className={`text-left py-3 px-2 text-base rounded-md transition-colors ${
                          isActive
                            ? 'font-medium text-[#242424] bg-white/80'
                            : 'text-[#242424]/75 hover:text-[#242424] hover:bg-white/50'
                        }`}
                      >
                        {link.label}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAccount();
                    }}
                    className="text-left py-3 px-2 text-base text-[#242424]/75 hover:text-[#242424] hover:bg-white/50 rounded-md transition-colors"
                  >
                    Account &amp; Saved Items
                  </button>
                </nav>
              </div>

              <div className="pt-6 border-t border-black/10 text-xs text-[#242424]/70 space-y-2">
                <p className="font-medium text-[#242424]">{BRAND_INFO.fullName}</p>
                <p>{BRAND_INFO.fullAddress}</p>
                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block pt-1 text-[#606D5E] font-medium underline underline-offset-4"
                >
                  WhatsApp Concierge: {BRAND_INFO.phone}
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
