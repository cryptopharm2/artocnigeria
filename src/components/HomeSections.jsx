import { useRef, useState } from 'react';
import {
  Plus,
  Check,
  ChevronDown,
  ArrowRight,
  Instagram,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from 'motion/react';
import {
  BRAND_INFO,
  IMAGES,
  PRODUCTS,
  ROUTINE_TABS,
  TESTIMONIALS,
  FAQS,
  BLOG_POSTS,
  formatNaira,
} from '../data/catalog.js';
import ProductCard from './ProductCard.jsx';
import ResilientImage from './ResilientImage.jsx';

/* ------------------------------------------------------------------
   1. FEATURED COLLECTION GRID ("Luxury formulated, nature inspired.")
------------------------------------------------------------------- */
export function FeaturedCollectionSection({
  onViewProduct,
  onQuickView,
  onQuickAdd,
  onNavigateShop,
  savedIds,
  onToggleSave,
  recentlyAddedId,
}) {
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <section id="featured-collection" className="bg-white py-20 md:py-28">
      <div className="w-[92%] max-w-[1320px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-xl mx-auto mb-12 md:mb-16"
        >
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#606D5E]">
            SHOP THE COLLECTION
          </p>
          <h2 className="mt-3 font-sans-body font-light text-[clamp(1.85rem,3.4vw,2.9rem)] leading-[1.12] tracking-[-0.02em] text-[#242424]">
            Luxury formulated, nature inspired.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 md:gap-x-8 md:gap-y-12">
          {featured.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              index={idx}
              onViewProduct={onViewProduct}
              onQuickView={onQuickView}
              onQuickAdd={onQuickAdd}
              isSaved={savedIds.includes(product.id)}
              onToggleSave={onToggleSave}
              recentlyAddedId={recentlyAddedId}
            />
          ))}
        </div>

        <div className="mt-14 text-center">
          <motion.button
            type="button"
            onClick={onNavigateShop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            className="inline-flex items-center gap-2.5 border border-[#242424]/25 hover:border-[#242424] hover:bg-[#242424] hover:text-white text-[#242424] text-[12px] uppercase tracking-[0.14em] font-medium px-7 py-3.5 rounded-[4px] transition-colors duration-200"
          >
            <span>Explore Full Collection</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   2. FULL-BLEED CAMPAIGN SECTION ("Feel the Difference.")
------------------------------------------------------------------- */
export function CampaignSection({ onViewProduct, onQuickAdd, recentlyAddedId }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 24,
    mass: 0.45,
  });

  const bgY = useTransform(smoothProgress, [0, 1], ['-10%', '10%']);
  const fgY = useTransform(smoothProgress, [0, 1], [32, -32]);

  const duoProducts = [PRODUCTS[0], PRODUCTS[1]]; // Radiance Glow Serum & Silken Veil Cream

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[560px] md:min-h-[660px] overflow-hidden flex items-center justify-center bg-[#5A544B]"
    >
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-12 -bottom-12 w-full will-change-transform"
      >
        <motion.div
          animate={{ scale: [1.01, 1.055, 1.01] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full will-change-transform"
        >
          <ResilientImage
            src={IMAGES.campaignCream}
            alt="Model gently applying ARTOC moisturizer in soft studio lighting"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-black/35 to-black/55"
      />

      <motion.div
        style={{ y: fgY }}
        className="relative z-10 w-[92%] max-w-4xl mx-auto text-center py-20 will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/85">RADIANT SKIN</p>
          <h2 className="mt-2 font-sans-body font-light text-[clamp(2.1rem,4vw,3.4rem)] text-white tracking-[-0.02em]">
            Feel the Difference.
          </h2>
        </motion.div>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          {duoProducts.map((product, i) => {
            const isAdded = recentlyAddedId === product.id;
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.12 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                onClick={() => onViewProduct(product)}
                className="w-full max-w-[270px] bg-white/95 backdrop-blur-md rounded-[6px] p-2.5 flex items-center gap-3 shadow-lg cursor-pointer text-left group"
              >
                <div className="w-16 h-14 shrink-0 rounded-[4px] overflow-hidden bg-[#F7F5F0]">
                  <ResilientImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.05em] font-medium text-[#242424] truncate">
                    {product.name}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#606D5E] font-medium tabular-nums">
                    {formatNaira(product.price)}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Add ${product.name} to bag`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onQuickAdd(product);
                  }}
                  className={`self-start w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                    isAdded
                      ? 'bg-[#606D5E] border-[#606D5E] text-white'
                      : 'border-black/15 text-[#242424] hover:bg-[#242424] hover:text-white'
                  }`}
                >
                  {isAdded ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                </button>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------
   3. EDITORIAL BENTO & ABOUT PREVIEW
------------------------------------------------------------------- */
export function EditorialBentoSection({ onNavigateAbout, onViewProduct }) {
  const heroSerum = PRODUCTS[0];
  const bentoRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: bentoRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.45,
  });
  const floatingCardY = useTransform(smoothProgress, [0, 1], [22, -22]);

  return (
    <section ref={bentoRef} className="bg-white py-20 md:py-28">
      <div className="w-[92%] max-w-[1320px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#606D5E]">
              ABOUT ARTOC NIGERIA LIMITED
            </p>
            <h2 className="mt-3 font-sans-body font-light text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.12] tracking-[-0.02em] text-[#242424] max-w-xl">
              Curated skincare designed for lasting everyday radiance.
            </h2>
          </div>

          <button
            type="button"
            onClick={onNavigateAbout}
            className="self-start md:self-auto inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] font-medium text-[#242424] hover:text-[#606D5E] border-b border-[#242424]/30 pb-1 transition-colors whitespace-nowrap"
          >
            <span>Discover Our Story</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-stretch">
          {/* Left Tall Editorial Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative min-h-[380px] lg:min-h-[520px] rounded-[6px] overflow-hidden bg-[#E7DDD0] group"
          >
            <ResilientImage
              src={IMAGES.editorialRitual}
              alt="Serene woman enjoying morning hydration skincare ritual"
              className="w-full h-full object-cover group-hover:scale-[1.035] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />

            <motion.div
              style={{ y: floatingCardY }}
              whileHover={{ y: -4 }}
              onClick={() => onViewProduct(heroSerum)}
              className="absolute bottom-7 left-5 right-5 sm:right-auto sm:max-w-sm bg-white/95 backdrop-blur-md rounded-[6px] p-3.5 shadow-lg flex items-center gap-3.5 cursor-pointer hover:bg-white transition-colors will-change-transform"
            >
              <div className="w-16 h-16 shrink-0 rounded-[4px] overflow-hidden bg-[#F7F5F0]">
                <ResilientImage
                  src={heroSerum.image}
                  alt={heroSerum.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-[14px] font-medium text-[#242424]">Deep skin nourishment.</h3>
                <p className="mt-0.5 text-[12px] text-[#242424]/70 leading-snug">
                  Formulated to hydrate, soften, and reveal natural luminosity.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Stacked Pair */}
          <div className="lg:col-span-6 flex flex-col gap-5 md:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex-1 min-h-[245px] rounded-[6px] overflow-hidden bg-[#C2CFC3] group cursor-pointer"
              onClick={onNavigateAbout}
            >
              <ResilientImage
                src={IMAGES.lotionTrio}
                alt="Curated luxury skincare bottles on natural linen"
                className="w-full h-full object-cover group-hover:scale-[1.035] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-white max-w-xs">
                <h3 className="text-[19px] font-light tracking-[-0.01em]">
                  Thoughtful beauty choices.
                </h3>
                <p className="mt-1 text-[12.5px] text-white/85">
                  Authentic formulas sourced and curated at Trade Fair Complex, Lagos.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex-1 min-h-[245px] rounded-[6px] overflow-hidden bg-[#242424] group cursor-pointer flex flex-col sm:flex-row items-stretch"
              onClick={onNavigateAbout}
            >
              <div className="sm:w-[44%] min-h-[220px] sm:min-h-0 overflow-hidden bg-[#E7DDD0] shrink-0">
                <ResilientImage
                  src={IMAGES.ceoPortrait}
                  alt={`${BRAND_INFO.ceoName}, ${BRAND_INFO.ceoTitle} of ${BRAND_INFO.fullName}`}
                  className="w-full h-full object-cover object-[56%_20%] scale-[1.04] group-hover:scale-[1.07] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
              </div>
              <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between bg-[#F7F5F0] text-[#242424]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#606D5E]">
                    EXECUTIVE LEADERSHIP
                  </p>
                  <h3 className="mt-2 font-serif-brand text-2xl text-[#242424] leading-snug">
                    {BRAND_INFO.ceoName}
                  </h3>
                  <p className="mt-0.5 text-[12px] text-[#606D5E] font-medium">
                    {BRAND_INFO.ceoTitle}, {BRAND_INFO.fullName}
                  </p>
                  <p className="mt-2.5 text-[13px] text-[#242424]/75 leading-relaxed">
                    Every formula stocked at our Trade Fair Complex showroom is personally vetted
                    for authenticity and daily skin comfort.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] font-medium text-[#242424] group-hover:text-[#606D5E] transition-colors">
                  <span>Read CEO&rsquo;s Note</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   4. SHOP BY CATEGORY / ROUTINE FILTER SHOWCASE
------------------------------------------------------------------- */
export function RoutineFilterSection({
  onViewProduct,
  onQuickView,
  onQuickAdd,
  savedIds,
  onToggleSave,
  recentlyAddedId,
}) {
  const [activeTab, setActiveTab] = useState('All');

  const filtered =
    activeTab === 'All'
      ? PRODUCTS.slice(0, 3)
      : PRODUCTS.filter(
          (p) => p.category === activeTab || p.tags.includes(activeTab)
        ).slice(0, 3);

  return (
    <section className="bg-[#F7F5F0] py-20 md:py-28">
      <div className="w-[92%] max-w-[1320px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-xl mx-auto"
        >
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#606D5E]">
            SKINCARE RITUALS
          </p>
          <h2 className="mt-3 font-sans-body font-light text-[clamp(1.85rem,3.3vw,2.75rem)] leading-[1.14] tracking-[-0.02em] text-[#242424]">
            Your routine, made simple and effective.
          </h2>
        </motion.div>

        {/* Interactive Category Tabs with Sliding Spring Indicator */}
        <div
          role="tablist"
          aria-label="Filter skincare routine by category"
          className="mt-8 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 no-scrollbar"
        >
          {ROUTINE_TABS.map((tab) => {
            const isSelected = activeTab === tab;
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-2 text-[11px] uppercase tracking-[0.12em] rounded-[4px] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isSelected
                    ? 'text-white font-medium'
                    : 'bg-white/75 text-[#242424]/75 hover:text-[#242424] hover:bg-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="routine-tab-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-[#242424] rounded-[4px]"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Crossfading 3-Column Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
          >
            {filtered.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                index={idx}
                onViewProduct={onViewProduct}
                onQuickView={onQuickView}
                onQuickAdd={onQuickAdd}
                isSaved={savedIds.includes(product.id)}
                onToggleSave={onToggleSave}
                recentlyAddedId={recentlyAddedId}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   5. SIGNATURE VIDEO PHYSICS — FLOATING PARALLAX TESTIMONIALS
------------------------------------------------------------------- */
function FloatingTestimonialCard({
  item,
  smoothProgress,
  inputRange,
  yRange,
  positionClass,
}) {
  const y = useTransform(smoothProgress, inputRange, yRange);
  const opacity = useTransform(
    smoothProgress,
    [
      Math.max(0, inputRange[0]),
      Math.min(1, inputRange[0] + 0.08),
      Math.max(0, inputRange[1] - 0.08),
      Math.min(1, inputRange[1]),
    ],
    [0, 1, 1, 0.15]
  );

  return (
    <motion.div
      style={{ y, opacity }}
      className={`absolute top-1/2 -translate-y-1/2 w-[275px] xl:w-[300px] bg-white rounded-[6px] p-6 shadow-[0_18px_45px_rgba(36,36,36,0.09)] border border-black/[0.04] will-change-transform ${positionClass}`}
    >
      <p className="text-[16px] leading-[1.35] font-normal text-[#242424]">{item.quote}</p>
      <p className="mt-3 text-[12.5px] leading-[1.6] text-[#242424]/70">{item.detail}</p>
      <div className="mt-6 pt-3 border-t border-black/[0.06] flex items-center justify-between">
        <div>
          <p className="text-[12.5px] font-medium text-[#242424]">{item.name}</p>
          <p className="text-[11px] text-[#606D5E]">{item.location}</p>
        </div>
        <span className="font-serif-brand text-3xl leading-none text-[#242424]/20" aria-hidden="true">
          &ldquo;
        </span>
      </div>
    </motion.div>
  );
}

export function ParallaxTestimonialsSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 20,
    mass: 0.65,
  });

  const bottleScale = useTransform(smoothProgress, [0, 0.5, 1], [0.95, 1.03, 0.97]);
  const bottleRotate = useTransform(smoothProgress, [0, 0.5, 1], [-2, 0, 2]);

  const desktopConfigs = [
    {
      item: TESTIMONIALS[0],
      inputRange: [0.0, 0.52],
      yRange: [340, -520],
      positionClass: 'left-[3%] xl:left-[5%] z-20',
    },
    {
      item: TESTIMONIALS[1],
      inputRange: [0.04, 0.58],
      yRange: [390, -500],
      positionClass: 'right-[3%] xl:right-[5%] z-20',
    },
    {
      item: TESTIMONIALS[2],
      inputRange: [0.14, 0.72],
      yRange: [480, -560],
      positionClass: 'left-1/2 -translate-x-1/2 z-30',
    },
    {
      item: TESTIMONIALS[3],
      inputRange: [0.34, 0.88],
      yRange: [460, -520],
      positionClass: 'left-[4%] xl:left-[7%] z-20',
    },
    {
      item: TESTIMONIALS[4],
      inputRange: [0.4, 0.94],
      yRange: [490, -500],
      positionClass: 'right-[4%] xl:right-[7%] z-20',
    },
    {
      item: TESTIMONIALS[5],
      inputRange: [0.52, 1.0],
      yRange: [520, -460],
      positionClass: 'left-1/2 -translate-x-1/2 z-30',
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative bg-[#EFE2D7] overflow-clip py-20 lg:py-0"
    >
      {/* Desktop Sticky Center + Floating Scroll-Physics Cards */}
      <div className="hidden lg:block relative h-[245vh] max-w-[1440px] mx-auto">
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center justify-center px-6">
          {/* Center Sticky Headline & Bottle Composition */}
          <div className="relative z-10 flex flex-col items-center pointer-events-none">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#606D5E]">
              CUSTOMER STORIES
            </p>
            <h2 className="mt-3 font-sans-body font-light text-[clamp(2.2rem,3.8vw,3.3rem)] leading-[1.1] tracking-[-0.02em] text-[#242424] text-center max-w-md">
              Results that make a difference.
            </h2>

            <motion.div
              style={{ scale: bottleScale, rotate: bottleRotate }}
              className="mt-8 w-[320px] xl:w-[360px] aspect-[4/3] rounded-[8px] overflow-hidden shadow-xl will-change-transform"
            >
              <ResilientImage
                src={IMAGES.serumDropper}
                alt="ARTOC Radiance Glow Serum centerpiece"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Parallax Floating Cards Gliding Past Centerpiece */}
          {desktopConfigs.map((cfg) => (
            <FloatingTestimonialCard
              key={cfg.item.id}
              item={cfg.item}
              smoothProgress={smoothProgress}
              inputRange={cfg.inputRange}
              yRange={cfg.yRange}
              positionClass={cfg.positionClass}
            />
          ))}
        </div>
      </div>

      {/* Mobile & Tablet Clean Responsive Stack */}
      <div className="lg:hidden w-[92%] mx-auto">
        <div className="text-center max-w-md mx-auto">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#606D5E]">
            CUSTOMER STORIES
          </p>
          <h2 className="mt-3 font-sans-body font-light text-[2rem] leading-[1.12] tracking-[-0.02em] text-[#242424]">
            Results that make a difference.
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {TESTIMONIALS.slice(0, 4).map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-[6px] p-5 shadow-sm border border-black/[0.04]"
            >
              <p className="text-[15px] font-medium text-[#242424] leading-snug">{item.quote}</p>
              <p className="mt-2.5 text-[13px] text-[#242424]/70 leading-relaxed">{item.detail}</p>
              <div className="mt-4 pt-3 border-t border-black/[0.06]">
                <p className="text-[12.5px] font-medium text-[#242424]">{item.name}</p>
                <p className="text-[11px] text-[#606D5E]">{item.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   6. FAQ ACCORDION ("Everything you need to know.")
------------------------------------------------------------------- */
export function FaqSection({ onNavigateContact }) {
  const [openIndex, setOpenIndex] = useState(2);

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="w-[92%] max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#606D5E]">
            SKINCARE QUESTIONS
          </p>
          <h2 className="mt-3 font-sans-body font-light text-[clamp(1.85rem,3.3vw,2.75rem)] leading-[1.12] tracking-[-0.02em] text-[#242424]">
            Everything you need to know.
          </h2>
          <p className="mt-4 text-[14px] text-[#242424]/70 leading-relaxed max-w-sm">
            Have questions about product pairing, Lagos dispatch, or visiting us at Trade Fair
            Complex? We are always glad to help.
          </p>
          <button
            type="button"
            onClick={onNavigateContact}
            className="mt-6 inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.12em] font-medium text-[#242424] border-b border-[#242424]/30 pb-1 hover:text-[#606D5E] transition-colors"
          >
            <span>Ask our Lagos concierge</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="lg:col-span-7 divide-y divide-black/10 border-t border-b border-black/10">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.q} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left group focus-visible:outline-2 focus-visible:outline-[#242424]"
                >
                  <span className="text-[15px] sm:text-[16px] font-normal text-[#242424] group-hover:text-[#606D5E] transition-colors">
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    className="shrink-0 text-[#242424]/60"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-8 text-[14px] leading-[1.65] text-[#242424]/70">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   7. SOCIAL GALLERY STRIP ("Our journey continues on social.")
------------------------------------------------------------------- */
export function SocialCommunitySection() {
  const tiles = [
    { src: IMAGES.heroModel, pos: 'object-[55%_20%]', alt: 'ARTOC radiant complexion editorial' },
    { src: IMAGES.editorialRitual, pos: 'object-center', alt: 'Morning cotton pad essence ritual' },
    { src: IMAGES.campaignCream, pos: 'object-center', alt: 'Daily moisturizer glow routine' },
    { src: IMAGES.serumDropper, pos: 'object-center', alt: 'Amber glass Radiance Glow Serum' },
    { src: IMAGES.creamJar, pos: 'object-center', alt: 'Whipped Silken Veil Moisture Cream' },
  ];

  return (
    <section className="bg-white pt-10 pb-20 md:pb-24">
      <div className="w-[92%] max-w-[1320px] mx-auto">
        <div className="text-center max-w-md mx-auto">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#606D5E]">
            SKINCARE RITUALS
          </p>
          <h2 className="mt-3 font-sans-body font-light text-[clamp(1.85rem,3.1vw,2.6rem)] leading-[1.14] tracking-[-0.02em] text-[#242424]">
            Our journey continues on social.
          </h2>
          <a
            href={BRAND_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center bg-[#242424] hover:bg-[#141414] text-white text-[12px] tracking-[0.1em] uppercase px-5 py-2.5 rounded-[4px] transition-colors"
          >
            Connect with ARTOC
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {tiles.map((tile, idx) => (
            <motion.a
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative aspect-[3/4] overflow-hidden rounded-[4px] bg-[#E7DDD0] ${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <ResilientImage
                src={tile.src}
                alt={tile.alt}
                className={`w-full h-full object-cover ${tile.pos} group-hover:scale-[1.06] group-hover:blur-[2px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]`}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors duration-300 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 text-white">
                <Instagram className="w-5 h-5 mb-1.5 scale-90 group-hover:scale-100 transition-transform duration-300" strokeWidth={1.6} />
                <span className="text-[12px] tracking-[0.04em]">{BRAND_INFO.instagramHandle}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   8. BEAUTY INSIGHTS / BLOG GRID ("Your source for better skin.")
------------------------------------------------------------------- */
export function BlogPreviewSection({ onNavigateBlog, onSelectPost }) {
  return (
    <section className="bg-white py-16 md:py-24 border-t border-black/[0.06]">
      <div className="w-[92%] max-w-[1320px] mx-auto">
        <div className="text-center max-w-md mx-auto">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#606D5E]">BEAUTY INSIGHTS</p>
          <h2 className="mt-3 font-sans-body font-light text-[clamp(1.85rem,3.1vw,2.6rem)] leading-[1.14] tracking-[-0.02em] text-[#242424]">
            Your source for better skin.
          </h2>
          <button
            type="button"
            onClick={onNavigateBlog}
            className="mt-5 inline-flex items-center justify-center bg-[#242424] hover:bg-[#141414] text-white text-[12px] tracking-[0.1em] uppercase px-5 py-2.5 rounded-[4px] transition-colors"
          >
            View all
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {BLOG_POSTS.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onSelectPost(post)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="aspect-[4/3] rounded-[4px] overflow-hidden bg-[#F7F5F0]">
                <ResilientImage
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
              </div>

              <div className="mt-4 pt-3 border-t border-black/10 flex items-baseline justify-between gap-3">
                <h3 className="text-[12px] uppercase tracking-[0.06em] font-medium text-[#242424] group-hover:text-[#606D5E] transition-colors leading-snug">
                  {post.index}. {post.title}
                </h3>
                <span className="text-[11px] text-[#242424]/55 whitespace-nowrap shrink-0">
                  {post.readTime}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   9. NEWSLETTER BANNER ("Beauty starts in your inbox.")
------------------------------------------------------------------- */
export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | error | success
  const [message, setMessage] = useState('');

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!validEmail) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setMessage('Thank you. You are subscribed to ARTOC beauty notes and new arrivals.');
    setEmail('');
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[420px] md:min-h-[470px] overflow-hidden flex items-center justify-center bg-[#606D5E]"
    >
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-10 -bottom-10 w-full will-change-transform"
      >
        <ResilientImage
          src={IMAGES.campaignCream}
          alt="ARTOC luxury skincare newsletter invitation"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/50 to-black/60"
      />

      <div className="relative z-10 w-[92%] max-w-xl mx-auto text-center text-white py-16">
        <p className="text-[11px] uppercase tracking-[0.2em] text-white/80">GLOW NOTES</p>
        <h2 className="mt-3 font-sans-body font-light text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] tracking-[-0.02em]">
          Beauty starts in your inbox.
        </h2>
        <p className="mt-3 text-[14px] text-white/85 max-w-md mx-auto">
          Receive early access to restocks, seasonal skincare edits, and private offers from ARTOC
          Nigeria Limited.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-7 max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row items-stretch bg-white/95 rounded-[4px] p-1.5 shadow-xl gap-1.5">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder="Enter your email address"
              className="flex-1 px-3.5 py-2.5 text-[13px] text-[#242424] placeholder:text-[#242424]/50 bg-transparent focus:outline-none"
            />
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-1.5 bg-[#242424] hover:bg-[#141414] text-white text-[12px] uppercase tracking-[0.1em] font-medium px-5 py-2.5 rounded-[3px] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Get notified</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {status === 'error' && (
            <p className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] text-amber-200">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{message}</span>
            </p>
          )}
          {status === 'success' && (
            <p className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] text-emerald-100">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{message}</span>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
