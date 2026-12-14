import { Plus, Check, Eye, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { formatNaira } from '../data/catalog.js';
import ResilientImage from './ResilientImage.jsx';

export default function ProductCard({
  product,
  index = 0,
  onViewProduct,
  onQuickView,
  onQuickAdd,
  isSaved = false,
  onToggleSave,
  recentlyAddedId,
}) {
  const isAdded = recentlyAddedId === product.id;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.06, 0.3), ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col cursor-pointer"
      onClick={() => onViewProduct(product)}
    >
      {/* Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-[#EFECE5]">
        <ResilientImage
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover ${product.imageClass || 'object-center'} group-hover:scale-[1.045] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]`}
        />

        {/* Subtle Hover Action Controls */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
          {onToggleSave && (
            <button
              type="button"
              aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(product.id);
              }}
              className={`w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center shadow-sm transition-colors ${
                isSaved
                  ? 'bg-[#242424] text-white'
                  : 'bg-white/90 text-[#242424] hover:bg-white'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} strokeWidth={1.6} />
            </button>
          )}

          {onQuickView && (
            <button
              type="button"
              aria-label={`Quick view ${product.name}`}
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#242424] backdrop-blur-md flex items-center justify-center shadow-sm transition-colors"
            >
              <Eye className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
          )}

          <button
            type="button"
            aria-label={`Add ${product.name} to shopping bag`}
            onClick={(e) => {
              e.stopPropagation();
              onQuickAdd(product);
            }}
            className={`w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center shadow-sm transition-colors ${
              isAdded
                ? 'bg-[#606D5E] text-white'
                : 'bg-[#242424]/90 hover:bg-[#242424] text-white'
            }`}
          >
            {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Minimal Metadata Row matching Reference Video */}
      <div className="mt-3 flex items-baseline justify-between gap-3 pt-0.5">
        <div className="min-w-0">
          <h3 className="text-[12px] sm:text-[13px] uppercase tracking-[0.06em] text-[#242424] font-medium truncate group-hover:text-[#606D5E] transition-colors">
            {product.name}
          </h3>
          <p className="mt-0.5 text-[11px] text-[#242424]/55 truncate">{product.category}</p>
        </div>

        <span className="text-[13px] font-medium text-[#242424] tabular-nums shrink-0">
          {formatNaira(product.price)}
        </span>
      </div>
    </motion.article>
  );
}
