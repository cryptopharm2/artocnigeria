import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { COLLECTIONS, PRODUCTS, formatNaira } from '../data/catalog.js';
import ResilientImage from '../components/ResilientImage.jsx';

export default function CollectionsPage({ onViewProduct, onQuickAdd, onNavigateShop }) {
  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-28 md:pt-32 pb-24">
      <div className="w-[92%] max-w-[1320px] mx-auto">
        <div className="max-w-2xl pb-12 border-b border-black/10">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#606D5E]">
            CURATED RITUAL EDITS
          </p>
          <h1 className="mt-2 font-sans-body font-light text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] tracking-[-0.02em] text-[#242424]">
            Thoughtful collections for every skin ritual.
          </h1>
          <p className="mt-4 text-[14.5px] leading-relaxed text-[#242424]/70">
            Explore pairings crafted to work harmoniously—balancing luminous hydration, breathable
            comfort, and subtle fragrance.
          </p>
        </div>

        <div className="mt-14 space-y-20">
          {COLLECTIONS.map((col, idx) => {
            const colProducts = col.productIds
              .map((id) => PRODUCTS.find((p) => p.id === id))
              .filter(Boolean);

            return (
              <motion.section
                key={col.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white rounded-[6px] p-5 sm:p-8 border border-black/[0.05]"
              >
                <div
                  className={`lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[380px] rounded-[4px] overflow-hidden bg-[#E7DDD0] ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <ResilientImage
                    src={col.image}
                    alt={col.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div
                  className={`lg:col-span-7 flex flex-col justify-between ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#606D5E]">
                      0{idx + 1} · COLLECTION
                    </p>
                    <h2 className="mt-2 font-serif-brand text-3xl sm:text-4xl text-[#242424]">
                      {col.title}
                    </h2>
                    <p className="mt-2 text-[14px] font-medium text-[#242424]/80">
                      {col.subtitle}
                    </p>
                    <p className="mt-3 text-[14px] leading-relaxed text-[#242424]/70 max-w-xl">
                      {col.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-black/[0.08]">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#242424]/55 mb-4">
                      INCLUDED ESSENTIALS
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {colProducts.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => onViewProduct(item)}
                          className="group cursor-pointer rounded-[4px] bg-[#F7F5F0] p-3 hover:bg-[#EFECE5] transition-colors flex flex-col justify-between"
                        >
                          <div>
                            <div className="aspect-[4/3] rounded-[3px] overflow-hidden mb-2.5 bg-white">
                              <ResilientImage
                                src={item.image}
                                alt={item.name}
                                className={`w-full h-full object-cover ${item.imageClass || ''} group-hover:scale-105 transition-transform duration-500`}
                              />
                            </div>
                            <p className="text-[12px] font-medium text-[#242424] leading-snug">
                              {item.name}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <span className="text-[12px] text-[#606D5E] font-medium tabular-nums">
                              {formatNaira(item.price)}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onQuickAdd(item);
                              }}
                              className="text-[11px] uppercase tracking-[0.08em] text-[#242424] underline underline-offset-4 hover:text-[#606D5E]"
                            >
                              Add
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={onNavigateShop}
                        className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.12em] font-medium text-[#242424] hover:text-[#606D5E] transition-colors"
                      >
                        <span>Shop All Essentials</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
