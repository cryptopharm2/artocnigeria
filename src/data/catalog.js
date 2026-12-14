export const BRAND_INFO = {
  name: 'ARTOC',
  fullName: 'ARTOC NIGERIA LIMITED',
  ceoName: 'Nelson Attah',
  ceoTitle: 'Chief Executive Officer',
  tagline: 'Beauty that feels natural.',
  addressLine1: 'Ekiti Plaza, Shop A13,',
  addressLine2: 'Balogun Market, Trade Fair Complex,',
  cityCountry: 'Lagos, Nigeria.',
  fullAddress: 'Ekiti Plaza, Shop A13, Balogun Market, Trade Fair Complex, Lagos, Nigeria.',
  phone: '+234 803 729 6570',
  whatsappUrl: 'https://wa.me/2348037296570',
  email: 'concierge@artocnigeria.com',
  instagramHandle: '@artoc.nigeria',
  hours: 'Mon – Sat: 8:30 AM – 6:00 PM WAT',
};

export const IMAGES = {
  heroModel: '/src/assets/images/hero_model_glow_1797241063044.jpg',
  campaignCream: '/src/assets/images/campaign_model_cream_1797241065422.jpg',
  serumDropper: '/src/assets/images/product_serum_dropper_1797241064126.jpg',
  creamJar: '/src/assets/images/product_cream_jar_1797241064431.jpg',
  lotionTrio: '/src/assets/images/product_lotion_collection_1797241065925.jpg',
  editorialRitual: '/src/assets/images/editorial_skincare_ritual_1797241066143.jpg',
  ceoPortrait: '/assets/aistudio/image_72f63e88.png',
};

export const CATEGORIES = [
  'All',
  'Face Care',
  'Body Care',
  'Skincare',
  'Serums',
  'Moisturizers',
  'Cleansers',
  'Sunscreen',
  'Beauty Essentials',
  'Makeup',
  'Fragrances',
];

export const ROUTINE_TABS = [
  'All',
  'Cleansers',
  'Moisturizers',
  'Serums',
  'Sunscreen',
  'Body Care',
  'Fragrances',
];

