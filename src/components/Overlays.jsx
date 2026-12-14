import { useState, useEffect } from 'react';
import { X, Search, Heart, ArrowRight, Minus, Plus, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, BRAND_INFO, formatNaira } from '../data/catalog.js';
import ResilientImage from './ResilientImage.jsx';

/* ------------------------------------------------------------------
   QUICK VIEW PRODUCT MODAL
------------------------------------------------------------------- */
export function QuickViewModal({ product, onClose, onAddToCart, onViewFullDetails }) {
  const [variantIdx, setVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setVariantIdx(0);
    setQty(1);
    setAdded(false);
  }, [product?.id]);

  if (!product) return null;

  const variants = product.variants || [{ label: 'Standard', price: product.price }];
  const currentVariant = variants[variantIdx] || variants[0];

  const handleAdd = () => {
    onAddToCart(product, currentVariant, qty);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 900);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-[6px] max-w-2xl w-full overflow-hidden shadow-2xl grid grid-cols-1 sm:grid-cols-2"
        >
          <div className="aspect-[4/3] sm:aspect-auto bg-[#EFECE5]">
            <ResilientImage
              src={product.image}
              alt={product.name}
              className={`w-full h-full object-cover ${product.imageClass || ''}`}
            />
          </div>

          <div className="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#606D5E]">
                  {product.category}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close quick view"
                  className="w-7 h-7 rounded-md hover:bg-black/5 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3 className="mt-1 font-serif-brand text-2xl text-[#242424]">{product.name}</h3>
              <p className="mt-1.5 text-lg font-medium text-[#242424] tabular-nums">
                {formatNaira(currentVariant.price)}
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-[#242424]/75">
                {product.shortNote}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {variants.map((v, idx) => (
                  <button
                    key={v.label}
                    type="button"
                    onClick={() => setVariantIdx(idx)}
                    className={`px-3 py-1.5 text-[11.5px] rounded-[4px] border transition-colors ${
                      idx === variantIdx
                        ? 'bg-[#242424] text-white border-[#242424]'
                        : 'bg-[#F7F5F0] text-[#242424] border-black/10'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <div className="inline-flex items-center border border-black/15 rounded-[4px] bg-[#F7F5F0]">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-9 h-10 flex items-center justify-center"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-7 text-center text-[13px] tabular-nums">{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => q + 1)}
                    className="w-9 h-10 flex items-center justify-center"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className={`flex-1 py-2.5 px-4 rounded-[4px] text-[11.5px] uppercase tracking-[0.12em] font-medium text-white flex items-center justify-center gap-1.5 transition-colors ${
                    added ? 'bg-[#606D5E]' : 'bg-[#242424] hover:bg-[#141414]'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Added</span>
                    </>
                  ) : (
                    <span>Add to Bag</span>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewFullDetails(product);
                }}
                className="w-full py-2 text-[12px] text-[#242424]/75 hover:text-[#242424] inline-flex items-center justify-center gap-1.5"
              >
                <span>View Full Product Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------
   SEARCH OVERLAY MODAL
------------------------------------------------------------------- */
export function SearchModal({ isOpen, onClose, onViewProduct }) {
  const [query, setQuery] = useState('');

  const matches = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.shortNote.toLowerCase().includes(query.toLowerCase())
      )
    : PRODUCTS.slice(0, 4);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-start justify-center pt-20 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[6px] w-full max-w-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center px-5 py-4 border-b border-black/10 gap-3">
              <Search className="w-4 h-4 text-[#606D5E] shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search serums, cleansers, sunscreens, fragrances..."
                className="flex-1 text-[14px] text-[#242424] placeholder:text-[#242424]/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-8 h-8 rounded-md hover:bg-black/5 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 max-h-[60vh] overflow-y-auto">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#606D5E] mb-3">
                {query.trim() ? 'SEARCH RESULTS' : 'POPULAR ESSENTIALS'}
              </p>

              {matches.length > 0 ? (
                <div className="divide-y divide-black/[0.06]">
                  {matches.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onViewProduct(item);
                      }}
                      className="w-full py-3 flex items-center gap-4 text-left hover:bg-[#F7F5F0] px-2 rounded-[4px] transition-colors"
                    >
                      <div className="w-14 h-12 rounded-[4px] overflow-hidden bg-[#EFECE5] shrink-0">
                        <ResilientImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[13.5px] font-medium text-[#242424] truncate">
                          {item.name}
                        </p>
                        <p className="text-[12px] text-[#242424]/60 truncate">{item.category}</p>
                      </div>
                      <span className="text-[13px] font-medium text-[#242424] tabular-nums shrink-0">
                        {formatNaira(item.price)}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="py-6 text-center text-[13.5px] text-[#242424]/60">
                  No products matched &ldquo;{query}&rdquo;.
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------
   ACCOUNT & SAVED WISHLIST DRAWER
------------------------------------------------------------------- */
export function AccountDrawer({ isOpen, onClose, savedIds, onToggleSave, onViewProduct, onQuickAdd }) {
  const savedProducts = PRODUCTS.filter((p) => savedIds.includes(p.id));

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex justify-end"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 330, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#F7F5F0] text-[#242424] flex flex-col shadow-2xl"
          >
            <div className="px-6 py-5 bg-white border-b border-black/[0.08] flex items-center justify-between">
              <h2 className="font-serif-brand text-2xl">Saved Essentials</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close saved items drawer"
                className="w-9 h-9 rounded-md hover:bg-black/5 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {savedProducts.length > 0 ? (
                <div className="space-y-3">
                  {savedProducts.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-[6px] p-3.5 flex items-center gap-3.5 border border-black/[0.05]"
                    >
                      <div
                        onClick={() => {
                          onClose();
                          onViewProduct(item);
                        }}
                        className="w-16 h-16 rounded-[4px] overflow-hidden bg-[#EFECE5] shrink-0 cursor-pointer"
                      >
                        <ResilientImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onViewProduct(item);
                          }}
                          className="text-[13px] font-medium text-[#242424] truncate block text-left"
                        >
                          {item.name}
                        </button>
                        <p className="text-[12.5px] text-[#606D5E] tabular-nums mt-0.5">
                          {formatNaira(item.price)}
                        </p>
                        <div className="mt-2 flex items-center gap-3 text-[11px] uppercase tracking-[0.08em]">
                          <button
                            type="button"
                            onClick={() => onQuickAdd(item)}
                            className="font-medium text-[#242424] underline underline-offset-4"
                          >
                            Add to Bag
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleSave(item.id)}
                            className="text-[#242424]/55 hover:text-red-700"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-[6px] p-8 text-center border border-black/[0.05]">
                  <Heart className="w-6 h-6 mx-auto text-[#606D5E] mb-3" strokeWidth={1.5} />
                  <p className="font-serif-brand text-xl">No saved essentials yet</p>
                  <p className="mt-1.5 text-[13px] text-[#242424]/65">
                    Tap the heart icon on any serum, cream, or fragrance to save it for later.
                  </p>
                </div>
              )}

              <div className="bg-white rounded-[6px] p-5 border border-black/[0.05] text-[13px] space-y-2">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#606D5E] font-medium">
                  LAGOS CONCIERGE
                </p>
                <p className="font-medium text-[#242424]">{BRAND_INFO.fullName}</p>
                <p className="text-[#242424]/70">{BRAND_INFO.fullAddress}</p>
                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block pt-1 text-[#606D5E] font-medium underline underline-offset-4"
                >
                  WhatsApp: {BRAND_INFO.phone}
                </a>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
