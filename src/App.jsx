import { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { PRODUCTS } from './data/catalog.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import {
  FeaturedCollectionSection,
  CampaignSection,
  EditorialBentoSection,
  RoutineFilterSection,
  ParallaxTestimonialsSection,
  FaqSection,
  SocialCommunitySection,
  BlogPreviewSection,
  NewsletterSection,
} from './components/HomeSections.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import { QuickViewModal, SearchModal, AccountDrawer } from './components/Overlays.jsx';
import ShopPage from './pages/ShopPage.jsx';
import CollectionsPage from './pages/CollectionsPage.jsx';
import ProductDetailsPage from './pages/ProductDetailsPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

const CART_STORAGE_KEY = 'artoc_cart_v1';
const SAVED_STORAGE_KEY = 'artoc_saved_v1';

function loadStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [shopCategory, setShopCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [activeBlogPost, setActiveBlogPost] = useState(null);

  const [cart, setCart] = useState(() => loadStorage(CART_STORAGE_KEY, []));
  const [savedIds, setSavedIds] = useState(() => loadStorage(SAVED_STORAGE_KEY, []));

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);

  const lenisRef = useRef(null);

  // Initialize Lenis inertial smooth scrolling matching the reference video physics
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis scroll when drawers/modals are open so nested scrolling stays crisp
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (cartOpen || searchOpen || accountOpen || Boolean(quickViewProduct)) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [cartOpen, searchOpen, accountOpen, quickViewProduct]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  const scrollToTopSmooth = (immediate = false) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, immediate ? { immediate: true } : { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
    }
  };

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.35 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigateTo = (page) => {
    setCurrentPage(page);
    if (page !== 'blog') {
      setActiveBlogPost(null);
    }
    scrollToTopSmooth(true);
  };

  const navigateToCategory = (category) => {
    setShopCategory(category || 'All');
    setCurrentPage('shop');
    scrollToTopSmooth(true);
  };

  const openProductDetails = (product) => {
    setSelectedProduct(product);
    setCurrentPage('product');
    scrollToTopSmooth(true);
  };

  const handleAddToCart = (product, variant, quantity = 1) => {
    const chosenVariant =
      variant || (product.variants && product.variants[0]) || {
        label: 'Standard',
        price: product.price,
      };
    const itemKey = `${product.id}__${chosenVariant.label}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.key === itemKey);
      if (existing) {
        return prev.map((i) =>
          i.key === itemKey ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          key: itemKey,
          productId: product.id,
          name: product.name,
          variantLabel: chosenVariant.label,
          price: chosenVariant.price,
          image: product.image,
          quantity,
        },
      ];
    });

    setRecentlyAddedId(product.id);
    setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1500);
  };

  const handleQuickAdd = (product) => {
    handleAddToCart(product, null, 1);
  };

  const handleUpdateQty = (key, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: nextQty } : item))
    );
  };

  const handleRemoveItem = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleToggleSave = (productId) => {
    setSavedIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#242424]">
        <Navbar
          currentPage={currentPage}
          onNavigate={navigateTo}
          cartCount={totalCartCount}
          onOpenCart={() => setCartOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenAccount={() => setAccountOpen(true)}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentPage}-${currentPage === 'product' ? selectedProduct.id : ''}-${
                currentPage === 'blog' && activeBlogPost ? activeBlogPost.id : ''
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {currentPage === 'home' && (
                <>
                  <Hero
                    onShopNow={() => navigateToCategory('All')}
                    onViewProduct={openProductDetails}
                    onQuickAdd={handleQuickAdd}
                    onScrollToSection={scrollToSection}
                    recentlyAddedId={recentlyAddedId}
                  />
                  <FeaturedCollectionSection
                    onViewProduct={openProductDetails}
                    onQuickView={setQuickViewProduct}
                    onQuickAdd={handleQuickAdd}
                    onNavigateShop={() => navigateToCategory('All')}
                    savedIds={savedIds}
                    onToggleSave={handleToggleSave}
                    recentlyAddedId={recentlyAddedId}
                  />
                  <CampaignSection
                    onViewProduct={openProductDetails}
                    onQuickAdd={handleQuickAdd}
                    recentlyAddedId={recentlyAddedId}
                  />
                  <EditorialBentoSection
                    onNavigateAbout={() => navigateTo('about')}
                    onViewProduct={openProductDetails}
                  />
                  <RoutineFilterSection
                    onViewProduct={openProductDetails}
                    onQuickView={setQuickViewProduct}
                    onQuickAdd={handleQuickAdd}
                    savedIds={savedIds}
                    onToggleSave={handleToggleSave}
                    recentlyAddedId={recentlyAddedId}
                  />
                  <ParallaxTestimonialsSection />
                  <FaqSection onNavigateContact={() => navigateTo('contact')} />
                  <SocialCommunitySection />
                  <BlogPreviewSection
                    onNavigateBlog={() => {
                      setActiveBlogPost(null);
                      navigateTo('blog');
                    }}
                    onSelectPost={(post) => {
                      setActiveBlogPost(post);
                      navigateTo('blog');
                    }}
                  />
                  <NewsletterSection />
                </>
              )}

              {currentPage === 'shop' && (
                <ShopPage
                  key={shopCategory}
                  initialCategory={shopCategory}
                  onViewProduct={openProductDetails}
                  onQuickView={setQuickViewProduct}
                  onQuickAdd={handleQuickAdd}
                  savedIds={savedIds}
                  onToggleSave={handleToggleSave}
                  recentlyAddedId={recentlyAddedId}
                />
              )}

              {currentPage === 'collections' && (
                <CollectionsPage
                  onViewProduct={openProductDetails}
                  onQuickAdd={handleQuickAdd}
                  onNavigateShop={() => navigateToCategory('All')}
                />
              )}

              {currentPage === 'product' && (
                <ProductDetailsPage
                  product={selectedProduct}
                  onBackToShop={() => navigateTo('shop')}
                  onViewProduct={openProductDetails}
                  onQuickView={setQuickViewProduct}
                  onAddToCart={handleAddToCart}
                  onQuickAdd={handleQuickAdd}
                  savedIds={savedIds}
                  onToggleSave={handleToggleSave}
                  recentlyAddedId={recentlyAddedId}
                />
              )}

              {currentPage === 'about' && (
                <AboutPage
                  onNavigateShop={() => navigateToCategory('All')}
                  onNavigateContact={() => navigateTo('contact')}
                />
              )}

              {currentPage === 'blog' && (
                <BlogPage
                  activePost={activeBlogPost}
                  onSelectPost={(post) => {
                    setActiveBlogPost(post);
                    scrollToTopSmooth(true);
                  }}
                  onClearPost={() => setActiveBlogPost(null)}
                  onNavigateShop={() => navigateToCategory('All')}
                />
              )}

              {currentPage === 'contact' && <ContactPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={navigateTo}
          onSelectCategory={navigateToCategory}
          onScrollToTop={() => scrollToTopSmooth(false)}
        />

        {/* Interactive Drawers & Modals */}
        <CartDrawer
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onNavigateShop={() => navigateToCategory('All')}
        />

        {quickViewProduct && (
          <QuickViewModal
            product={quickViewProduct}
            onClose={() => setQuickViewProduct(null)}
            onAddToCart={handleAddToCart}
            onViewFullDetails={openProductDetails}
          />
        )}

        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onViewProduct={openProductDetails}
        />

        <AccountDrawer
          isOpen={accountOpen}
          onClose={() => setAccountOpen(false)}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onViewProduct={openProductDetails}
          onQuickAdd={handleQuickAdd}
        />
      </div>
    </MotionConfig>
  );
}