export const PRODUCTS = [
  {
    id: 'radiance-glow-serum',
    name: 'Radiance Glow Serum',
    category: 'Serums',
    tags: ['Face Care', 'Skincare', 'Serums'],
    price: 12500,
    popularity: 99,
    featured: true,
    bestseller: true,
    image: IMAGES.serumDropper,
    imageClass: 'object-center',
    shortNote: 'Lightweight golden botanical elixir for daily luminosity.',
    description:
      'A silky, fast-absorbing facial serum crafted with cold-pressed botanical oils and humectants to leave skin feeling supple, softly illuminated, and comfortably hydrated throughout warm Nigerian days.',
    keyNotes: ['Jojoba Esters & Squalane', 'Vitamin E Antioxidant Veil', 'Non-greasy satin finish'],
    ritual: 'Warm 2 to 3 drops between fingertips and press gently onto damp cleansed skin morning and evening.',
    variants: [
      { label: '30 ml', price: 12500 },
      { label: '50 ml', price: 18500 },
    ],
  },
  {
    id: 'silken-veil-cream',
    name: 'Silken Veil Moisture Cream',
    category: 'Moisturizers',
    tags: ['Face Care', 'Skincare', 'Moisturizers'],
    price: 14800,
    popularity: 97,
    featured: true,
    bestseller: true,
    image: IMAGES.creamJar,
    imageClass: 'object-center',
    shortNote: 'Whipped cushion moisturizer for lasting softness.',
    description:
      'An airy whipped cream texture that melts effortlessly upon contact, comforting dry areas while maintaining a breathable, velvety skin feel from morning through night.',
    keyNotes: ['Refined Shea Butter Lipids', 'Plant Ceramide Complex', 'Weightless breathable cushion'],
    ritual: 'Smooth a pearl-sized amount over face and neck after serum as the final hydrating step.',
    variants: [
      { label: '50 ml', price: 14800 },
      { label: '100 ml', price: 24500 },
    ],
  },
  {
    id: 'botanical-cleansing-milk',
    name: 'Botanical Cleansing Milk',
    category: 'Cleansers',
    tags: ['Face Care', 'Skincare', 'Cleansers'],
    price: 9800,
    popularity: 95,
    featured: true,
    bestseller: true,
    image: IMAGES.lotionTrio,
    imageClass: 'object-[22%_center]',
    shortNote: 'Gentle milky wash that preserves natural moisture.',
    description:
      'A soothing, low-foam daily cleanser formulated to lift city dust, excess sebum, and light makeup without leaving the complexion feeling tight or stripped.',
    keyNotes: ['Oat Kernel Extract', 'Chamomile Hydrosol', 'pH-balanced creamy emulsion'],
    ritual: 'Massage gently onto dry or damp skin in slow circular motions, then rinse with lukewarm water.',
    variants: [
      { label: '150 ml', price: 9800 },
      { label: '250 ml', price: 15200 },
    ],
  },
  {
    id: 'ivory-balancing-toner',
    name: 'Ivory Dew Balancing Essence',
    category: 'Face Care',
    tags: ['Face Care', 'Skincare', 'Beauty Essentials'],
    price: 11200,
    popularity: 91,
    featured: true,
    bestseller: false,
    image: IMAGES.lotionTrio,
    imageClass: 'object-[50%_center]',
    shortNote: 'Refreshing hydration prep mist and essence.',
    description:
      'A weightless conditioning essence that sweeps away lingering residue after cleansing while drenching skin in dewy, refreshing comfort.',
    keyNotes: ['Rosewater Distillate', 'Glycerin Humectant', 'Alcohol-free calm formula'],
    ritual: 'Pour a few drops onto palms or a soft cotton pad and press gently across face and neck.',
    variants: [
      { label: '120 ml', price: 11200 },
      { label: '200 ml', price: 16900 },
    ],
  },
  {
    id: 'golden-nourish-oil',
    name: 'Golden Reserve Facial Oil',
    category: 'Serums',
    tags: ['Face Care', 'Skincare', 'Serums'],
    price: 16500,
    popularity: 93,
    featured: true,
    bestseller: true,
    image: IMAGES.lotionTrio,
    imageClass: 'object-[80%_center]',
    shortNote: 'Rich cold-pressed evening glow elixir.',
    description:
      'A luminous blend of baobab, marula, and rosehip seed oils designed to lock in evening moisture and awaken the complexion with a subtle, healthy sheen.',
    keyNotes: ['Cold-Pressed Baobab Oil', 'Virgin Marula Lipids', 'Warm amber glass preservation'],
    ritual: 'Press 3 drops over your evening moisturizer to seal in hydration overnight.',
    variants: [
      { label: '30 ml', price: 16500 },
      { label: '50 ml', price: 24000 },
    ],
  },
  {
    id: 'shea-velvet-body-butter',
    name: 'Shea Velvet Body Soufflé',
    category: 'Body Care',
    tags: ['Body Care', 'Moisturizers'],
    price: 13500,
    popularity: 90,
    featured: true,
    bestseller: false,
    image: IMAGES.creamJar,
    imageClass: 'object-[50%_60%]',
    shortNote: 'Richly whipped body butter with warm vanilla-amber notes.',
    description:
      'Crafted with finely whipped West African shea butter and sweet almond oil, leaving arms, shoulders, and legs visibly luminous with a subtle cashmere scent.',
    keyNotes: ['Unrefined Shea Butter', 'Sweet Almond Oil', 'Delicate Warm Musk Finish'],
    ritual: 'Apply generously onto slightly damp skin immediately after bathing to lock in softness.',
    variants: [
      { label: '200 ml', price: 13500 },
      { label: '400 ml', price: 22500 },
    ],
  },
  {
    id: 'invisible-sun-fluid',
    name: 'Invisible Sun Veil SPF 50',
    category: 'Sunscreen',
    tags: ['Sunscreen', 'Face Care', 'Skincare'],
    price: 11800,
    popularity: 96,
    featured: false,
    bestseller: true,
    image: IMAGES.serumDropper,
    imageClass: 'object-[60%_30%]',
    shortNote: 'Zero-white-cast sheer daily UV fluid for deep complexions.',
    description:
      'Engineered specifically to vanish seamlessly into melanin-rich skin tones with zero chalkiness, zero grey cast, and a comfortable natural-skin finish under makeup.',
    keyNotes: ['Zero White Cast', 'Sweat-Resistant Breathable Film', 'Satin Natural Finish'],
    ritual: 'Apply generously across face, neck, and ears 15 minutes before morning sun exposure.',
    variants: [
      { label: '50 ml', price: 11800 },
      { label: '100 ml', price: 19500 },
    ],
  },
  {
    id: 'silk-skin-tint',
    name: 'Luminous Silk Skin Tint',
    category: 'Makeup',
    tags: ['Makeup', 'Beauty Essentials'],
    price: 15500,
    popularity: 88,
    featured: false,
    bestseller: false,
    image: IMAGES.heroModel,
    imageClass: 'object-[55%_25%]',
    shortNote: 'Breathable second-skin complexion enhancer in rich warm undertones.',
    description:
      'A skincare-infused sheer tint that evens tone softly without masking natural skin texture, curated across deep espresso, mahogany, chestnut, and warm caramel shades.',
    keyNotes: ['Buildable Sheer Coverage', 'True-to-Undertone Pigments', 'Hydrating Serum Base'],
    ritual: 'Blend outward from the center of the face using clean fingertips or a damp sponge.',
    variants: [
      { label: 'Espresso (Deep Warm)', price: 15500 },
      { label: 'Mahogany (Rich Neutral)', price: 15500 },
      { label: 'Chestnut (Golden Bronze)', price: 15500 },
    ],
  },
  {
    id: 'satin-lip-elixir',
    name: 'Nectar Satin Lip & Cheek Balm',
    category: 'Makeup',
    tags: ['Makeup', 'Beauty Essentials'],
    price: 7500,
    popularity: 86,
    featured: false,
    bestseller: false,
    image: IMAGES.campaignCream,
    imageClass: 'object-[48%_32%]',
    shortNote: 'Cushioning botanical balm for supple lips and sunlit cheeks.',
    description:
      'A multi-use conditioning tint enriched with mango seed butter and vitamin E that leaves lips plush and cheeks softly flushed.',
    keyNotes: ['Mango Seed Butter', 'Cushioning Glassy Sheen', 'Subtle Terracotta Rose Tint'],
    ritual: 'Dab onto bare lips or tap softly onto cheekbones for an effortless sunlit finish.',
    variants: [
      { label: 'Clear Dew (15 ml)', price: 7500 },
      { label: 'Spiced Fig (15 ml)', price: 7900 },
    ],
  },
  {
    id: 'oud-ivory-eau-de-parfum',
    name: 'Ivory Woods & Amber Eau de Parfum',
    category: 'Fragrances',
    tags: ['Fragrances', 'Beauty Essentials'],
    price: 28500,
    popularity: 94,
    featured: false,
    bestseller: true,
    image: IMAGES.serumDropper,
    imageClass: 'object-[68%_40%]',
    shortNote: 'Warm sandalwood, white iris, and soft skin-musk scent.',
    description:
      'An intimate, long-wearing luxury fragrance opening with bergamot mist and settling into creamy sandalwood, warm amber resin, and delicate white floral petals.',
    keyNotes: ['Top: Bergamot & White Tea', 'Heart: Orris & Jasmine Petal', 'Base: Sandalwood & Amber'],
    ritual: 'Mist lightly over pulse points—wrists, collarbone, and behind the ears.',
    variants: [
      { label: '50 ml EDP', price: 28500 },
      { label: '100 ml EDP', price: 44000 },
    ],
  },
  {
    id: 'cotton-ritual-pads',
    name: 'Organic Unbleached Cleansing Pads',
    category: 'Beauty Essentials',
    tags: ['Beauty Essentials', 'Face Care'],
    price: 4800,
    popularity: 82,
    featured: false,
    bestseller: false,
    image: IMAGES.editorialRitual,
    imageClass: 'object-[58%_25%]',
    shortNote: 'Ultra-soft lint-free organic cotton rounds (80 count).',
    description:
      'Plush double-sided cotton pads crafted for gentle essence application and effortless makeup removal without friction.',
    keyNotes: ['100% Organic Cotton', 'Lint-Free Stitched Edge', '80 Count Refillable Box'],
    ritual: 'Saturate with Ivory Dew Balancing Essence and sweep softly across face and neck.',
    variants: [
      { label: '80 Pads', price: 4800 },
      { label: '160 Pads Duo', price: 8900 },
    ],
  },
  {
    id: 'radiance-body-oil',
    name: 'Satin Body & Collarbone Oil',
    category: 'Body Care',
    tags: ['Body Care', 'Fragrances'],
    price: 15200,
    popularity: 89,
    featured: false,
    bestseller: false,
    image: IMAGES.lotionTrio,
    imageClass: 'object-[75%_55%]',
    shortNote: 'Dry-touch botanical body shimmer oil with warm neroli.',
    description:
      'A weightless dry body oil that absorbs rapidly to impart a subtle satin glow on shoulders, collarbones, and arms without transferring onto silk or linen.',
    keyNotes: ['Neroli Blossom Aroma', 'Dry-Touch Grapeseed Base', 'Subtle Satin Luminosity'],
    ritual: 'Warm a few pumps in palms and glide over shoulders, arms, and legs.',
    variants: [
      { label: '100 ml', price: 15200 },
      { label: '200 ml', price: 24800 },
    ],
  },
];

