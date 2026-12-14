import { useState, useEffect } from 'react';
import { ArrowLeft, Minus, Plus, Heart, Check, MessageCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_INFO, PRODUCTS, formatNaira } from '../data/catalog.js';
import ProductCard from '../components/ProductCard.jsx';
import ResilientImage from '../components/ResilientImage.jsx';

export default function ProductDetailsPage({
  product,
  onBackToShop,
  onViewProduct,
  onQuickView,
  onAddToCart,
  onQuickAdd,
  savedIds,
  onToggleSave,
  recentlyAddedId,
}) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeInfoTab, setActiveInfoTab] = useState('ritual');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedVariantIdx(0);
    setQuantity(1);
    setAddedFeedback(false);
  }, [product.id]);

  const variants = product.variants && product.variants.length > 0
    ? product.variants
    : [{ label: 'Standard', price: product.price }];

  const currentVariant = variants[selectedVariantIdx] || variants[0];
  const isSaved = savedIds.includes(product.id);

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.featured)
  ).slice(0, 3);

  const handleAdd = () => {
    onAddToCart(product, currentVariant, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-28 md:pt-32 pb-24">
      <div className="w-[92%] max-w-[1320px] mx-auto">
        {/* Breadcrumb */}
        <button
          type="button"
          onClick={onBackToShop}
          className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.12em] text-[#242424]/70 hover:text-[#242424] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Catalogue</span>
        </button>

        {/* Contiguous PDP Split */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left Gallery */}
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] rounded-[6px] overflow-hidden bg-[#EFECE5] border border-black/[0.04]">
              <ResilientImage
                src={product.image}
                alt={product.name}
                className={`w-full h-full object-cover ${product.imageClass || 'object-center'}`}
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-[12px] text-[#242424]/70">
              {product.keyNotes.map((note) => (
                <div
                  key={note}
                  className="bg-white/80 rounded-[4px] px-3.5 py-3 border border-black/[0.05]"
                >
                  {note}
                </div>
              ))}
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="lg:col-span-5 bg-white rounded-[6px] p-6 sm:p-8 border border-black/[0.06] lg:sticky lg:top-28">
            <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-[#606D5E]">
              <span>{product.category}</span>
              <span>In Stock · Lagos</span>
            </div>

            <h1 className="mt-2 font-serif-brand text-3xl sm:text-4xl text-[#242424] leading-tight">
              {product.name}
            </h1>

            <p className="mt-3 text-2xl font-medium text-[#242424] tabular-nums">
              {formatNaira(currentVariant.price)}
            </p>

            <p className="mt-4 text-[14px] leading-[1.65] text-[#242424]/75">
              {product.description}
            </p>

            {/* Variant Selector */}
            <div className="mt-7">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#242424]/60 mb-2.5">
                Select Size / Option
              </p>
              <div className="flex flex-wrap gap-2">
                {variants.map((variant, idx) => {
                  const active = idx === selectedVariantIdx;
                  return (
                    <button
                      key={variant.label}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`px-4 py-2 text-[12.5px] rounded-[4px] border transition-colors ${
                        active
                          ? 'bg-[#242424] text-white border-[#242424]'
                          : 'bg-[#F7F5F0] text-[#242424] border-black/10 hover:border-[#242424]/40'
                      }`}
                    >
                      {variant.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Primary CTA */}
            <div className="mt-7 flex items-stretch gap-3">
              <div className="inline-flex items-center border border-black/15 rounded-[4px] bg-[#F7F5F0]">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-11 flex items-center justify-center text-[#242424] hover:bg-black/5"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-9 text-center text-[13.5px] font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-11 flex items-center justify-center text-[#242424] hover:bg-black/5"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 inline-flex items-center justify-center gap-2 text-[12px] uppercase tracking-[0.14em] font-medium px-6 py-3.5 rounded-[4px] transition-colors ${
                  addedFeedback
                    ? 'bg-[#606D5E] text-white'
                    : 'bg-[#242424] hover:bg-[#141414] text-white'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <span>Add to Bag · {formatNaira(currentVariant.price * quantity)}</span>
                )}
              </button>

              <button
                type="button"
                aria-label={isSaved ? 'Remove from saved' : 'Save product'}
                onClick={() => onToggleSave(product.id)}
                className={`w-12 rounded-[4px] border flex items-center justify-center transition-colors ${
                  isSaved
                    ? 'bg-[#242424] border-[#242424] text-white'
                    : 'border-black/15 text-[#242424] hover:border-[#242424]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Product Details Tabs */}
            <div className="mt-8 pt-6 border-t border-black/10">
              <div className="flex gap-6 border-b border-black/10 pb-2.5 text-[12px] uppercase tracking-[0.12em]">
                <button
                  type="button"
                  onClick={() => setActiveInfoTab('ritual')}
                  className={
                    activeInfoTab === 'ritual'
                      ? 'text-[#242424] font-medium'
                      : 'text-[#242424]/50 hover:text-[#242424]'
                  }
                >
                  Application Ritual
                </button>
                <button
                  type="button"
                  onClick={() => setActiveInfoTab('delivery')}
                  className={
                    activeInfoTab === 'delivery'
                      ? 'text-[#242424] font-medium'
                      : 'text-[#242424]/50 hover:text-[#242424]'
                  }
                >
                  Lagos &amp; Pickup
                </button>
              </div>

              <div className="pt-4 text-[13.5px] leading-relaxed text-[#242424]/75">
                {activeInfoTab === 'ritual' ? (
                  <p>{product.ritual}</p>
                ) : (
                  <p>
                    Available for same-day pickup at{' '}
                    <strong className="font-medium text-[#242424]">{BRAND_INFO.fullAddress}</strong>{' '}
                    or doorstep courier dispatch across Lagos and Nigeria.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-black/10 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#242424]/65">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#606D5E]" />
                <span>Curated by ARTOC Nigeria Limited</span>
              </span>
              <a
                href={`${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(
                  `Hello ARTOC Nigeria Limited, I would like to inquire about ${product.name} (${currentVariant.label} - ${formatNaira(currentVariant.price)}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#606D5E] font-medium hover:underline"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Related Products */}
        <section className="mt-24 pt-14 border-t border-black/10">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#606D5E]">
                COMPLETE THE ROUTINE
              </p>
              <h2 className="mt-2 font-sans-body font-light text-2xl sm:text-3xl text-[#242424]">
                Complementary Essentials
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {relatedProducts.map((rel, idx) => (
              <ProductCard
                key={rel.id}
                product={rel}
                index={idx}
                onViewProduct={onViewProduct}
                onQuickView={onQuickView}
                onQuickAdd={onQuickAdd}
                isSaved={savedIds.includes(rel.id)}
                onToggleSave={onToggleSave}
                recentlyAddedId={recentlyAddedId}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
