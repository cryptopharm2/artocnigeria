import { ArrowRight, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_INFO, IMAGES } from '../data/catalog.js';
import ResilientImage from '../components/ResilientImage.jsx';

export default function AboutPage({ onNavigateShop, onNavigateContact }) {
  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-28 md:pt-32 pb-24">
      <div className="w-[92%] max-w-[1320px] mx-auto">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-14 border-b border-black/10"
        >
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#606D5E]">
              OUR STORY · {BRAND_INFO.fullName}
            </p>
            <h1 className="mt-3 font-sans-body font-light text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-[#242424]">
              Elevating everyday Nigerian skincare with quiet luxury.
            </h1>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.7] text-[#242424]/75">
              Rooted in Lagos, {BRAND_INFO.fullName} connects discerning customers with thoughtful
              cosmetics and natural skincare essentials selected for comfort, purity, and lasting
              confidence.
            </p>
          </div>
        </motion.div>

        {/* Full-Width Editorial Visual */}
        <div className="mt-12 aspect-[16/9] max-h-[560px] w-full rounded-[6px] overflow-hidden bg-[#A8B3AC]">
          <ResilientImage
            src={IMAGES.heroModel}
            alt="ARTOC Nigeria Limited editorial portrait"
            className="w-full h-full object-cover object-[50%_22%]"
          />
        </div>

        {/* Narrative Split */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-serif-brand text-3xl sm:text-4xl text-[#242424] leading-tight">
              Beauty that honors natural skin texture.
            </h2>
            <p className="mt-4 text-[13.5px] text-[#606D5E] inline-flex items-start gap-2 leading-relaxed">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{BRAND_INFO.fullAddress}</span>
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5 text-[15px] leading-[1.75] text-[#242424]/80">
            <p>
              At {BRAND_INFO.fullName}, we believe skincare should never feel overwhelming or overly
              complicated. From our showroom at Ekiti Plaza, Shop A13 inside Balogun Market at the
              Trade Fair Complex in Lagos, we curate beauty essentials that celebrate naturally
              radiant, healthy-looking skin.
            </p>
            <p>
              Every cleanser, botanical serum, breathable moisturizer, and fine fragrance in our
              collection is selected for gentle daily wear across warm, humid climates—delivering
              silky textures that absorb cleanly without heaviness.
            </p>
            <p>
              Whether you visit us in person in Lagos or order through our digital storefront, our
              commitment remains unchanged: authentic products, attentive guidance, and an
              unhurried luxury experience.
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={onNavigateShop}
                className="inline-flex items-center gap-2 bg-[#242424] hover:bg-[#141414] text-white text-[12px] uppercase tracking-[0.12em] font-medium px-6 py-3.5 rounded-[4px] transition-colors"
              >
                <span>Explore the Collection</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onNavigateContact}
                className="inline-flex items-center gap-2 border border-black/20 hover:border-[#242424] text-[#242424] text-[12px] uppercase tracking-[0.12em] font-medium px-6 py-3.5 rounded-[4px] transition-colors"
              >
                <span>Visit Our Lagos Showroom</span>
              </button>
            </div>
          </div>
        </div>

        {/* CEO & Leadership Spotlight */}
        <section className="mt-20 bg-white rounded-[6px] p-6 sm:p-10 border border-black/[0.05] grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="md:col-span-5 lg:col-span-4 aspect-[3/4] rounded-[4px] overflow-hidden bg-[#E7DDD0]">
            <ResilientImage
              src={IMAGES.ceoPortrait}
              alt={`${BRAND_INFO.ceoName}, ${BRAND_INFO.ceoTitle} of ${BRAND_INFO.fullName}`}
              className="w-full h-full object-cover object-[56%_18%] scale-[1.04]"
            />
          </div>

          <div className="md:col-span-7 lg:col-span-8 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#606D5E]">
              EXECUTIVE LEADERSHIP
            </p>
            <div>
              <h2 className="font-serif-brand text-3xl sm:text-4xl text-[#242424]">
                {BRAND_INFO.ceoName}
              </h2>
              <p className="mt-1 text-[13px] uppercase tracking-[0.12em] text-[#606D5E]">
                {BRAND_INFO.ceoTitle} · {BRAND_INFO.fullName}
              </p>
            </div>
            <p className="text-[15px] leading-[1.75] text-[#242424]/80 max-w-2xl">
              &ldquo;Our promise at ARTOC Nigeria Limited is simple: every serum, cleanser, and
              cosmetic essential that leaves our Trade Fair showroom is genuine, thoughtfully
              selected, and worthy of your daily confidence.&rdquo;
            </p>
            <div className="pt-2 text-[13px] text-[#606D5E]">
              <span>{BRAND_INFO.fullAddress}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span className="tabular-nums">{BRAND_INFO.phone}</span>
            </div>
          </div>
        </section>

        {/* 3 Pillars */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              num: '01',
              title: 'Curated Authenticity',
              copy: 'Every product in our Trade Fair showroom and online store is carefully sourced and inspected for batch freshness.',
            },
            {
              num: '02',
              title: 'Climate-Smart Textures',
              copy: 'Lightweight serums, zero-white-cast sunscreens, and breathable creams chosen for tropical elegance.',
            },
            {
              num: '03',
              title: 'Personal Concierge',
              copy: 'Direct Lagos support on +234 803 729 6570 to help you pair essentials to your everyday routine.',
            },
          ].map((pillar) => (
            <div
              key={pillar.num}
              className="bg-white rounded-[6px] p-7 border border-black/[0.05]"
            >
              <span className="text-[11px] tracking-[0.16em] text-[#606D5E]">{pillar.num}</span>
              <h3 className="mt-3 text-[18px] font-medium text-[#242424]">{pillar.title}</h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#242424]/70">{pillar.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