export const COLLECTIONS = [
  {
    id: 'radiance-edit',
    title: 'The Radiance Edit',
    subtitle: 'Luminous daily rituals for healthy, natural glow.',
    description:
      'Designed around lightweight layering—paired serums, zero-cast sun protection, and breathable creams that honor natural skin texture.',
    image: IMAGES.serumDropper,
    productIds: ['radiance-glow-serum', 'invisible-sun-fluid', 'golden-nourish-oil'],
  },
  {
    id: 'hydration-ritual',
    title: 'Botanical Hydration Ritual',
    subtitle: 'Gentle cleansing and pillowy moisture replenishment.',
    description:
      'Calm milky cleansers, alcohol-free essences, and whipped shea moisturizers curated to keep skin balanced in humid and dry seasons alike.',
    image: IMAGES.creamJar,
    productIds: ['botanical-cleansing-milk', 'ivory-balancing-toner', 'silken-veil-cream'],
  },
  {
    id: 'body-and-scent',
    title: 'Body Velvet & Fragrance',
    subtitle: 'Warm amber, neroli, and richly whipped body care.',
    description:
      'Sensory formulas for lingering comfort from morning shower to evening out—subtle warmth that feels effortlessly refined.',
    image: IMAGES.lotionTrio,
    productIds: ['shea-velvet-body-butter', 'radiance-body-oil', 'oud-ivory-eau-de-parfum'],
  },
  {
    id: 'everyday-essentials',
    title: 'Modern Beauty Essentials',
    subtitle: 'Second-skin tints, lip elixirs, and tactile tools.',
    description:
      'Minimalist complexion enhancers crafted to celebrate natural skin while elevating your daily Lagos routine.',
    image: IMAGES.editorialRitual,
    productIds: ['silk-skin-tint', 'satin-lip-elixir', 'cotton-ritual-pads'],
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Adaora O.',
    location: 'Victoria Island, Lagos',
    quote: 'My skin has never felt this calm and naturally radiant.',
    detail:
      'I wanted a simple routine without heavy layers in Lagos humidity. Pairing the Botanical Cleansing Milk with the Radiance Glow Serum gave me an effortless everyday glow.',
    lane: 'left',
  },
  {
    id: 't2',
    name: 'Chidinma E.',
    location: 'Lekki Phase 1, Lagos',
    quote: 'Gentle, breathable, and genuinely luxurious.',
    detail:
      'Silken Veil Moisture Cream sinks right in without leaving any greasy film. My skin feels soft from morning meetings right through the evening.',
    lane: 'right',
  },
  {
    id: 't3',
    name: 'Folake A.',
    location: 'Ikoyi, Lagos',
    quote: 'Finally a sunscreen that disappears completely on deep skin.',
    detail:
      'The Invisible Sun Veil SPF 50 leaves zero grey cast and sits beautifully beneath my skin tint. Ordering via ARTOC WhatsApp concierge was effortless too.',
    lane: 'center',
  },
  {
    id: 't4',
    name: 'Zainab M.',
    location: 'Wuse II, Abuja',
    quote: 'Every texture feels thoughtfully formulated.',
    detail:
      'From the frosted glass bottles to the soft botanical scent of Ivory Woods & Amber, ARTOC delivers a boutique experience I used to travel abroad to find.',
    lane: 'left',
  },
  {
    id: 't5',
    name: 'Toluwani B.',
    location: 'Ikeja GRA, Lagos',
    quote: 'A reliable Trade Fair destination I trust completely.',
    detail:
      'Visiting Ekiti Plaza Shop A13 or ordering online always feels consistent. Authentic stock, refined packaging, and knowledgeable guidance.',
    lane: 'right',
  },
  {
    id: 't6',
    name: 'Amara K.',
    location: 'Port Harcourt',
    quote: 'A complete glow ritual from face to shoulders.',
    detail:
      'The Satin Body Oil and Shea Velvet Soufflé keep my skin supple all day without ever feeling heavy on linen dresses.',
    lane: 'center',
  },
];

