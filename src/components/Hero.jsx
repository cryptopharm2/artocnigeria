import { useRef } from 'react';
import { ArrowDown, Plus, Check } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { IMAGES, PRODUCTS, formatNaira } from '../data/catalog.js';
import ResilientImage from './ResilientImage.jsx';

export default function Hero({
  onShopNow,
  onViewProduct,
  onQuickAdd,
  onScrollToSection,
  recentlyAddedId,
}) {
  const heroRef = useRef(null);
  const featuredProduct = PRODUCTS[0]; // Radiance Glow Serum - ₦12,500
  const isAdded = recentlyAddedId === featuredProduct.id;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.35,
  });

  const imageY = useTransform(smoothProgress, [0, 1], ['0%', '16%']);
  const imageScale = useTransform(smoothProgress, [0, 1], [1, 1.07]);
  const textY = useTransform(smoothProgress, [0, 1], ['0%', '20%']);
  const textOpacity = useTransform(smoothProgress, [0, 0.72], [1, 0]);
  const cardY = useTransform(smoothProgress, [0, 1], ['0%', '-18%']);

  const handleScrollExplore = () => {
    if (onScrollToSection) {
      onScrollToSection('featured-collection');
      return;
    }
    const el = document.getElementById('featured-collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else onShopNow();
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[680px] h-[100svh] overflow-hidden bg-[#A8B3AC] flex flex-col justify-end"
    >
      {/* Full-bleed Hero Portrait with Scroll Depth Parallax & Subtle Ambient Breathing */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        initial={{ scale: 1.04, opacity: 0.88 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        <motion.div
          animate={{ scale: [1, 1.022, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full will-change-transform"
        >
          <ResilientImage
            src={IMAGES.heroModel}
            alt="ARTOC Nigeria Limited natural glowing skincare campaign portrait"
            className="w-full h-full object-cover object-[62%_22%] sm:object-[58%_22%] md:object-[54%_20%]"
          />
        </motion.div>
      </motion.div>

      {/* Subtle Measured Contrast Scrim for Lower-Left Copy & Top Navigation Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/45 via-black/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/35 via-black/10 to-transparent"
      />

      {/* Foreground Content Layer */}
      <div className="relative z-10 w-[92%] max-w-[1380px] mx-auto pb-16 sm:pb-16 md:pb-14 pt-28 flex flex-col md:flex-row md:items-end justify-between gap-8">
        {/* Lower-Left Editorial Headline & CTA */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-lg text-white will-change-transform"
        >
          <h1 className="font-sans-body font-light tracking-[-0.025em] leading-[1.03] text-[clamp(2.55rem,5.2vw,4.5rem)]">
            <span className="block text-white">Beauty that</span>
            <span className="block text-white/80">feels natural.</span>
          </h1>

          <p className="mt-4 sm:mt-5 text-[14px] sm:text-[15px] leading-[1.6] text-white/90 max-w-[40ch] font-light">
            Discover the beauty of healthy, radiant skin. Explore carefully selected cosmetics and
            skincare essentials designed to elevate your everyday beauty routine.
          </p>

          <div className="mt-6 sm:mt-7">
            <motion.button
              type="button"
              onClick={onShopNow}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="inline-flex items-center justify-center bg-[#242424] hover:bg-[#141414] text-white text-[12px] tracking-[0.14em] uppercase font-medium px-7 py-3.5 rounded-[4px] shadow-md transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-white whitespace-nowrap shrink-0"
            >
              SHOP NOW
            </motion.button>
          </div>
        </motion.div>

        {/* Bottom-Right Floating Product Card */}
        <motion.div
          style={{ y: cardY }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -5 }}
          className="self-end w-full max-w-[265px] sm:max-w-[285px] bg-white/95 backdrop-blur-md rounded-[6px] shadow-[0_14px_38px_rgba(0,0,0,0.18)] p-2.5 flex items-center gap-3.5 border border-white/60 cursor-pointer group will-change-transform"
          onClick={() => onViewProduct(featuredProduct)}
        >
          <div className="w-[74px] h-[64px] shrink-0 overflow-hidden rounded-[4px] bg-[#F7F5F0]">
            <ResilientImage
              src={featuredProduct.image}
              alt={featuredProduct.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            />
          </div>

          <div className="flex-1 min-w-0 pr-1">
            <p className="text-[11px] uppercase tracking-[0.06em] font-medium text-[#242424] truncate">
              {featuredProduct.name}
            </p>
            <p className="mt-1 text-[13px] text-[#606D5E] font-medium tabular-nums">
              {formatNaira(featuredProduct.price)}
            </p>
          </div>

          <button
            type="button"
            aria-label={`Quick add ${featuredProduct.name} to bag`}
            onClick={(e) => {
              e.stopPropagation();
              onQuickAdd(featuredProduct);
            }}
            className={`self-start w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
              isAdded
                ? 'bg-[#606D5E] border-[#606D5E] text-white'
                : 'border-black/15 text-[#242424] hover:bg-[#242424] hover:text-white hover:border-[#242424]'
            }`}
          >
            {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          </button>
        </motion.div>
      </div>

      {/* Bottom-Center Scroll Explore Indicator */}
      <button
        type="button"
        onClick={handleScrollExplore}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-white/90 hover:text-white transition-colors py-1 px-3 focus-visible:outline-2 focus-visible:outline-white whitespace-nowrap"
      >
        <span>SCROLL TO EXPLORE</span>
        <motion.span
          animate={{ y: [0, 3.5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex"
        >
          <ArrowDown className="w-3 h-3" strokeWidth={1.6} />
        </motion.span>
      </button>
    </section>
  );
}
