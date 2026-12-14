import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { motion } from 'motion/react';
import { CATEGORIES, PRODUCTS } from '../data/catalog.js';
import ProductCard from '../components/ProductCard.jsx';

export default function ShopPage({
  initialCategory = 'All',
  onViewProduct,
  onQuickView,
  onQuickAdd,
  savedIds,
  onToggleSave,
  recentlyAddedId,
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCat =
        selectedCategory === 'All' ||
        product.category === selectedCategory ||
        product.tags.includes(selectedCategory);
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.shortNote.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => b.popularity - a.popularity);
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-28 md:pt-32 pb-24">
      <div className="w-[92%] max-w-[1320px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/10"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#606D5E]">
              ARTOC CURATED CATALOGUE
            </p>
            <h1 className="mt-2 font-sans-body font-light text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] tracking-[-0.02em] text-[#242424]">
              All Skincare &amp; Cosmetics
            </h1>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#242424]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search serums, creams, SPF..."
                aria-label="Search catalog products"
                className="w-full bg-white border border-black/10 focus:border-[#242424] rounded-[4px] pl-10 pr-8 py-2.5 text-[13px] text-[#242424] placeholder:text-[#242424]/45 focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#242424]/50 hover:text-[#242424]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="relative flex items-center bg-white border border-black/10 rounded-[4px] px-3 py-2.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#606D5E] mr-2 shrink-0" />
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-[13px] text-[#242424] focus:outline-none pr-2 cursor-pointer"
              >
                <option value="popular">Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.1em] rounded-[4px] whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#242424] text-white font-medium'
                    : 'bg-white/80 text-[#242424]/75 hover:bg-white hover:text-[#242424]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Result Count */}
        <div className="mt-6 flex items-center justify-between text-[12px] text-[#242424]/60">
          <span>
            Showing <strong className="font-medium text-[#242424] tabular-nums">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'essential' : 'essentials'}
            {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
          </span>
          {(selectedCategory !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="underline underline-offset-4 hover:text-[#242424]"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-7 grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:gap-x-8 md:gap-y-12">
            {filteredProducts.map((product, idx) => (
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
        ) : (
          <div className="mt-16 bg-white rounded-[6px] p-12 text-center border border-black/[0.06]">
            <p className="font-serif-brand text-2xl text-[#242424]">No matching essentials found</p>
            <p className="mt-2 text-[14px] text-[#242424]/65">
              Try clearing your search term or selecting another skincare category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-6 bg-[#242424] text-white text-[12px] uppercase tracking-[0.12em] px-6 py-3 rounded-[4px]"
            >
              View All Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