export const FAQS = [
  {
    q: 'Are ARTOC skincare essentials suitable for sensitive and melanin-rich skin?',
    a: 'Yes. Every product curated by ARTOC Nigeria Limited is chosen for gentle, non-stripping comfort and seamless compatibility with diverse melanin-rich complexions—including zero-white-cast sun protection and breathable hydration.',
  },
  {
    q: 'Where is ARTOC Nigeria Limited physically located?',
    a: 'You can visit our showroom and retail counter at Ekiti Plaza, Shop A13, Balogun Market, Trade Fair Complex, Lagos, Nigeria. We welcome both individual shoppers and boutique beauty buyers Monday through Saturday.',
  },
  {
    q: 'How do delivery and pickup work across Lagos and Nigeria?',
    a: 'Orders within Lagos typically dispatch within 24 hours via dedicated courier, or you may opt for complimentary pickup at Ekiti Plaza, Shop A13. Nationwide delivery across Abuja, Port Harcourt, Ibadan, and other states arrives within 2 to 4 business days.',
  },
  {
    q: 'Can I speak with someone before choosing my routine?',
    a: 'Absolutely. Reach our beauty concierge directly on WhatsApp at +234 803 729 6570 or via our Contact page for personalized product pairing and availability confirmation.',
  },
  {
    q: 'How should I layer the cleanser, essence, serum, and moisturizer?',
    a: 'Start with Botanical Cleansing Milk on damp skin, press in Ivory Dew Balancing Essence, apply 2–3 drops of Radiance Glow Serum, lock in with Silken Veil Moisture Cream, and finish mornings with Invisible Sun Veil SPF 50.',
  },
  {
    q: 'Are your product batches authentic and fresh?',
    a: 'Quality assurance and direct sourcing are central to ARTOC Nigeria Limited. All cosmetics and skincare items are stored in temperature-controlled inventory and inspected prior to dispatch.',
  },
];

export const BLOG_POSTS = [
  {
    id: 'hydration-ritual-lagos',
    index: '01',
    title: 'Build Your Skin Barrier with Lightweight Hydration',
    category: 'Skincare Ritual',
    readTime: '4 min read',
    date: 'December 2026',
    image: IMAGES.editorialRitual,
    excerpt:
      'Why humectant-first layering keeps skin balanced, supple, and naturally radiant in tropical humidity.',
    paragraphs: [
      'Great skincare in West Africa begins with understanding balance rather than heaviness. Warm coastal humidity often tempts us to skip moisturizer altogether, yet air-conditioned offices and daily cleansing still draw moisture from the surface.',
      'The secret lies in featherlight hydration layering: mist or press a gentle alcohol-free essence onto freshly cleansed skin, follow immediately with two drops of a silky humectant serum, and seal with a breathable emulsion.',
      'At ARTOC Nigeria Limited, we curate textures designed to absorb effortlessly so your complexion looks luminous—never shiny—from morning commute to evening rest.',
    ],
  },
  {
    id: 'choosing-your-cleanser',
    index: '02',
    title: 'Choosing the Right Cleanser for Calm, Comfortable Skin',
    category: 'Daily Essentials',
    readTime: '3 min read',
    date: 'November 2026',
    image: IMAGES.campaignCream,
    excerpt:
      'How to recognize when a cleanser respects your skin barrier—and why squeaky-clean is never the goal.',
    paragraphs: [
      'A thoughtful cleanser should leave your skin feeling soft, calm, and comfortable—never tight or parched. Harsh foaming surfactants strip natural surface lipids, prompting skin to feel simultaneously dry and oily.',
      'Look for creamy milks or gentle botanical gels enriched with oat extract and soothing hydrosols. Massage patiently for thirty to forty seconds so impurities dissolve without harsh scrubbing.',
      'Consistent, gentle cleansing transforms every serum and cream you apply afterward, allowing ingredients to sit evenly and comfortably.',
    ],
  },
  {
    id: 'beginner-radiance-guide',
    index: '03',
    title: 'The Effortless Four-Step Morning Beauty Routine',
    category: 'Beauty Insights',
    readTime: '5 min read',
    date: 'November 2026',
    image: IMAGES.lotionTrio,
    excerpt:
      'Four intentional steps—cleanse, hydrate, protect, and glow—designed for busy mornings.',
    paragraphs: [
      'Luxury skincare never needs ten complicated bottles. A disciplined four-step morning ritual respects both your schedule and your skin.',
      'Step 1: Gentle milky cleanse. Step 2: Two drops of Radiance Glow Serum pressed gently into cheekbones and forehead. Step 3: Silken Veil moisturizer where needed. Step 4: Invisible Sun Veil SPF 50 with zero chalky cast.',
      'Finished in under three minutes, this quiet ritual creates a luminous, healthy canvas whether you wear bare skin or a touch of satin lip balm.',
    ],
  },
];

export function formatNaira(amount) {
  return `₦${Number(amount || 0).toLocaleString('en-NG')}`;
}
