import { Product } from '@/types/domain';

export const PRODUCTS: Product[] = [
  // =========================================================================
  // PANIPAT (LAUNCH CITY) - 26 PRODUCTS (Home Textiles, Bedding, Quilts, Towels, Curtains, Sofa Covers)
  // =========================================================================
  {
    id: 'pan-001',
    name: 'Royal Panipat 400 TC Cotton Jacquard Damask Bedsheet Set',
    slug: 'royal-panipat-400-tc-cotton-jacquard-bedsheet-set',
    makerId: 'shiva_creations',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'bedsheets',
    price: 1299,
    mrp: 2499,
    rating: 4.9,
    reviewsCount: 142,
    isFeatured: true,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      "Woven on Panipat's wide-loom rapier machines using 100% long-staple combed cotton. Lustrous sateen jacquard damask finish that gets softer with every wash without synthetic fuzzing.",
    craftLineage:
      'Panipat Old Tehsil weaving quarter. Pure combed yarn woven on 130-inch wide shuttle looms with zero chemical sizing agents.',
    specifications: {
      Material: '100% Long-Staple Combed Cotton',
      'Thread Count': '400 TC Sateen Jacquard',
      Dimensions: 'King Size (108 x 108 inches / 274 x 274 cm)',
      Includes: '1 King Bedsheet + 2 Flanged Pillow Covers (18x28 in)',
      Origin: 'Panipat Handloom Cluster, Haryana',
    },
    variants: [
      { id: 'v-pan-001-king', label: 'King Bed (108 x 108 in)', price: 1299, mrp: 2499, inStock: true, sku: 'SHV-JAC-KNG' },
      { id: 'v-pan-001-queen', label: 'Queen Bed (90 x 100 in)', price: 1149, mrp: 2199, inStock: true, sku: 'SHV-JAC-QEN' },
    ],
    colors: ['Indigo Royal', 'Desert Sand', 'Sage Mist'],
    reviews: [
      { id: 'r1', authorName: 'Dr. Radhika Sen', city: 'New Delhi', rating: 5, comment: 'Phenomenal quality. Heavyweight combed cotton that stays tucked under the mattress.', date: '3 days ago', verifiedPurchase: true },
      { id: 'r2', authorName: 'Vikram Mehta', city: 'Bengaluru', rating: 5, comment: 'Retail mall brands sell this exact jacquard quality for ₹3,000+. Buying it direct from Shiva Creations in Panipat saved me half the price.', date: '1 week ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-002',
    name: 'Panipat Heavyweight Reversible Cotton Dhurrie Floor Rug (5x7 ft)',
    slug: 'panipat-heavyweight-reversible-cotton-dhurrie-floor-rug',
    makerId: 'kabir_rugs',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'sofa_covers',
    price: 1850,
    mrp: 3200,
    rating: 4.8,
    reviewsCount: 88,
    isFeatured: true,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Hand-loomed in Panipat from heavy recycled cotton yarn. Geometric monochrome tribal weave, double-sided and washable. Beaten tightly with iron weft combs for decades of durability.',
    craftLineage:
      'Panipat upcycled yarn heritage. Spun from high-grade recycled cotton fibers, preserving ground water while creating immense tensile strength.',
    specifications: {
      Material: '100% Heavy Recycled Woven Cotton Yarn',
      Dimensions: '5 ft x 7 ft (150 x 210 cm)',
      Weave: 'Flat-weave Panja Dhurrie',
      Care: 'Cold water machine wash or spot clean',
      Origin: 'Panipat Handloom Cluster, Haryana',
    },
    variants: [
      { id: 'v-pan-002-5x7', label: '5 ft x 7 ft Living Room', price: 1850, mrp: 3200, inStock: true, sku: 'KBR-DHR-57' },
      { id: 'v-pan-002-4x6', label: '4 ft x 6 ft Bedroom', price: 1399, mrp: 2499, inStock: true, sku: 'KBR-DHR-46' },
    ],
    colors: ['Charcoal & Ivory', 'Terracotta Ochre', 'Indigo Monochrome'],
    reviews: [
      { id: 'r3', authorName: 'Ananya Deshmukh', city: 'Pune', rating: 5, comment: 'Lies completely flat, no edge curling. Solid authentic Panipat handloom.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-003',
    name: 'Panipat Ultra-Plush Waffle Weave Bath Towel Set (Pack of 3)',
    slug: 'panipat-ultra-plush-waffle-weave-bath-towel-set',
    makerId: 'saraswati_textiles',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'towels',
    price: 899,
    mrp: 1699,
    rating: 4.8,
    reviewsCount: 96,
    isFeatured: true,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      '600 GSM super absorbent zero-twist cotton. The deep honeycomb waffle weave dries in half the time of regular terry towels while retaining luxurious loft.',
    craftLineage:
      'Woven on dobby shuttle looms at Saraswati Loom Craft using combed long-staple Indian cotton.',
    specifications: {
      GSM: '600 GSM Combed Cotton',
      'Set Contains': '2 Bath Towels (30x58 in) + 1 Hand Towel (16x24 in)',
      Feature: 'Zero-twist quick drying waffle grid',
      Origin: 'Model Town Weaving Sector, Panipat',
    },
    variants: [
      { id: 'v-pan-003-3pc', label: 'Set of 3 (2 Bath + 1 Hand)', price: 899, mrp: 1699, inStock: true, sku: 'SRW-TWL-3PC' },
      { id: 'v-pan-003-bath', label: 'Jumbo Bath Sheet Pair', price: 999, mrp: 1899, inStock: true, sku: 'SRW-TWL-JMB' },
    ],
    colors: ['Cloud Grey', 'Earthy Sand', 'Forest Green'],
    reviews: [
      { id: 'r4', authorName: 'Karan Mehra', city: 'Chandigarh', rating: 5, comment: 'No musty smell after 3 days of monsoon dampness. Outstanding waffle texture.', date: '5 days ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-004',
    name: 'Panipat Slub Linen Textured Room-Darkening Curtains (Pair)',
    slug: 'panipat-slub-linen-textured-blackout-curtains',
    makerId: 'saraswati_textiles',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'curtains',
    price: 1450,
    mrp: 2799,
    rating: 4.7,
    reviewsCount: 64,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Thick natural cotton-linen blend fabric woven in Panipat. Blocks 85% harsh sunlight while infusing spaces with organic slub texture and acoustic softening.',
    craftLineage:
      'Yarn-dyed cotton warp interlocked with heavy flax weft on wide shuttle rapier looms.',
    specifications: {
      Fabric: '65% Cotton, 35% Slub Linen',
      Dimensions: '7 ft Long x 4 ft Wide each (Set of 2 panels)',
      Fitting: '8 Rust-proof Antiqued Brass Eyelets per panel',
      Origin: 'Saraswati Loom Craft, Panipat',
    },
    variants: [
      { id: 'v-pan-004-7ft', label: '7 ft Door Length (Pair)', price: 1450, mrp: 2799, inStock: true, sku: 'SRW-CRT-7FT' },
      { id: 'v-pan-004-9ft', label: '9 ft Long Door Length (Pair)', price: 1750, mrp: 3299, inStock: true, sku: 'SRW-CRT-9FT' },
    ],
    colors: ['Oatmeal Cream', 'Slate Indigo', 'Olive Muted'],
    reviews: [
      { id: 'r5', authorName: 'Priya Nambiar', city: 'Kochi', rating: 5, comment: 'Substantial weight and beautiful drape. Not flimsy like online synthetic curtains.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-005',
    name: 'Cloud-Warm Panipat Micro-Mink Flannel Winter Blanket',
    slug: 'cloud-warm-panipat-micro-mink-flannel-winter-blanket',
    makerId: 'kabir_rugs',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'blankets',
    price: 1699,
    mrp: 3199,
    rating: 4.9,
    reviewsCount: 112,
    isFeatured: true,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1540518614846-7ede433c4ef9?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      "Panipat's renowned thermal mink fleece. Feather-light yet deeply warm for North Indian winters, embossed with subtle botanical damask motifs.",
    craftLineage:
      'Panipat thermal finishing cluster. Dual-faced brushed micro-plush fiber locked with double-stitched satin border.',
    specifications: {
      GSM: '480 GSM High-Loft Thermal Flannel',
      Size: 'Double Bed (220 x 240 cm / 86 x 94 in)',
      Weight: '2.4 kg balanced warmth',
      Origin: 'Kabir Weaves, Panipat',
    },
    variants: [
      { id: 'v-pan-005-dbl', label: 'Double Bed (86 x 94 in)', price: 1699, mrp: 3199, inStock: true, sku: 'KBR-MNK-DBL' },
    ],
    colors: ['Royal Navy', 'Burgundy Wine', 'Warm Espresso'],
    reviews: [
      { id: 'r6', authorName: 'Simran Kaur', city: 'Amritsar', rating: 5, comment: 'Winter in Punjab gets harsh, but this single blanket keeps us thoroughly warm.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-006',
    name: 'Panipat Hand-Tufted Cotton Cushion Covers with Tassels (Set of 5)',
    slug: 'panipat-hand-tufted-cotton-cushion-covers-set-of-5',
    makerId: 'hastshilp_panipat',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'sofa_covers',
    price: 799,
    mrp: 1499,
    rating: 4.9,
    reviewsCount: 78,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      "Crafted by the Anita Devi Women's Weaver Self-Help Group in outer Panipat villages. Hand-tufted loops and corner braided tassels for a warm tactile feel.",
    craftLineage:
      'Women Weaver Self-Help Cooperative. Each cover is hand-punched using wooden tufting needles with thick unbleached cotton cord.',
    specifications: {
      Fabric: '100% Raw Unbleached Cotton',
      Dimensions: '16 x 16 inches (Set of 5 pieces)',
      Closure: 'Concealed heavy YKK zipper with flap',
      Origin: 'Village Kabri Weaver SHG, Panipat',
    },
    variants: [
      { id: 'v-pan-006-16', label: '16 x 16 in (Set of 5)', price: 799, mrp: 1499, inStock: true, sku: 'HST-CSH-16' },
      { id: 'v-pan-006-18', label: '18 x 18 in (Set of 5)', price: 949, mrp: 1799, inStock: true, sku: 'HST-CSH-18' },
    ],
    colors: ['Ivory & Mustard', 'Monochrome Ecru', 'Terracotta Mix'],
    reviews: [
      { id: 'r7', authorName: 'Sujata Rao', city: 'Hyderabad', rating: 5, comment: 'The tufting is dense and does not shed. Extremely neat stitching.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-007',
    name: 'Panipat Triple-Layer Mulmul Cotton AC Dohar Comforter',
    slug: 'panipat-triple-layer-mulmul-cotton-ac-dohar',
    makerId: 'shiva_creations',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'blankets',
    price: 1150,
    mrp: 1999,
    rating: 4.8,
    reviewsCount: 92,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Triple-layered fine mulmul cotton dohar with soft brushed cotton flannel sheet inside. Featherweight, breathable, and ideal for summer air-conditioned rooms.',
    craftLineage:
      'Panipat fine sheeting cluster. Outer muslin printed with muted Chintz motifs enclosing pure cotton carded batting.',
    specifications: {
      Fabric: '100% Mulmul Muslin Cotton 3-Layer',
      Dimensions: 'King Size (220 x 240 cm / 88 x 96 in)',
      Feel: 'Featherlight & Breathable',
      Origin: 'Shiva Handloom Creations, Panipat',
    },
    variants: [
      { id: 'v-pan-007-kng', label: 'King AC Dohar (88 x 96 in)', price: 1150, mrp: 1999, inStock: true, sku: 'SHV-DOH-KNG' },
      { id: 'v-pan-007-sgl', label: 'Single AC Dohar (60 x 90 in)', price: 799, mrp: 1399, inStock: true, sku: 'SHV-DOH-SGL' },
    ],
    colors: ['Chintz Floral', 'Mughal Boota Blue', 'Sage Botanicals'],
    reviews: [
      { id: 'r8', authorName: 'Tanvi Goyal', city: 'Gurugram', rating: 5, comment: 'Perfect weight for AC bedrooms. Pure cotton against the skin.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-008',
    name: 'Panipat Heavy Cotton Duck Sofa Throw Blanket with Knotted Fringe',
    slug: 'panipat-heavy-cotton-duck-sofa-throw-blanket',
    makerId: 'kabir_rugs',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'sofa_covers',
    price: 949,
    mrp: 1750,
    rating: 4.7,
    reviewsCount: 54,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Woven on Panipat shuttle looms with pure yarn-dyed cotton threads. Drapes cleanly over 3-seater couches to protect fabric while adding rustic handloom warmth.',
    craftLineage:
      'Heavy shuttle loom duck weave with manual hand-twisted tassel selvedges.',
    specifications: {
      Material: '100% Heavy Textured Combed Cotton',
      Dimensions: '60 x 80 inches (150 x 200 cm)',
      Finish: 'Hand-knotted fringe edges',
      Origin: 'Kabir Weaves, Panipat',
    },
    variants: [
      { id: 'v-pan-008-std', label: '60 x 80 in (3-Seater)', price: 949, mrp: 1750, inStock: true, sku: 'KBR-THW-6080' },
    ],
    colors: ['Mustard Gold', 'Indigo Chevron', 'Earthy Ochre'],
    reviews: [
      { id: 'r9', authorName: 'Arjun Das', city: 'Kolkata', rating: 4.5, comment: 'Sturdy texture that withstands daily use and pet claws.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-009',
    name: 'Panipat Heritage Striped Handloom Yoga & Meditation Dhurrie',
    slug: 'panipat-heritage-striped-handloom-yoga-dhurrie',
    makerId: 'hastshilp_panipat',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'sofa_covers',
    price: 649,
    mrp: 1200,
    rating: 4.9,
    reviewsCount: 42,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Authentic tightly woven thick cotton dhurrie mat. Breathable non-sweat surface with natural floor grip for morning yoga, pranayama, and floor seating.',
    craftLineage:
      'Tightly packed horizontal weft Panja weaving by Panipat rural women collective.',
    specifications: {
      Composition: '100% Recycled Raw Cotton Yarn',
      Dimensions: '2.5 ft x 6 ft (75 x 180 cm)',
      Thickness: '6 mm dense flat weave',
      Origin: 'Panipat Weaver Cluster',
    },
    variants: [
      { id: 'v-pan-009-std', label: '2.5 x 6 ft Standard Mat', price: 649, mrp: 1200, inStock: true, sku: 'HST-YGA-256' },
    ],
    colors: ['Sunset Ochre & Indigo', 'Forest Olive Stripes'],
    reviews: [
      { id: 'r10', authorName: 'Meera Iyer', city: 'Chennai', rating: 5, comment: 'So much better than sticky synthetic PVC yoga mats. Natural and firm.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-010',
    name: 'Panipat French-Linen Rich Flat Bedsheet with Oxford Borders',
    slug: 'panipat-french-linen-rich-flat-bedsheet-oxford-borders',
    makerId: 'shiva_creations',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'bedsheets',
    price: 1499,
    mrp: 2899,
    rating: 4.8,
    reviewsCount: 71,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Crafted from yarn-dyed French flax linen and combed Indian cotton blend. Naturally cooling, temperature-regulating bed linen that creases into a lived-in luxury texture.',
    craftLineage:
      'Shiva Handloom Creations specialty blend. Woven with low-tension shuttle beams for enhanced breathability.',
    specifications: {
      Composition: '55% French Flax Linen, 45% Combed Cotton',
      Dimensions: 'Super King (108 x 112 inches)',
      Finish: 'Pre-washed tumbled softness',
      Origin: 'Old Tehsil Looms, Panipat',
    },
    variants: [
      { id: 'v-pan-010-skng', label: 'Super King (108 x 112 in)', price: 1499, mrp: 2899, inStock: true, sku: 'SHV-LIN-SKNG' },
    ],
    colors: ['Parchment White', 'Dusk Rose', 'Mineral Blue'],
    reviews: [
      { id: 'r11', authorName: 'Rohit Batra', city: 'New Delhi', rating: 5, comment: 'Feels like boutique hotel bedsheets. Keeps cool through sultry nights.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-011',
    name: 'Panipat Peshtemal Jumbo Beach & Spa Towel with Hand-Tied Tassels',
    slug: 'panipat-peshtemal-jumbo-beach-spa-towel',
    makerId: 'saraswati_textiles',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'towels',
    price: 599,
    mrp: 1100,
    rating: 4.7,
    reviewsCount: 38,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Lightweight flat-weave peshtemal style cotton towel. Sand-resistant, ultra absorbent, and folds compact for travel, pool, and bath.',
    craftLineage:
      'Fine shuttle loom weave with hand-rolled fringe tassels.',
    specifications: {
      Dimensions: '35 x 70 inches (Extra Large)',
      Material: '100% Aegean-style Indian Long Cotton',
      Weight: 'Only 320 grams (Rapid Dry)',
      Origin: 'Panipat, Haryana',
    },
    variants: [
      { id: 'v-pan-011-std', label: 'Jumbo Size (35 x 70 in)', price: 599, mrp: 1100, inStock: true, sku: 'SRW-PSH-3570' },
    ],
    colors: ['Nautical Indigo', 'Turquoise Stripe', 'Coral Red'],
    reviews: [
      { id: 'r12', authorName: 'Deepa Varma', city: 'Goa', rating: 4.5, comment: 'Takes zero luggage space and dries in 20 minutes under sun.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-012',
    name: 'Traditional Kantha Stitched Panipat Cotton Quilt (Double Bed)',
    slug: 'traditional-kantha-stitched-panipat-cotton-quilt',
    makerId: 'hastshilp_panipat',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'blankets',
    price: 1799,
    mrp: 3299,
    rating: 4.9,
    reviewsCount: 83,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1540518614846-7ede433c4ef9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Every quilt features thousands of continuous hand-running Kantha stitches by women artisans in Panipat. Pure carded cotton batting filling for soothing natural warmth.',
    craftLineage:
      'Women Weaver Cooperative. Hand-embroidered with colored cotton thread across layers of handloom cotton.',
    specifications: {
      Stitching: 'Continuous Hand Kantha Running Stitch',
      Filling: '100% Pure Carded Surgical Cotton Sheet',
      Dimensions: '90 x 100 inches (Double Bed)',
      Origin: 'Village Kabri, Panipat',
    },
    variants: [
      { id: 'v-pan-012-dbl', label: 'Double Bed (90 x 100 in)', price: 1799, mrp: 3299, inStock: true, sku: 'HST-KNT-9010' },
    ],
    colors: ['Marigold Floral', 'Indigo Garden', 'Teal Paisley'],
    reviews: [
      { id: 'r13', authorName: 'Kavita Joshi', city: 'Dehradun', rating: 5, comment: 'The handwork is exquisite. You can feel the hours of patient stitching.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-013',
    name: 'Panipat Geometric Jacquard Micro-Velvet Curtains (Pair)',
    slug: 'panipat-geometric-jacquard-micro-velvet-curtains',
    makerId: 'shiva_creations',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'curtains',
    price: 1899,
    mrp: 3499,
    rating: 4.7,
    reviewsCount: 47,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Rich micro-velvet jacquard woven on modern rapier looms in Panipat. Luxurious drape, 90% thermal insulation, and street noise reduction.',
    craftLineage:
      'Panipat heavy upholstery cluster. Woven with dense face yarns for deep color luster.',
    specifications: {
      Fabric: 'Dense Micro-Velvet Jacquard',
      Pack: 'Pair of 2 panels (4 ft wide each)',
      Length: '9 ft Long Door Panels',
      Origin: 'Shiva Handloom Creations, Panipat',
    },
    variants: [
      { id: 'v-pan-013-9ft', label: '9 ft Long Door (Pair)', price: 1899, mrp: 3499, inStock: true, sku: 'SHV-VLV-9FT' },
      { id: 'v-pan-013-7ft', label: '7 ft Door (Pair)', price: 1599, mrp: 2999, inStock: true, sku: 'SHV-VLV-7FT' },
    ],
    colors: ['Emerald Forest', 'Royal Burgundy', 'Warm Bronze'],
    reviews: [
      { id: 'r14', authorName: 'Anil Aggarwal', city: 'Noida', rating: 5, comment: 'Heavy drape that completely blocks out afternoon sunlight.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-014',
    name: 'Panipat Quilted Anti-Skid Memory-Foam Bath Mat (Set of 2)',
    slug: 'panipat-quilted-anti-skid-bath-mat-set-of-2',
    makerId: 'saraswati_textiles',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'towels',
    price: 649,
    mrp: 1199,
    rating: 4.8,
    reviewsCount: 51,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Microfiber coral fleece surface with high density sponge core and non-skid TPR rubber backing. Machine washable and instantly absorbs puddle water.',
    craftLineage:
      'Tufted and bonded in Saraswati Loom Craft bath linen plant in Panipat.',
    specifications: {
      Set: '1 Large Mat (20x32 in) + 1 Medium Mat (17x24 in)',
      Backing: '100% Anti-Skid TPR Rubber',
      Origin: 'Panipat, Haryana',
    },
    variants: [
      { id: 'v-pan-014-set', label: 'Set of 2 Mats', price: 649, mrp: 1199, inStock: true, sku: 'SRW-MAT-2PC' },
    ],
    colors: ['Slate Charcoal', 'Ocean Teal', 'Latte Brown'],
    reviews: [
      { id: 'r15', authorName: 'Divya Khurana', city: 'Delhi', rating: 4.5, comment: 'Very soft on bare feet after a morning shower.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-015',
    name: 'Classic Panipat Brushed Warm Cotton Flannel Double Bedsheet',
    slug: 'classic-panipat-brushed-warm-cotton-flannel-bedsheet',
    makerId: 'shiva_creations',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'bedsheets',
    price: 999,
    mrp: 1850,
    rating: 4.8,
    reviewsCount: 63,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Brushed cotton warm flannel bedsheet. Incredibly soft against skin, stays cozy during chilly weather without cold initial shock.',
    craftLineage:
      'Brushed flannel finishing on heavy cotton yarn-dyed plaid fabric.',
    specifications: {
      Material: '100% Combed Brushed Cotton',
      Dimensions: '90 x 100 inches (Double Bed)',
      Origin: 'Shiva Handloom Creations, Panipat',
    },
    variants: [
      { id: 'v-pan-015-dbl', label: 'Double Bed (90 x 100 in)', price: 999, mrp: 1850, inStock: true, sku: 'SHV-FLN-9010' },
    ],
    colors: ['Classic Tartan Red', 'Forest Green Plaid', 'Indigo Blue Plaid'],
    reviews: [
      { id: 'r16', authorName: 'Harish Tandon', city: 'Shimla', rating: 5, comment: 'Warm immediately upon getting into bed. Essential for hill stations.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-016',
    name: 'Panipat Heavy-Gauge Reversible Quilted Sofa Slipcover (3-Seater)',
    slug: 'panipat-heavy-gauge-quilted-sofa-slipcover',
    makerId: 'saraswati_textiles',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'sofa_covers',
    price: 1399,
    mrp: 2500,
    rating: 4.6,
    reviewsCount: 39,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Quilted water-repellent jacquard fabric that tucks effortlessly over 3-seater sofas. Elastic retention straps keep cover in place.',
    craftLineage:
      'Diamond ultrasonic quilted polycotton with water-repellent barrier.',
    specifications: {
      Fit: 'Standard 3-Seater Sofa (70 to 85 inches sitting width)',
      Fabric: 'Quilted Diamond Jacquard',
      Origin: 'Panipat Weaver Cluster',
    },
    variants: [
      { id: 'v-pan-016-3s', label: '3-Seater Sofa Cover', price: 1399, mrp: 2500, inStock: true, sku: 'SRW-SOF-3S' },
      { id: 'v-pan-016-2s', label: '2-Seater Loveseat', price: 1149, mrp: 2050, inStock: true, sku: 'SRW-SOF-2S' },
    ],
    colors: ['Graphite Grey', 'Warm Mocha', 'Midnight Navy'],
    reviews: [
      { id: 'r17', authorName: 'Manish Rawat', city: 'Jaipur', rating: 4.5, comment: 'Protects our sofa from kids and spills, washes easily.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-017',
    name: 'Panipat Handloom Herringbone Weave Wool-Blend Stole Wrap',
    slug: 'panipat-handloom-herringbone-wool-blend-stole',
    makerId: 'kabir_rugs',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'blankets',
    price: 850,
    mrp: 1550,
    rating: 4.8,
    reviewsCount: 34,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Woven on manual shuttle handlooms with soft recycled wool yarn. Timeless herringbone twill pattern, gentle on sensitive skin.',
    craftLineage:
      'Twill shuttle weave with hand-twisted fringes.',
    specifications: {
      Composition: '70% Wool Blend, 30% Fine Cotton',
      Dimensions: '28 x 80 inches',
      Origin: 'Kabir Weaves, Panipat',
    },
    variants: [
      { id: 'v-pan-017-std', label: 'Standard Wrap (28 x 80 in)', price: 850, mrp: 1550, inStock: true, sku: 'KBR-STL-2880' },
    ],
    colors: ['Ash Grey', 'Camel Tan', 'Crimson Maroon'],
    reviews: [
      { id: 'r18', authorName: 'Ritu Sen', city: 'Kolkata', rating: 5, comment: 'Elegant herringbone weave, warm and understated.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-018',
    name: 'Panipat Pure Cotton Honeycomb Hand Towels (Pack of 4)',
    slug: 'panipat-pure-cotton-honeycomb-hand-towels-pack-of-4',
    makerId: 'saraswati_textiles',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'towels',
    price: 499,
    mrp: 899,
    rating: 4.7,
    reviewsCount: 45,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      '500 GSM combed cotton with reinforced selvedge hem that prevents fraying after frequent washes. Ideal for bathroom counters and dining wash areas.',
    craftLineage:
      'Woven on automatic dobby looms with zero synthetic fibers.',
    specifications: {
      Dimensions: '16 x 24 inches each (Pack of 4 assorted)',
      GSM: '500 GSM Pure Combed Cotton',
      Origin: 'Panipat, Haryana',
    },
    variants: [
      { id: 'v-pan-018-4pc', label: 'Pack of 4 Hand Towels', price: 499, mrp: 899, inStock: true, sku: 'SRW-HND-4PC' },
    ],
    colors: ['Pastel Palette (Aqua, Mint, Rose, Ivory)'],
    reviews: [
      { id: 'r19', authorName: 'Alok Mishra', city: 'Lucknow', rating: 4.5, comment: 'Absorbent and soft, great value.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-019',
    name: 'Panipat Semi-Sheer Linen Textured Embroidered Curtains (Pair)',
    slug: 'panipat-semi-sheer-linen-embroidered-curtains',
    makerId: 'shiva_creations',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'curtains',
    price: 1199,
    mrp: 2200,
    rating: 4.8,
    reviewsCount: 31,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Delicate semi-sheer faux-linen curtain panels adorned with tone-on-tone Lucknowi style floral embroidery that filters light into a soft golden glow.',
    craftLineage:
      'Sheer voile woven on Panipat rapier looms with Schiffli multi-head embroidery.',
    specifications: {
      Dimensions: '7 ft Door Length x 4 ft Wide (Pair of 2)',
      Fabric: 'Cotton-Rich Sheer Linen',
      Origin: 'Panipat Weaver Cluster',
    },
    variants: [
      { id: 'v-pan-019-7ft', label: '7 ft Door Length (Pair)', price: 1199, mrp: 2200, inStock: true, sku: 'SHV-SHR-7FT' },
    ],
    colors: ['Pure Snow White', 'Warm Buttercream'],
    reviews: [
      { id: 'r20', authorName: 'Tara Sharma', city: 'Chandigarh', rating: 5, comment: 'Filters afternoon glare beautifully while preserving outdoor view.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-020',
    name: 'Panipat Chunky Braided Jute & Cotton Floor Pouf Ottoman',
    slug: 'panipat-chunky-braided-jute-cotton-floor-pouf',
    makerId: 'kabir_rugs',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'sofa_covers',
    price: 1599,
    mrp: 2999,
    rating: 4.9,
    reviewsCount: 52,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Hand-braided in Panipat using raw golden jute fiber interlocked with recycled cotton rope. Dense EPS bean filling retains round cylindrical shape.',
    craftLineage:
      'Manual spiral coil braiding and heavy-duty hand stitching.',
    specifications: {
      Dimensions: '18 in Diameter x 14 in Height',
      Weight: '2.8 kg robust seating',
      Material: '70% Golden Jute, 30% Cotton Rope',
      Origin: 'Kabir Weaves, Panipat',
    },
    variants: [
      { id: 'v-pan-020-std', label: '18x14 in Round Pouf', price: 1599, mrp: 2999, inStock: true, sku: 'KBR-POF-1814' },
    ],
    colors: ['Natural Jute & White', 'Natural Jute & Charcoal'],
    reviews: [
      { id: 'r21', authorName: 'Sanjay Nair', city: 'Bengaluru', rating: 5, comment: 'Very sturdy footrest and extra seat for guests. Natural jute fragrance.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-021',
    name: 'Panipat Festive Embroidered Silk-Touch Velvet Table Runner (6 Seater)',
    slug: 'panipat-festive-embroidered-velvet-table-runner',
    makerId: 'shiva_creations',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'bedsheets',
    price: 699,
    mrp: 1299,
    rating: 4.9,
    reviewsCount: 29,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Rich micro-velvet runner with golden zari foil printing and silk corner tassels. Instantly elevates dining tables and console tables for celebrations.',
    craftLineage:
      'Panipat upholstery velvet finished with precision foil stamping.',
    specifications: {
      Dimensions: '14 x 72 inches (Standard 6-Seater Table)',
      Fabric: 'Silk-Blend Velvet with Cotton Interlining',
      Origin: 'Panipat, Haryana',
    },
    variants: [
      { id: 'v-pan-021-6s', label: '14 x 72 in (6 Seater)', price: 699, mrp: 1299, inStock: true, sku: 'SHV-RUN-1472' },
    ],
    colors: ['Deep Wine Red', 'Royal Teal', 'Golden Ochre'],
    reviews: [
      { id: 'r22', authorName: 'Gauri Shinde', city: 'Mumbai', rating: 5, comment: 'Looked stunning on our Diwali dining table. Velvet is plush.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-022',
    name: 'Panipat Master-Craftsman Woollen Jacquard Winter Comforter',
    slug: 'panipat-master-craftsman-woollen-jacquard-winter-comforter',
    makerId: 'kabir_rugs',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'blankets',
    price: 2499,
    mrp: 4500,
    rating: 5.0,
    reviewsCount: 67,
    isFeatured: true,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      "The crown jewel of Panipat's winter collection. High-loft microfiber insulation sandwiched between hand-woven jacquard wool-blend fabric with box baffle stitching.",
    craftLineage:
      'Master Loom division at Kabir Weaves. Baffle box quilted to prevent cold spots and clumping.',
    specifications: {
      Insulation: '500 GSM Thermal Loft filling',
      Dimensions: 'Super King (240 x 260 cm / 94 x 102 in)',
      Origin: 'Master Loom, Panipat',
    },
    variants: [
      { id: 'v-pan-022-skng', label: 'Super King (94 x 102 in)', price: 2499, mrp: 4500, inStock: true, sku: 'KBR-CMF-SKNG' },
    ],
    colors: ['Kashmiri Royal Ruby', 'Sapphire Damask'],
    reviews: [
      { id: 'r23', authorName: 'Manpreet Singh', city: 'Ludhiana', rating: 5, comment: 'Incredible warmth. The baffle stitching keeps the filling evenly spread.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-023',
    name: 'Panipat Solid Color Combed Cotton King Pillowcases (Set of 4)',
    slug: 'panipat-solid-cotton-king-pillowcases-set-of-4',
    makerId: 'shiva_creations',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'bedsheets',
    price: 449,
    mrp: 850,
    rating: 4.8,
    reviewsCount: 55,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      '300 TC long-staple combed cotton pillowcases with wide 2-inch Oxford flange borders and deep envelope closure.',
    craftLineage:
      'Shiva Handloom Creations bed linen line.',
    specifications: {
      Dimensions: '18 x 28 inches (Set of 4 pieces)',
      Material: '100% Combed Cotton 300 TC',
      Origin: 'Panipat, Haryana',
    },
    variants: [
      { id: 'v-pan-023-4pc', label: 'Pack of 4 Pillowcases', price: 449, mrp: 850, inStock: true, sku: 'SHV-PLW-4PC' },
    ],
    colors: ['Crisp White', 'Soft Charcoal', 'Slate Blue'],
    reviews: [
      { id: 'r24', authorName: 'Shalini Roy', city: 'Kolkata', rating: 5, comment: 'Flanged edges give pillows a regal look. Smooth combed cotton.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-024',
    name: 'Panipat Diamond Jacquard Textured Cotton Sofa Throw with Fringe',
    slug: 'panipat-diamond-jacquard-cotton-sofa-throw',
    makerId: 'saraswati_textiles',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'sofa_covers',
    price: 899,
    mrp: 1650,
    rating: 4.7,
    reviewsCount: 36,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Woven on electronic jacquards using dual-tone dyed cotton yarns. Adds a tailored architectural accent to modern Scandinavian or Indian interiors.',
    craftLineage:
      'Saraswati Loom Craft high-speed jacquard workshop.',
    specifications: {
      Dimensions: '50 x 60 inches',
      Composition: '100% Natural Combed Cotton',
      Origin: 'Panipat, Haryana',
    },
    variants: [
      { id: 'v-pan-024-std', label: '50 x 60 in Throw', price: 899, mrp: 1650, inStock: true, sku: 'SRW-THW-5060' },
    ],
    colors: ['Ecru & Charcoal', 'Ochre & Natural'],
    reviews: [
      { id: 'r25', authorName: 'Nikhil Agarwal', city: 'Gurugram', rating: 4.5, comment: 'Subtle diamond weave, looks very smart over my armchair.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-025',
    name: 'Panipat Ultra-Dense Microfiber Bath Sheet (Extra Large 35x70 in)',
    slug: 'panipat-ultra-dense-microfiber-bath-sheet',
    makerId: 'saraswati_textiles',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'towels',
    price: 699,
    mrp: 1299,
    rating: 4.8,
    reviewsCount: 41,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      '700 GSM plush bath sheet designed for maximum coverage. Zero lint shedding, double-stitched hem selvedge.',
    craftLineage:
      'Saraswati Loom Craft high-GSM bath line.',
    specifications: {
      Dimensions: '35 x 70 inches (Extra Large Bath Sheet)',
      Weight: '700 GSM Heavyweight',
      Origin: 'Panipat, Haryana',
    },
    variants: [
      { id: 'v-pan-025-std', label: '35 x 70 in Bath Sheet', price: 699, mrp: 1299, inStock: true, sku: 'SRW-SHT-3570' },
    ],
    colors: ['Midnight Indigo', 'Stone Grey'],
    reviews: [
      { id: 'r26', authorName: 'Kunal V.', city: 'Delhi', rating: 5, comment: 'Covers completely and absorbs water in a single pat.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'pan-026',
    name: 'Panipat Cotton Waffle Weave AC Bed Blanket (Double Bed)',
    slug: 'panipat-cotton-waffle-weave-ac-bed-blanket',
    makerId: 'kabir_rugs',
    cityId: 'panipat',
    cityName: 'Panipat',
    category: 'blankets',
    price: 1399,
    mrp: 2499,
    rating: 4.9,
    reviewsCount: 48,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Oversized waffle weave cotton blanket with deep square chambers that trap cooling airflow in summer and warmth in mild winter.',
    craftLineage:
      'Wide-loom waffle weave with pre-shrunk washed finish.',
    specifications: {
      Dimensions: '90 x 100 inches (Double Bed)',
      Material: '100% Combed Cotton Waffle',
      Origin: 'Kabir Weaves, Panipat',
    },
    variants: [
      { id: 'v-pan-026-dbl', label: '90 x 100 in Double Bed', price: 1399, mrp: 2499, inStock: true, sku: 'KBR-WFL-9010' },
    ],
    colors: ['Natural Ivory', 'Slate Sage', 'Dusk Amber'],
    reviews: [
      { id: 'r27', authorName: 'Deepak S.', city: 'Noida', rating: 5, comment: 'Breathable and weighty. Does not make you sweat in AC.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },

  // =========================================================================
  // JAIPUR (Blockprints & Jewellery) - 8 PRODUCTS
  // =========================================================================
  {
    id: 'jai-001',
    name: 'Hand-Block Printed Sanganeri Pure Cotton King Bedsheet',
    slug: 'hand-block-printed-sanganeri-pure-cotton-king-bedsheet',
    makerId: 'royal_sanganer',
    cityId: 'jaipur',
    cityName: 'Jaipur',
    category: 'bedsheets',
    price: 1399,
    mrp: 2499,
    rating: 4.9,
    reviewsCount: 120,
    isFeatured: true,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Printed using hand-carved teak wood blocks and natural vegetable dyes on 250 TC crisp cotton. Traditional booti and bel floral patterns stamped with generations-old precision.',
    craftLineage:
      'Sanganer Chippa printing quarter. Hand-stamped on long tables washed in the natural minerals of local waters.',
    specifications: {
      Craft: 'Authentic Sanganer Hand Block Print (GI Tag)',
      Fabric: '100% Sheeting Cotton (250 TC)',
      Set: '1 Bedsheet (108x108 in) + 2 Pillow Cases',
      Origin: 'Sanganer, Jaipur, Rajasthan',
    },
    variants: [
      { id: 'v-jai-001-kng', label: 'King Bed (108 x 108 in)', price: 1399, mrp: 2499, inStock: true, sku: 'SNG-BLK-KNG' },
    ],
    colors: ['Indigo & Crimson', 'Sage & Marigold', 'Turquoise Palace'],
    reviews: [
      { id: 'r28', authorName: 'Sunita Mehra', city: 'Jaipur', rating: 5, comment: 'Real wooden block stamping. You can see the human touch in every flower.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'jai-002',
    name: 'Jaipuri Lightweight Mulmul Cotton Quilt (Razai)',
    slug: 'jaipuri-lightweight-mulmul-cotton-quilt-razai',
    makerId: 'royal_sanganer',
    cityId: 'jaipur',
    cityName: 'Jaipur',
    category: 'blankets',
    price: 1899,
    mrp: 3299,
    rating: 4.9,
    reviewsCount: 84,
    isFeatured: true,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'The legendary Jaipuri Razai. Only 950 grams in total weight, filled with finely carded surgical cotton wrapped in double-layered muslin for cloud-like insulation.',
    craftLineage:
      'Hand-quilted (Tagaai) with fine cotton stitches by hereditary Jaipur quilters.',
    specifications: {
      Weight: 'Only 950g Featherlight',
      Filling: '100% Carded Surgical Pure Cotton',
      Dimensions: 'Double Bed (90 x 100 in)',
      Origin: 'Jaipur, Rajasthan',
    },
    variants: [
      { id: 'v-jai-002-dbl', label: 'Double Bed (90 x 100 in)', price: 1899, mrp: 3299, inStock: true, sku: 'JPR-RZI-9010' },
    ],
    colors: ['Pink Palace Motif', 'Indigo Royal Jaal'],
    reviews: [
      { id: 'r29', authorName: 'Rohan Sen', city: 'Delhi', rating: 5, comment: 'So light you barely feel it, yet comfortably warm.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'jai-003',
    name: 'Handcrafted Kundan Meenakari Choker & Jhumka Set',
    slug: 'handcrafted-kundan-meenakari-choker-jhumka-set',
    makerId: 'johari_gems',
    cityId: 'jaipur',
    cityName: 'Jaipur',
    category: 'jewellery',
    price: 2199,
    mrp: 4200,
    rating: 4.8,
    reviewsCount: 68,
    isFeatured: true,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Hand-set glass Kundan stones with reverse miniature enamel (Meenakari) work, suspended on cultured faux pearl strings. Traditional Rajputana bridal heritage.',
    craftLineage:
      'Johari Bazaar goldsmith lineage. Hand-enameled reverse with peacock motifs.',
    specifications: {
      Metal: 'Brass-Copper Alloy with 22K Micro Gold Plating',
      Stones: 'Hand-cut Glass Kundan & Cultured Seed Pearls',
      Origin: 'Johari Bazaar, Jaipur, Rajasthan',
    },
    variants: [
      { id: 'v-jai-003-std', label: 'Adjustable Dori Choker + Jhumkas', price: 2199, mrp: 4200, inStock: true, sku: 'JOH-CHK-SET' },
    ],
    colors: ['Emerald Green & Red', 'Ruby Maroon', 'Pearl White'],
    reviews: [
      { id: 'r30', authorName: 'Pooja Agarwal', city: 'Udaipur', rating: 5, comment: 'The reverse Meenakari work is stunning. Real Rajputana finish.', date: '1 week ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'jai-004',
    name: 'Royal Meenakari Peacock Chandbali Earrings',
    slug: 'royal-meenakari-peacock-chandbali-earrings',
    makerId: 'johari_gems',
    cityId: 'jaipur',
    cityName: 'Jaipur',
    category: 'jewellery',
    price: 899,
    mrp: 1799,
    rating: 4.9,
    reviewsCount: 45,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Intricately hand-enameled dancing peacocks with dangling freshwater pearl drops and delicate ghungroos.',
    craftLineage:
      'Johari Bazaar enamel workshop.',
    specifications: {
      Weight: '28 grams per pair',
      Dimensions: '3.2 inches length',
      Origin: 'Johari Bazaar, Jaipur',
    },
    variants: [
      { id: 'v-jai-004-std', label: 'Standard Chandbali Pair', price: 899, mrp: 1799, inStock: true, sku: 'JOH-CHB-PR' },
    ],
    colors: ['Peacock Blue & Green', 'Maroon Gold'],
    reviews: [
      { id: 'r31', authorName: 'Neha Mathur', city: 'Mumbai', rating: 5, comment: 'Lighter than they look and absolutely brilliant enamel work.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'jai-005',
    name: 'Jaipur Dabu Indigo Mud-Resist Cotton Cushion Covers (Set of 2)',
    slug: 'jaipur-dabu-indigo-mud-resist-cushion-covers',
    makerId: 'royal_sanganer',
    cityId: 'jaipur',
    cityName: 'Jaipur',
    category: 'sofa_covers',
    price: 549,
    mrp: 999,
    rating: 4.7,
    reviewsCount: 36,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Mud-resist Dabu indigo printing practiced by Akola artisans outside Jaipur. Rustic cracked resist textures on slub cotton.',
    craftLineage:
      'Akola mud resist technique with fermented indigo vat dipping.',
    specifications: {
      Dimensions: '16 x 16 inches (Set of 2)',
      Fabric: '100% Slub Cotton',
      Origin: 'Akola / Jaipur, Rajasthan',
    },
    variants: [
      { id: 'v-jai-005-set', label: '16 x 16 in (Set of 2)', price: 549, mrp: 999, inStock: true, sku: 'RYS-DAB-2PC' },
    ],
    colors: ['Natural Fermented Indigo'],
    reviews: [
      { id: 'r32', authorName: 'Aarti K.', city: 'Delhi', rating: 4.5, comment: 'Authentic earthy indigo scent, wash carefully in cold water.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'jai-006',
    name: 'Handmade Semi-Precious Polki Jadau Statement Ring (Adjustable)',
    slug: 'handmade-semi-precious-polki-jadau-statement-ring',
    makerId: 'johari_gems',
    cityId: 'jaipur',
    cityName: 'Jaipur',
    category: 'jewellery',
    price: 649,
    mrp: 1299,
    rating: 4.8,
    reviewsCount: 29,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Traditional mirror-cut uncut Polki stones encrusted in silver alloy frame with antique gold matte finish. Fits any ring size.',
    craftLineage:
      'Hand-set foil-backed Jadau craft.',
    specifications: {
      Band: 'Adjustable Free Size Band',
      Stones: 'Foil-backed Polki & Tourmaline Bead',
      Origin: 'Johari Bazaar, Jaipur',
    },
    variants: [
      { id: 'v-jai-006-std', label: 'Free Size Adjustable', price: 649, mrp: 1299, inStock: true, sku: 'JOH-RNG-POL' },
    ],
    colors: ['Antique Gold & Ruby', 'Antique Gold & Emerald'],
    reviews: [
      { id: 'r33', authorName: 'Bhavna C.', city: 'Ahmedabad', rating: 5, comment: 'Fits comfortably and looks royal on festive outfits.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'jai-007',
    name: 'Jaipur Bagru Hand-Block Floral Voile Cotton Drapes (Pair)',
    slug: 'jaipur-bagru-hand-block-floral-voile-cotton-drapes',
    makerId: 'royal_sanganer',
    cityId: 'jaipur',
    cityName: 'Jaipur',
    category: 'curtains',
    price: 1250,
    mrp: 2300,
    rating: 4.8,
    reviewsCount: 33,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Semi-sheer lightweight cotton voile curtains hand-stamped with traditional harda and syahi natural vegetable pastes.',
    craftLineage:
      'Bagru natural printing guild.',
    specifications: {
      Dimensions: '7 ft x 4 ft (Pair of 2 panels)',
      Fabric: '100% Fine Cotton Voile',
      Origin: 'Bagru / Jaipur, Rajasthan',
    },
    variants: [
      { id: 'v-jai-007-7ft', label: '7 ft Door (Pair)', price: 1250, mrp: 2300, inStock: true, sku: 'RYS-BGR-7FT' },
    ],
    colors: ['Madder Red & Syahi Black', 'Indigo Floral Vine'],
    reviews: [
      { id: 'r34', authorName: 'Meghna Roy', city: 'Bengaluru', rating: 5, comment: 'Breezy and organic, gives the living room a serene aesthetic.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'jai-008',
    name: 'Jaipur Hasli Antique Torque Collar with Pearl Clusters',
    slug: 'jaipur-hasli-antique-torque-collar-pearl-clusters',
    makerId: 'johari_gems',
    cityId: 'jaipur',
    cityName: 'Jaipur',
    category: 'jewellery',
    price: 1450,
    mrp: 2800,
    rating: 4.9,
    reviewsCount: 40,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Solid torque collar (Hasli) necklace featuring filigree floral etchings and cascading bunches of cultured seed pearls.',
    craftLineage:
      'Rajputana torque collar craftsmanship.',
    specifications: {
      Material: 'Brass Alloy with 1 Micron Micro Gold Plating',
      Weight: '55 grams',
      Origin: 'Jaipur Goldsmiths Guild',
    },
    variants: [
      { id: 'v-jai-008-std', label: 'Standard Hasli Collar', price: 1450, mrp: 2800, inStock: true, sku: 'JOH-HAS-COL' },
    ],
    colors: ['Antique Gold'],
    reviews: [
      { id: 'r35', authorName: 'Shreya D.', city: 'Delhi', rating: 5, comment: 'Statement piece that pairs beautifully with handloom sarees.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },

  // =========================================================================
  // MORADABAD (Brassware & Metalcraft) - 8 PRODUCTS
  // =========================================================================
  {
    id: 'mor-001',
    name: 'Hand-Hammered Solid Brass Dimpled Floating Urli Bowl (12 in)',
    slug: 'hand-hammered-solid-brass-dimpled-floating-urli-bowl',
    makerId: 'pital_nagari',
    cityId: 'moradabad',
    cityName: 'Moradabad',
    category: 'brassware',
    price: 1499,
    mrp: 2899,
    rating: 4.9,
    reviewsCount: 156,
    isFeatured: true,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Crafted by Moradabad master coppersmiths. Solid virgin brass with hand-hammered dimple texture. Fill with water and floating marigold blossoms for Diwali and festive welcoming.',
    craftLineage:
      'Aslam Ansari & Sons sand-casting and hand-dimpling lineage.',
    specifications: {
      Material: '100% Solid Virgin Brass',
      Diameter: '12 inches (30 cm)',
      Weight: '1.8 kg substantial brass',
      Origin: 'Peetal Nagari, Moradabad, UP',
    },
    variants: [
      { id: 'v-mor-001-12', label: '12 inch Diameter (1.8 kg)', price: 1499, mrp: 2899, inStock: true, sku: 'PTL-URL-12' },
      { id: 'v-mor-001-14', label: '14 inch Jumbo (2.4 kg)', price: 1899, mrp: 3499, inStock: true, sku: 'PTL-URL-14' },
    ],
    colors: ['Antique Golden Brass', 'High-Shine Polished Gold'],
    reviews: [
      { id: 'r36', authorName: 'Harsha Vardhan', city: 'Chennai', rating: 5, comment: 'Weighty, genuine virgin brass. The hand-dimpled light reflection is divine.', date: '1 week ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'mor-002',
    name: 'Moradabad Chiseled Peacock Temple Hanging Bell with Long Chain',
    slug: 'moradabad-chiseled-peacock-temple-hanging-bell',
    makerId: 'pital_nagari',
    cityId: 'moradabad',
    cityName: 'Moradabad',
    category: 'brassware',
    price: 999,
    mrp: 1899,
    rating: 4.8,
    reviewsCount: 74,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Cast in resonant bell-metal alloy. Clear acoustic chime that resonates for over 10 seconds. Hand-chiseled peacock finial with heavy link chain.',
    craftLineage:
      'Bell-metal acoustic casting by Moradabad Guild.',
    specifications: {
      Height: '8 inches Bell + 18 inches Brass Chain',
      Weight: '1.2 kg',
      Origin: 'Peetal Nagari, Moradabad',
    },
    variants: [
      { id: 'v-mor-002-std', label: '8 in Bell + 18 in Chain', price: 999, mrp: 1899, inStock: true, sku: 'PTL-BEL-8IN' },
    ],
    colors: ['Antique Patina Brass'],
    reviews: [
      { id: 'r37', authorName: 'Suresh Menon', city: 'Bengaluru', rating: 5, comment: 'The chime sustain is incredible. Rings clear like a temple sanctorum.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'mor-003',
    name: 'Hand-Engraved Kashmiri Floral Fluted Brass Flower Vase (10 in)',
    slug: 'hand-engraved-kashmiri-fluted-brass-flower-vase',
    makerId: 'pital_nagari',
    cityId: 'moradabad',
    cityName: 'Moradabad',
    category: 'brassware',
    price: 1299,
    mrp: 2400,
    rating: 4.9,
    reviewsCount: 52,
    isFeatured: true,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Etched freehand by generational karigars using diamond-point chisels. Lacquered protective coat prevents tarnishing.',
    craftLineage:
      'Freehand diamond chisel engraving on turned brass cylinder.',
    specifications: {
      Height: '10 inches',
      Finish: 'Dual Tone Enamel & Polished Brass',
      Origin: 'Moradabad, UP',
    },
    variants: [
      { id: 'v-mor-003-10', label: '10 in Height Vase', price: 1299, mrp: 2400, inStock: true, sku: 'PTL-VAS-10' },
    ],
    colors: ['Royal Black & Gold', 'Crimson Red & Gold'],
    reviews: [
      { id: 'r38', authorName: 'Anita Sethi', city: 'Delhi', rating: 5, comment: 'Chiseled detail is so fine. Looks like an antique heirloom.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'mor-004',
    name: 'Solid Brass Traditional Akhand Jyoti Diya with Glass Chimney',
    slug: 'solid-brass-akhand-jyoti-diya-glass-chimney',
    makerId: 'avadh_brass',
    cityId: 'moradabad',
    cityName: 'Moradabad',
    category: 'brassware',
    price: 599,
    mrp: 1100,
    rating: 4.9,
    reviewsCount: 118,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Thick gauge brass puja diya paired with heat-resistant borosilicate glass chimney. Stays illuminated for 24+ hours uninterrupted.',
    craftLineage:
      'Turned brass screw-base with heat-treated chimney.',
    specifications: {
      Base: 'Solid Brass with screw-lock base',
      Chimney: 'Heat-resistant borosilicate glass',
      Height: '6 inches',
      Origin: 'Moradabad Peetal Cluster',
    },
    variants: [
      { id: 'v-mor-004-std', label: 'Medium 6 in Height', price: 599, mrp: 1100, inStock: true, sku: 'AVD-DYA-6IN' },
    ],
    colors: ['Golden Brass'],
    reviews: [
      { id: 'r39', authorName: 'Ramesh Patil', city: 'Nagpur', rating: 5, comment: 'The glass doesn’t crack even after burning all night. Perfect puja diya.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'mor-005',
    name: 'Handcrafted Brass Trumpeting Elephant Figurine Pair with Jaali',
    slug: 'handcrafted-brass-elephant-figurine-pair-jaali',
    makerId: 'avadh_brass',
    cityId: 'moradabad',
    cityName: 'Moradabad',
    category: 'brassware',
    price: 1150,
    mrp: 2199,
    rating: 4.7,
    reviewsCount: 43,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Pair of trumpeting elephants featuring hollow perforated lattice (Jaali) work cut entirely by hand chisels.',
    craftLineage:
      'Hand-cut jaali fretwork on cast bronze alloy.',
    specifications: {
      Pack: 'Set of 2 (Left & Right trunk raised)',
      Height: '5.5 inches each',
      Weight: '950 grams per pair',
      Origin: 'Moradabad, UP',
    },
    variants: [
      { id: 'v-mor-005-set', label: 'Set of 2 Elephants (5.5 in)', price: 1150, mrp: 2199, inStock: true, sku: 'AVD-ELE-2PC' },
    ],
    colors: ['Antique Bronze Finish'],
    reviews: [
      { id: 'r40', authorName: 'Lata Krishnan', city: 'Mysuru', rating: 4.5, comment: 'Detailed jaali cutout with miniature elephant inside belly. True artistry.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'mor-006',
    name: 'Solid Brass Handcrafted Coaster Set with Stand (Pack of 6)',
    slug: 'solid-brass-handcrafted-coaster-set-pack-of-6',
    makerId: 'pital_nagari',
    cityId: 'moradabad',
    cityName: 'Moradabad',
    category: 'brassware',
    price: 749,
    mrp: 1399,
    rating: 4.8,
    reviewsCount: 39,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Heavy solid brass round coasters with felt bottoms to protect tabletop surfaces. Intricate floral medallion engraving.',
    craftLineage:
      'Pital Nagari metal engraving.',
    specifications: {
      Diameter: '3.8 in each',
      Includes: '6 Coasters + 1 Brass Storage Cradle',
      Origin: 'Moradabad Peetal Nagari',
    },
    variants: [
      { id: 'v-mor-006-set', label: 'Set of 6 Coasters with Cradle', price: 749, mrp: 1399, inStock: true, sku: 'PTL-CST-6PC' },
    ],
    colors: ['Warm Brass Gold'],
    reviews: [
      { id: 'r41', authorName: 'Deepak Chopra', city: 'Mumbai', rating: 5, comment: 'Heavy brass that does not stick to bottom of condensation glasses.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'mor-007',
    name: 'Royal Mughlai Brass Dhoop Dani Incense Burner with Wooden Handle',
    slug: 'royal-mughlai-brass-dhoop-dani-wooden-handle',
    makerId: 'pital_nagari',
    cityId: 'moradabad',
    cityName: 'Moradabad',
    category: 'brassware',
    price: 699,
    mrp: 1250,
    rating: 4.9,
    reviewsCount: 61,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Traditional dhoop burner with carved wooden ergonomic handle and pierced brass lid that dispenses aromatic smoke gracefully.',
    craftLineage:
      'Mughlai incense vessel lineage.',
    specifications: {
      Length: '9.5 inches with wooden handle',
      Material: 'Solid Brass & Sheesham Wood Handle',
      Origin: 'Moradabad, UP',
    },
    variants: [
      { id: 'v-mor-007-std', label: 'Standard Handheld Dhoop Dani', price: 699, mrp: 1250, inStock: true, sku: 'PTL-DHP-9IN' },
    ],
    colors: ['Antique Brass'],
    reviews: [
      { id: 'r42', authorName: 'Nandini B.', city: 'Varanasi', rating: 5, comment: 'Wooden handle stays completely cool while carrying burning sambrani dhoop.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'mor-008',
    name: 'Moradabad Solid Brass Hammered Serving Platter (14 in)',
    slug: 'moradabad-solid-brass-hammered-serving-platter',
    makerId: 'avadh_brass',
    cityId: 'moradabad',
    cityName: 'Moradabad',
    category: 'brassware',
    price: 1350,
    mrp: 2600,
    rating: 4.8,
    reviewsCount: 28,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Food-safe tin lined (Kalai) brass thali platter with hammered rim. Used for heritage Indian feasts and dry fruit displays.',
    craftLineage:
      'Traditional Kalai tin-lining on solid brass.',
    specifications: {
      Diameter: '14 inches round platter',
      Weight: '1.4 kg',
      Origin: 'Avadh Brass, Moradabad',
    },
    variants: [
      { id: 'v-mor-008-14', label: '14 in Round Platter', price: 1350, mrp: 2600, inStock: true, sku: 'AVD-PLT-14' },
    ],
    colors: ['Golden Brass with Silver Tin Interior'],
    reviews: [
      { id: 'r43', authorName: 'Ajay K.', city: 'Delhi', rating: 5, comment: 'Substantial weight and authentic tinning inside.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },

  // =========================================================================
  // FIROZABAD (Glassware & Bangles) - 8 PRODUCTS
  // =========================================================================
  {
    id: 'fir-001',
    name: 'Handblown Amber Ribbed Optic Glass Bedside Carafe & Tumbler Set',
    slug: 'handblown-amber-ribbed-glass-bedside-carafe-tumbler-set',
    makerId: 'suhagan_glass',
    cityId: 'firozabad',
    cityName: 'Firozabad',
    category: 'glassware',
    price: 999,
    mrp: 1899,
    rating: 4.8,
    reviewsCount: 89,
    isFeatured: true,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Mouth-blown by Firozabad furnace glass artisans. Fluted vertical optic ridges in rich amber tint with tumbler that nests as carafe lid.',
    craftLineage:
      'Mukesh Bansal furnace blowing pipe craftsmanship.',
    specifications: {
      Capacity: 'Carafe 1000ml + Glass 250ml',
      Material: 'Lead-Free Soda-Lime Mouthblown Glass',
      Origin: 'Firozabad Glassmakers Hub, UP',
    },
    variants: [
      { id: 'v-fir-001-std', label: '1L Carafe + Tumbler Set', price: 999, mrp: 1899, inStock: true, sku: 'SHG-CRF-AMB' },
    ],
    colors: ['Warm Amber', 'Smoky Charcoal', 'Emerald Forest'],
    reviews: [
      { id: 'r44', authorName: 'Pallavi Sengupta', city: 'Kolkata', rating: 5, comment: 'The fluted ridges refract bedside lamp light into lovely amber waves.', date: '1 week ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'fir-002',
    name: 'Traditional Firozabad Velvet Matte Finish Glass Bangles (Set of 48)',
    slug: 'firozabad-velvet-matte-glass-bangles-set-of-48',
    makerId: 'suhagan_glass',
    cityId: 'firozabad',
    cityName: 'Firozabad',
    category: 'jewellery',
    price: 499,
    mrp: 999,
    rating: 4.9,
    reviewsCount: 145,
    isFeatured: true,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'The world-famous glass bangles of Suhagnagari Firozabad. Soft micro-matte velvet finish that shimmers under festive lights.',
    craftLineage:
      'Bangle joining and acid-frosting velvet technique.',
    specifications: {
      Quantity: '48 Bangles (24 for each hand)',
      Sizes: '2.4, 2.6, 2.8 bangle sizes',
      Origin: 'Firozabad, UP',
    },
    variants: [
      { id: 'v-fir-002-26', label: 'Size 2.6 (Medium)', price: 499, mrp: 999, inStock: true, sku: 'SHG-BNG-26' },
      { id: 'v-fir-002-24', label: 'Size 2.4 (Small)', price: 499, mrp: 999, inStock: true, sku: 'SHG-BNG-24' },
      { id: 'v-fir-002-28', label: 'Size 2.8 (Large)', price: 499, mrp: 999, inStock: true, sku: 'SHG-BNG-28' },
    ],
    colors: ['Bridal Maroon & Gold', 'Peacock Blue & Green', 'Royal Violet'],
    reviews: [
      { id: 'r45', authorName: 'Poonam Sharma', city: 'Agra', rating: 5, comment: 'Smooth edges that don’t bite the wrist, beautiful matte velvet finish.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'fir-003',
    name: 'Firozabad Murano-Style Swirl Art Glass Decorative Vase',
    slug: 'firozabad-murano-style-swirl-art-glass-vase',
    makerId: 'suhagan_glass',
    cityId: 'firozabad',
    cityName: 'Firozabad',
    category: 'glassware',
    price: 849,
    mrp: 1599,
    rating: 4.7,
    reviewsCount: 44,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Crafted on blowing pipes with molten glass rods melted into a fluid wave silhouette. Each vase is completely unique with organic glass swirls.',
    craftLineage:
      'Dual-colored cane gather technique at furnace mouth.',
    specifications: {
      Height: '9.5 inches',
      Weight: '1.1 kg thick base glass',
      Origin: 'Firozabad, UP',
    },
    variants: [
      { id: 'v-fir-003-std', label: '9.5 in Fluted Vase', price: 849, mrp: 1599, inStock: true, sku: 'SHG-VAS-95' },
    ],
    colors: ['Turquoise & Amber Swirl', 'Cobalt Midnight Wave'],
    reviews: [
      { id: 'r46', authorName: 'Arpita Basu', city: 'Kolkata', rating: 5, comment: 'Substantial glass weight, stands stable even with heavy lilies.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'fir-004',
    name: 'Firozabad Antique Mirrored Mercury Glass Votives (Set of 4)',
    slug: 'firozabad-antique-mercury-glass-votives-set-of-4',
    makerId: 'glass_city_studio',
    cityId: 'firozabad',
    cityName: 'Firozabad',
    category: 'glassware',
    price: 599,
    mrp: 1100,
    rating: 4.8,
    reviewsCount: 57,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Mercury-glass silver-washed interior that reflects flickering candle light with an enchanting vintage starlight twinkle.',
    craftLineage:
      'Double-walled mercury silvering technique.',
    specifications: {
      Set: 'Pack of 4 Votives',
      Diameter: '3 inches each',
      Origin: 'Glass City Studio, Firozabad',
    },
    variants: [
      { id: 'v-fir-004-4pc', label: 'Set of 4 Votives', price: 599, mrp: 1100, inStock: true, sku: 'GLS-VOT-4PC' },
    ],
    colors: ['Antique Silver', 'Rose Gold', 'Champagne Gold'],
    reviews: [
      { id: 'r47', authorName: 'Rashmi Kapoor', city: 'Delhi', rating: 5, comment: 'Casts speckles of light across the dinner table. Very romantic.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'fir-005',
    name: 'Mouthblown Colored Glass Goblets for Fine Dining (Set of 2)',
    slug: 'mouthblown-colored-glass-goblets-set-of-2',
    makerId: 'suhagan_glass',
    cityId: 'firozabad',
    cityName: 'Firozabad',
    category: 'glassware',
    price: 799,
    mrp: 1450,
    rating: 4.7,
    reviewsCount: 38,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Heavy-stemmed diamond faceted drinking chalices, mouth-blown by veteran glass blowers in Firozabad industrial heart.',
    craftLineage:
      'Hand-attached glass stems and fire-polished rims.',
    specifications: {
      Capacity: '320 ml each',
      Set: '2 Handblown Goblets',
      Origin: 'Firozabad, UP',
    },
    variants: [
      { id: 'v-fir-005-pair', label: 'Set of 2 Goblets (320ml)', price: 799, mrp: 1450, inStock: true, sku: 'SHG-GBL-2PC' },
    ],
    colors: ['Forest Green Tint', 'Smoky Plum'],
    reviews: [
      { id: 'r48', authorName: 'Gaurav Jain', city: 'Mumbai', rating: 4.5, comment: 'Nice heavy foot, feels artisanal and pleasant in hand.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'fir-006',
    name: 'Firozabad Gold-Lined Glass Perfume Attar Bottle with Stopper',
    slug: 'firozabad-gold-lined-glass-perfume-attar-bottle',
    makerId: 'glass_city_studio',
    cityId: 'firozabad',
    cityName: 'Firozabad',
    category: 'glassware',
    price: 449,
    mrp: 799,
    rating: 4.9,
    reviewsCount: 27,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Delicate glass bottle with golden filigree line work and ground glass airtight applicator rod. Used for natural Indian attar perfumes or essential oils.',
    craftLineage:
      'Precision ground glass stopper fitting.',
    specifications: {
      Capacity: '100 ml',
      Finish: '24K Gold Line Hand Paint',
      Origin: 'Firozabad Glass Hub',
    },
    variants: [
      { id: 'v-fir-006-100', label: '100ml Bottle with Stopper', price: 449, mrp: 799, inStock: true, sku: 'GLS-BTL-100' },
    ],
    colors: ['Clear with Gold Filigree', 'Cobalt Blue with Gold'],
    reviews: [
      { id: 'r49', authorName: 'Zehra Fatima', city: 'Hyderabad', rating: 5, comment: 'Stopper is completely airtight, no attar evaporation.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'fir-007',
    name: 'Firozabad Optic Swirl Glass Tumblers (Set of 6)',
    slug: 'firozabad-optic-swirl-glass-tumblers-set-of-6',
    makerId: 'suhagan_glass',
    cityId: 'firozabad',
    cityName: 'Firozabad',
    category: 'glassware',
    price: 899,
    mrp: 1600,
    rating: 4.8,
    reviewsCount: 34,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Everyday durable mouthblown drinking glasses featuring helical optic swirls. Comfortable grip, lead-free composition.',
    craftLineage:
      'Twist optic mould blowing.',
    specifications: {
      Set: '6 Tumblers (300ml each)',
      Origin: 'Suhagan Glass, Firozabad',
    },
    variants: [
      { id: 'v-fir-007-6pc', label: 'Set of 6 Tumblers', price: 899, mrp: 1600, inStock: true, sku: 'SHG-TMB-6PC' },
    ],
    colors: ['Clear Crystal Optic', 'Amber Warm Tint'],
    reviews: [
      { id: 'r50', authorName: 'Harish M.', city: 'Delhi', rating: 5, comment: 'Sturdy thick bottom, great for everyday dining.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'fir-008',
    name: 'Firozabad Hanging Mosaic Glass Moroccan Style Lantern',
    slug: 'firozabad-hanging-mosaic-glass-lantern',
    makerId: 'glass_city_studio',
    cityId: 'firozabad',
    cityName: 'Firozabad',
    category: 'glassware',
    price: 1150,
    mrp: 2199,
    rating: 4.9,
    reviewsCount: 31,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Hand-assembled colored glass mosaic beads cemented over a handblown glass core. Emits kaleidoscope jewel tones across balconies and verandas.',
    craftLineage:
      'Mosaic bead inlay on blown glass.',
    specifications: {
      Height: '11 inches with brass hanging chain',
      Origin: 'Firozabad, UP',
    },
    variants: [
      { id: 'v-fir-008-std', label: '11 in Mosaic Lantern', price: 1150, mrp: 2199, inStock: true, sku: 'GLS-LNT-11' },
    ],
    colors: ['Jewel Tone Multi-color'],
    reviews: [
      { id: 'r51', authorName: 'Sunita P.', city: 'Pune', rating: 5, comment: 'Transformed our balcony with its evening kaleidoscope glow.', date: '1 month ago', verifiedPurchase: true },
    ],
  },

  // =========================================================================
  // VARANASI (Silk Sarees & Brocades) - 8 PRODUCTS
  // =========================================================================
  {
    id: 'var-001',
    name: 'Heirloom Banarasi Pure Katan Silk Saree with Zari Kadwa Boota',
    slug: 'heirloom-banarasi-pure-katan-silk-saree-kadwa-boota',
    makerId: 'banarasi_heritage',
    cityId: 'varanasi',
    cityName: 'Varanasi',
    category: 'sarees',
    price: 4999,
    mrp: 9500,
    rating: 5.0,
    reviewsCount: 168,
    isFeatured: true,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Woven on pit looms in Madanpura, Varanasi over 28 working days. Pure mulberry Katan silk with intricate silver and gold tested zari kadwa motifs that do not have loose hanging threads on the reverse.',
    craftLineage:
      'Pt. Deenanath Mishra pit loom heritage. Certified Silk Mark of India and Geographical Indication registered.',
    specifications: {
      Fabric: '100% Pure Mulberry Katan Silk',
      Zari: 'Tested Micro Zari Kadwa Weave (No floats)',
      Length: '5.5m Saree + 0.8m Unstitched Blouse Piece',
      Certification: 'Silk Mark of India & GI Tag Registered',
      Origin: 'Madanpura, Varanasi, UP',
    },
    variants: [
      { id: 'v-var-001-std', label: 'Standard 6.3m (with Blouse)', price: 4999, mrp: 9500, inStock: true, sku: 'BNR-KAT-RED' },
    ],
    colors: ['Sindoor Red & Gold', 'Royal Emerald & Silver', 'Midnight Purple'],
    reviews: [
      { id: 'r52', authorName: 'Dr. Aparna Sen', city: 'Kolkata', rating: 5, comment: 'Authentic Kadwa weave with zero back floats. Showrooms in Gariahat sell this for ₹15,000.', date: '1 week ago', verifiedPurchase: true },
      { id: 'r53', authorName: 'Smriti Venkat', city: 'Chennai', rating: 5, comment: 'Silk drape is fluid and rich. Direct from Deenanath ji with Silk Mark tag.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'var-002',
    name: 'Banarasi Handwoven Silk Brocade Dupatta with Meenakari Jaal',
    slug: 'banarasi-handwoven-silk-brocade-dupatta-meenakari',
    makerId: 'banarasi_heritage',
    cityId: 'varanasi',
    cityName: 'Varanasi',
    category: 'sarees',
    price: 1899,
    mrp: 3500,
    rating: 4.9,
    reviewsCount: 79,
    isFeatured: true,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Lustrous Banarasi georgette silk dupatta woven with multi-colored Meenakari floral creepers and heavy gold fringe palla.',
    craftLineage:
      'Pit loom jacquard brocade with multi-hued resham wefts.',
    specifications: {
      Dimensions: '2.5 meters x 36 inches',
      Fabric: 'Silk Georgette Brocade with Zari',
      Origin: 'Banarasi Heritage Looms, Varanasi',
    },
    variants: [
      { id: 'v-var-002-std', label: '2.5m Brocade Dupatta', price: 1899, mrp: 3500, inStock: true, sku: 'BNR-DUP-25M' },
    ],
    colors: ['Rani Pink', 'Turquoise Blue', 'Mustard Gold'],
    reviews: [
      { id: 'r54', authorName: 'Anindita Roy', city: 'Delhi', rating: 5, comment: 'Elevates a plain raw silk suit into wedding attire.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'var-003',
    name: 'Handloom Banarasi Tussar Silk Unstitched Suit Fabric (3 Pc)',
    slug: 'handloom-banarasi-tussar-silk-unstitched-suit-fabric',
    makerId: 'kashi_silk_guild',
    cityId: 'varanasi',
    cityName: 'Varanasi',
    category: 'sarees',
    price: 2499,
    mrp: 4600,
    rating: 4.8,
    reviewsCount: 54,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Rich textured organic Tussar silk Kurta fabric with woven Banarasi zari daman border, paired with plain silk bottom and brocade dupatta.',
    craftLineage:
      'Wild Tussar silk woven in Alaipura guild.',
    specifications: {
      Top: '2.5m Tussar Silk with Zari Daman',
      Bottom: '2.5m Shantoon Silk',
      Dupatta: '2.4m Woven Zari Silk',
      Origin: 'Alaipura, Varanasi, UP',
    },
    variants: [
      { id: 'v-var-003-3pc', label: '3-Piece Unstitched Material', price: 2499, mrp: 4600, inStock: true, sku: 'KSH-TSR-3PC' },
    ],
    colors: ['Olive Green & Copper', 'Beige & Antique Gold'],
    reviews: [
      { id: 'r55', authorName: 'Shalini N.', city: 'Chandigarh', rating: 5, comment: 'Raw tussar slub texture is genuine and breathes well.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'var-004',
    name: 'Varanasi Pure Kora Organza Silk Saree with Hand-Cut Work Border',
    slug: 'varanasi-pure-kora-organza-silk-saree-cutwork',
    makerId: 'banarasi_heritage',
    cityId: 'varanasi',
    cityName: 'Varanasi',
    category: 'sarees',
    price: 3299,
    mrp: 6200,
    rating: 4.9,
    reviewsCount: 62,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Featherlight crisp sheer organza silk saree hand-woven with matte silver zari and finished with scalloped artisanal cutwork edges.',
    craftLineage:
      'Madanpura fine organza silk weaving and manual cutwork.',
    specifications: {
      Fabric: '100% Pure Kora Organza Silk',
      Border: 'Scallop Cutwork with Hand Embroidery',
      Origin: 'Varanasi, UP',
    },
    variants: [
      { id: 'v-var-004-std', label: 'Standard 6.3m (with Blouse)', price: 3299, mrp: 6200, inStock: true, sku: 'BNR-ORG-SRE' },
    ],
    colors: ['Lilac Lavender', 'Powder Blue', 'Mint Sage'],
    reviews: [
      { id: 'r56', authorName: 'Vinita S.', city: 'Bengaluru', rating: 5, comment: 'Very modern pastel shade on authentic Banarasi organza.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'var-005',
    name: 'Banarasi Raw Silk Cushion Covers with Zari Paisley (Set of 2)',
    slug: 'banarasi-raw-silk-cushion-covers-zari-paisley',
    makerId: 'kashi_silk_guild',
    cityId: 'varanasi',
    cityName: 'Varanasi',
    category: 'sofa_covers',
    price: 699,
    mrp: 1350,
    rating: 4.8,
    reviewsCount: 41,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Woven on jacquard silk looms from raw silk slub yarns. Heavy golden zari paisley centerpiece with concealed zipper.',
    craftLineage:
      'Brocade loom remnants upcycled into home luxury.',
    specifications: {
      Dimensions: '16 x 16 inches (Set of 2)',
      Fabric: 'Raw Silk with Cotton Lining',
      Origin: 'Varanasi Silk Guild',
    },
    variants: [
      { id: 'v-var-005-set', label: 'Set of 2 (16 x 16 in)', price: 699, mrp: 1350, inStock: true, sku: 'KSH-CSH-2PC' },
    ],
    colors: ['Royal Indigo & Gold', 'Deep Crimson & Gold'],
    reviews: [
      { id: 'r57', authorName: 'Chitra M.', city: 'Delhi', rating: 5, comment: 'Lustrous raw silk texture, very festive.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'var-006',
    name: 'Handwoven Banarasi Silk Men’s Kurta Fabric (3 Meters)',
    slug: 'handwoven-banarasi-silk-mens-kurta-fabric',
    makerId: 'kashi_silk_guild',
    cityId: 'varanasi',
    cityName: 'Varanasi',
    category: 'sarees',
    price: 1599,
    mrp: 2999,
    rating: 4.7,
    reviewsCount: 35,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Matka silk and tussar blend fabric woven with subtle tone-on-tone zari threads. Ideal for groom and festive Indian kurtas.',
    craftLineage:
      'Handloom Matka silk weaving.',
    specifications: {
      Dimensions: '3 meters length x 44 inches width',
      Fabric: 'Matka Silk Blend',
      Origin: 'Varanasi, UP',
    },
    variants: [
      { id: 'v-var-006-3m', label: '3 Meter Fabric Cut', price: 1599, mrp: 2999, inStock: true, sku: 'KSH-KRT-3M' },
    ],
    colors: ['Ivory Gold', 'Tuscan Ochre'],
    reviews: [
      { id: 'r58', authorName: 'Mohit B.', city: 'Lucknow', rating: 5, comment: 'Tailored into a wedding kurta, received endless compliments.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'var-007',
    name: 'Varanasi Handloom Silk Stole with Zari Fringe Palla',
    slug: 'varanasi-handloom-silk-stole-zari-fringe',
    makerId: 'banarasi_heritage',
    cityId: 'varanasi',
    cityName: 'Varanasi',
    category: 'sarees',
    price: 999,
    mrp: 1850,
    rating: 4.9,
    reviewsCount: 48,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Versatile silk wrap for ethnic or modern styling. Handwoven with featherweight pure silk warp and delicate zari selvedge.',
    craftLineage:
      'Madanpura pit loom stole craft.',
    specifications: {
      Dimensions: '28 x 78 inches',
      Fabric: 'Pure Mulberry Silk',
      Origin: 'Varanasi, UP',
    },
    variants: [
      { id: 'v-var-007-std', label: '28 x 78 in Stole', price: 999, mrp: 1850, inStock: true, sku: 'BNR-STL-2878' },
    ],
    colors: ['Ruby Red', 'Peacock Teal', 'Midnight Black'],
    reviews: [
      { id: 'r59', authorName: 'Geeta P.', city: 'Pune', rating: 5, comment: 'Pure silk sheen, slides smoothly and drapes easily.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'var-008',
    name: 'Banarasi Antique Brocade Clutch Purse with Metal Clasp',
    slug: 'banarasi-antique-brocade-clutch-purse',
    makerId: 'kashi_silk_guild',
    cityId: 'varanasi',
    cityName: 'Varanasi',
    category: 'sarees',
    price: 799,
    mrp: 1499,
    rating: 4.8,
    reviewsCount: 22,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Handcrafted evening clutch fashioned from vintage Banarasi silk brocade with antique bronze kiss-lock clasp.',
    craftLineage:
      'Upcycled heirloom brocade accessory craft.',
    specifications: {
      Dimensions: '8 x 4.5 inches',
      Material: 'Silk Brocade with Metal Frame',
      Origin: 'Varanasi, UP',
    },
    variants: [
      { id: 'v-var-008-std', label: 'Standard Evening Clutch', price: 799, mrp: 1499, inStock: true, sku: 'KSH-CLC-8IN' },
    ],
    colors: ['Golden Brocade Red', 'Emerald Green Gold'],
    reviews: [
      { id: 'r60', authorName: 'Anu K.', city: 'Delhi', rating: 5, comment: 'Fits iPhone and lipstick easily, very regal.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },

  // =========================================================================
  // LUDHIANA (Woollens & Shawls) - 8 PRODUCTS
  // =========================================================================
  {
    id: 'lud-001',
    name: 'Pure Merino Wool Kashmiri-Feel Jacquard Wrap Shawl',
    slug: 'pure-merino-wool-kashmiri-feel-jacquard-shawl',
    makerId: 'malwa_woollens',
    cityId: 'ludhiana',
    cityName: 'Ludhiana',
    category: 'woollens',
    price: 1999,
    mrp: 3800,
    rating: 4.9,
    reviewsCount: 134,
    isFeatured: true,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Spun from 19-micron Australian virgin merino fleece and woven on Ludhiana heritage looms. Dense paisley sozni style jacquard border that delivers deep warmth with zero itchiness.',
    craftLineage:
      'Harpreet Singh Sodhi 19-micron merino spinning line.',
    specifications: {
      Composition: '100% Fine Combed Merino Wool',
      Dimensions: '40 x 80 inches (Full Shawl Size)',
      Weight: '290 grams featherwarm',
      Origin: 'Ludhiana, Punjab',
    },
    variants: [
      { id: 'v-lud-001-std', label: 'Full Shawl (40 x 80 in)', price: 1999, mrp: 3800, inStock: true, sku: 'MLW-SHW-4080' },
    ],
    colors: ['Parchment Cream & Maroon', 'Charcoal & Walnut'],
    reviews: [
      { id: 'r61', authorName: 'Harleen Dhillon', city: 'Chandigarh', rating: 5, comment: 'Soft like pashmina, zero coarseness. Pure virgin wool.', date: '1 week ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'lud-002',
    name: 'Ludhiana Hand-Knitted Cable Textured Pure Wool Cardigan',
    slug: 'ludhiana-hand-knitted-cable-textured-wool-cardigan',
    makerId: 'malwa_woollens',
    cityId: 'ludhiana',
    cityName: 'Ludhiana',
    category: 'woollens',
    price: 2199,
    mrp: 3999,
    rating: 4.8,
    reviewsCount: 67,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Chunky cable-knit cardigan crafted from soft spun virgin wool. Genuine horn buttons, ribbed collar, and deep cozy side pockets.',
    craftLineage:
      'Malwa Wool Craft knitwear division.',
    specifications: {
      Yarn: '100% Virgin Combed Wool',
      Closure: '5 Genuine Horn Buttons',
      Origin: 'Ludhiana Woolcraft, Punjab',
    },
    variants: [
      { id: 'v-lud-002-m', label: 'Medium (Chest 40 in)', price: 2199, mrp: 3999, inStock: true, sku: 'MLW-CRD-M' },
      { id: 'v-lud-002-l', label: 'Large (Chest 44 in)', price: 2199, mrp: 3999, inStock: true, sku: 'MLW-CRD-L' },
    ],
    colors: ['Oatmeal Fleck', 'Navy Heather', 'Forest Moss'],
    reviews: [
      { id: 'r62', authorName: 'Jaspreet S.', city: 'Jalandhar', rating: 5, comment: 'Warm, tailored fit. Horn buttons are solid.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'lud-003',
    name: 'Ludhiana Reversible Jacquard Woollen Throw Blanket (50x70 in)',
    slug: 'ludhiana-reversible-jacquard-woollen-throw-blanket',
    makerId: 'sutlej_knitwear',
    cityId: 'ludhiana',
    cityName: 'Ludhiana',
    category: 'woollens',
    price: 1699,
    mrp: 3100,
    rating: 4.7,
    reviewsCount: 55,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Warm Nordic snowflake motif woven on Ludhiana electronic jacquards using wool-cotton blend. Ideal for living rooms and reading chairs.',
    craftLineage:
      'Sutlej electronic jacquard weaving line.',
    specifications: {
      Dimensions: '50 x 70 inches',
      Fabric: '65% Lambswool, 35% Combed Cotton',
      Origin: 'Ludhiana, Punjab',
    },
    variants: [
      { id: 'v-lud-003-std', label: '50 x 70 in Throw', price: 1699, mrp: 3100, inStock: true, sku: 'STL-THW-5070' },
    ],
    colors: ['Crimson & Ecru', 'Navy & Sand'],
    reviews: [
      { id: 'r63', authorName: 'Pratibha N.', city: 'Delhi', rating: 4.5, comment: 'Charming Nordic motif, very warm on chilly winter evenings.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'lud-004',
    name: 'Ultra-Soft Cashmere Blend Winter Muffler Scarf',
    slug: 'ultra-soft-cashmere-blend-winter-muffler-scarf',
    makerId: 'sutlej_knitwear',
    cityId: 'ludhiana',
    cityName: 'Ludhiana',
    category: 'woollens',
    price: 799,
    mrp: 1499,
    rating: 4.8,
    reviewsCount: 88,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Silky soft handfeel, zero itchiness. Made with blended Himalayan cashmere and fine merino wool with hand-twisted tassels.',
    craftLineage:
      'Sutlej fine knitwear.',
    specifications: {
      Dimensions: '12 x 72 inches',
      Composition: '30% Himalayan Cashmere, 70% Merino Wool',
      Origin: 'Ludhiana, Punjab',
    },
    variants: [
      { id: 'v-lud-004-std', label: '12 x 72 in Scarf', price: 799, mrp: 1499, inStock: true, sku: 'STL-MCF-1272' },
    ],
    colors: ['Camel Beige', 'Charcoal Melange', 'Wine Burgundy'],
    reviews: [
      { id: 'r64', authorName: 'Ajitabh Sen', city: 'Shimla', rating: 5, comment: 'Zero itch around the neck, truly soft cashmere feel.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'lud-005',
    name: 'Ludhiana Asymmetrical Woollen Cape Poncho with Faux Fur Collar',
    slug: 'ludhiana-asymmetrical-woollen-cape-poncho',
    makerId: 'malwa_woollens',
    cityId: 'ludhiana',
    cityName: 'Ludhiana',
    category: 'woollens',
    price: 1849,
    mrp: 3499,
    rating: 4.9,
    reviewsCount: 49,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Flowing asymmetrical silhouette poncho knitted from fine combed wool. Detachable vegan fur neck trim for evening celebrations.',
    craftLineage:
      'Malwa luxury knitwear.',
    specifications: {
      Fit: 'Free Size (Comfortably fits S to XXL)',
      Composition: '80% Lambswool Blend',
      Origin: 'Ludhiana, Punjab',
    },
    variants: [
      { id: 'v-lud-005-fs', label: 'Free Size Poncho', price: 1849, mrp: 3499, inStock: true, sku: 'MLW-PON-FS' },
    ],
    colors: ['Classic Jet Black', 'Toffee Brown', 'Midnight Maroon'],
    reviews: [
      { id: 'r65', authorName: 'Bani Chadha', city: 'Amritsar', rating: 5, comment: 'Extremely chic over kurtas or western jeans. Warm and lightweight.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'lud-006',
    name: 'Heavy-Gauge Woollen Thermal Cushion Socks (Pack of 3 Pairs)',
    slug: 'heavy-gauge-woollen-thermal-cushion-socks-pack-of-3',
    makerId: 'sutlej_knitwear',
    cityId: 'ludhiana',
    cityName: 'Ludhiana',
    category: 'woollens',
    price: 499,
    mrp: 899,
    rating: 4.8,
    reviewsCount: 110,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1582966772680-860e372bb558?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Cushioned terry loop sole for maximum warmth in sub-zero climates. Reinforced heel and toe with seamless toe closure.',
    craftLineage:
      'Automatic circular knitting machines in Ludhiana.',
    specifications: {
      Composition: '75% Combed Wool, 20% Nylon, 5% Spandex',
      Pack: '3 Pairs Assorted',
      Origin: 'Ludhiana, Punjab',
    },
    variants: [
      { id: 'v-lud-006-3pc', label: 'Pack of 3 Pairs', price: 499, mrp: 899, inStock: true, sku: 'STL-SCK-3PC' },
    ],
    colors: ['Earthy Trio (Brown, Grey, Olive)'],
    reviews: [
      { id: 'r66', authorName: 'Praveen T.', city: 'Manali', rating: 5, comment: 'Kept my feet thoroughly warm on mountain treks.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'lud-007',
    name: 'Ludhiana Lambswool Ribbed Fisherman Beanie Cap',
    slug: 'ludhiana-lambswool-ribbed-fisherman-beanie',
    makerId: 'sutlej_knitwear',
    cityId: 'ludhiana',
    cityName: 'Ludhiana',
    category: 'woollens',
    price: 399,
    mrp: 750,
    rating: 4.8,
    reviewsCount: 52,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Dense 2x2 rib-knit cuff beanie made with pure combed lambswool. Snug comfortable fit, resists wind penetration.',
    craftLineage:
      'Sutlej knit accessories.',
    specifications: {
      Material: '100% Combed Lambswool',
      Origin: 'Ludhiana, Punjab',
    },
    variants: [
      { id: 'v-lud-007-fs', label: 'One Size Free Fit', price: 399, mrp: 750, inStock: true, sku: 'STL-CAP-FS' },
    ],
    colors: ['Charcoal Grey', 'Navy Blue', 'Mustard Olive'],
    reviews: [
      { id: 'r67', authorName: 'Amit S.', city: 'Delhi', rating: 5, comment: 'Stretches nicely without losing its shape.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'lud-008',
    name: 'Ludhiana Pure Wool Textured V-Neck Sleeveless Sweater Vest',
    slug: 'ludhiana-pure-wool-v-neck-sleeveless-sweater-vest',
    makerId: 'malwa_woollens',
    cityId: 'ludhiana',
    cityName: 'Ludhiana',
    category: 'woollens',
    price: 1299,
    mrp: 2399,
    rating: 4.7,
    reviewsCount: 39,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Classic formal sleeveless sweater vest knitted from 2-ply pure merino wool. Smooth layer under suit jackets or formal shirts.',
    craftLineage:
      'Malwa formal knitwear division.',
    specifications: {
      Yarn: '100% Pure Combed Wool',
      Origin: 'Ludhiana, Punjab',
    },
    variants: [
      { id: 'v-lud-008-m', label: 'Medium (Chest 40 in)', price: 1299, mrp: 2399, inStock: true, sku: 'MLW-VST-M' },
      { id: 'v-lud-008-l', label: 'Large (Chest 44 in)', price: 1299, mrp: 2399, inStock: true, sku: 'MLW-VST-L' },
    ],
    colors: ['Slate Grey', 'Classic Navy'],
    reviews: [
      { id: 'r68', authorName: 'Rajesh G.', city: 'Chandigarh', rating: 4.5, comment: 'Great for office wear during autumn and winter.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },

  // =========================================================================
  // KANPUR (Leather Goods) - 8 PRODUCTS
  // =========================================================================
  {
    id: 'kan-001',
    name: 'Handcrafted Full-Grain Buffalo Leather Weekender Duffle Bag',
    slug: 'handcrafted-full-grain-leather-weekender-duffle-bag',
    makerId: 'ganges_leather',
    cityId: 'kanpur',
    cityName: 'Kanpur',
    category: 'leather',
    price: 3499,
    mrp: 6999,
    rating: 4.9,
    reviewsCount: 94,
    isFeatured: true,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Vegetable-tanned full-grain thick buffalo hide that develops a rich vintage patina over years. Solid brass hardware, YKK heavy brass zips, and reinforced riveted handles.',
    craftLineage:
      'Tariq Ahmad Jajmau tannery workshop. Hand-stitched with bonded nylon thread.',
    specifications: {
      Leather: '100% Vegetable-Tanned Full-Grain Buffalo Hide',
      Dimensions: '21 x 11 x 10 inches (Airline Cabin Approved)',
      Hardware: 'Solid Antiqued Cast Brass',
      Origin: 'Kanpur Leather Hub, UP',
    },
    variants: [
      { id: 'v-kan-001-std', label: '21 in Cabin Duffle (42 L)', price: 3499, mrp: 6999, inStock: true, sku: 'GNG-DFL-21' },
    ],
    colors: ['Vintage Cognac Tan', 'Dark Walnut Brown', 'Raven Black'],
    reviews: [
      { id: 'r69', authorName: 'Major Alok Roy', city: 'Delhi', rating: 5, comment: 'Thick, rugged leather that will easily last twenty years. Hardware is solid brass.', date: '1 week ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'kan-002',
    name: 'Kanpur Classic Vegetable-Tanned Bifold Leather Wallet with RFID',
    slug: 'kanpur-vegetable-tanned-bifold-leather-wallet',
    makerId: 'ganges_leather',
    cityId: 'kanpur',
    cityName: 'Kanpur',
    category: 'leather',
    price: 799,
    mrp: 1499,
    rating: 4.8,
    reviewsCount: 140,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Slimline pocket profile with 8 card slots, 2 currency compartments, and RFID blocking security lining. Hand-burnished wax edges.',
    craftLineage:
      'Hand-skived edges and beeswax edge polishing.',
    specifications: {
      Material: 'Full-Grain Oiled Leather',
      Security: 'Certified RFID Blocking mesh',
      Origin: 'Kanpur, UP',
    },
    variants: [
      { id: 'v-kan-002-std', label: 'Standard Bifold (4.5 x 3.5 in)', price: 799, mrp: 1499, inStock: true, sku: 'GNG-WLT-STD' },
    ],
    colors: ['Hunter Tan', 'Mocha Brown'],
    reviews: [
      { id: 'r70', authorName: 'Siddharth Jain', city: 'Bengaluru', rating: 5, comment: 'Slim enough for front pocket, rich genuine leather aroma.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'kan-003',
    name: 'Kanpur Solid Full-Grain Harness Leather Belt with Brass Buckle',
    slug: 'kanpur-solid-full-grain-harness-leather-belt',
    makerId: 'ganges_leather',
    cityId: 'kanpur',
    cityName: 'Kanpur',
    category: 'leather',
    price: 699,
    mrp: 1299,
    rating: 4.8,
    reviewsCount: 76,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Single-cut 3.8mm thick unbonded full-grain harness leather. Never splits or cracks like bonded faux leathers.',
    craftLineage:
      'Single thick hide strip cut with solid brass roller buckle.',
    specifications: {
      Width: '38 mm (1.5 in standard jean width)',
      Thickness: '3.8 mm solid leather',
      Origin: 'Kanpur, UP',
    },
    variants: [
      { id: 'v-kan-003-34', label: 'Waist 34 in', price: 699, mrp: 1299, inStock: true, sku: 'GNG-BLT-34' },
      { id: 'v-kan-003-36', label: 'Waist 36 in', price: 699, mrp: 1299, inStock: true, sku: 'GNG-BLT-36' },
      { id: 'v-kan-003-38', label: 'Waist 38 in', price: 699, mrp: 1299, inStock: true, sku: 'GNG-BLT-38' },
    ],
    colors: ['Antique Tan', 'Dark Coffee', 'Matte Black'],
    reviews: [
      { id: 'r71', authorName: 'Rahul Verma', city: 'Lucknow', rating: 5, comment: 'One solid piece of leather. It will easily last 10 years without peeling.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'kan-004',
    name: 'Kanpur Handcrafted Messenger Laptop Bag (15.6 inch)',
    slug: 'kanpur-handcrafted-messenger-laptop-bag',
    makerId: 'ganges_leather',
    cityId: 'kanpur',
    cityName: 'Kanpur',
    category: 'leather',
    price: 2899,
    mrp: 5499,
    rating: 4.9,
    reviewsCount: 58,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Padded high-density sleeve for up to 15.6 in laptops. Organiser pockets for charger, pens, and notebook, with detachable leather shoulder strap.',
    craftLineage:
      'Vegetable-tanned buffalo hide with padded velvet laptop compartment.',
    specifications: {
      Fits: 'Laptops up to 15.6 inches screen',
      Dimensions: '16 x 12 x 3.5 inches',
      Origin: 'Ganges Leather, Kanpur',
    },
    variants: [
      { id: 'v-kan-004-std', label: '15.6 in Messenger', price: 2899, mrp: 5499, inStock: true, sku: 'GNG-MSG-156' },
    ],
    colors: ['Distressed Tan', 'Espresso Brown'],
    reviews: [
      { id: 'r72', authorName: 'Varun T.', city: 'Gurugram', rating: 5, comment: 'Professional executive look. Leather feels luxurious.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'kan-005',
    name: 'Kanpur Handmade Full Leather Kolhapuri Style Mojari Jutti',
    slug: 'kanpur-handmade-leather-kolhapuri-mojari-jutti',
    makerId: 'ganges_leather',
    cityId: 'kanpur',
    cityName: 'Kanpur',
    category: 'leather',
    price: 1299,
    mrp: 2399,
    rating: 4.7,
    reviewsCount: 42,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Hand-braided leather cord upper with cushioned genuine leather footbed. Natural veg-tanned sole that molds to your feet with wear.',
    craftLineage:
      'Kanpur master cobbler traditional footwear.',
    specifications: {
      Upper: '100% Genuine Full-Grain Leather',
      Sole: 'Buff Leather Sole with Rubber Heel Cap',
      Origin: 'Kanpur, UP',
    },
    variants: [
      { id: 'v-kan-005-uk8', label: 'Size UK 8', price: 1299, mrp: 2399, inStock: true, sku: 'GNG-JUT-UK8' },
      { id: 'v-kan-005-uk9', label: 'Size UK 9', price: 1299, mrp: 2399, inStock: true, sku: 'GNG-JUT-UK9' },
      { id: 'v-kan-005-uk10', label: 'Size UK 10', price: 1299, mrp: 2399, inStock: true, sku: 'GNG-JUT-UK10' },
    ],
    colors: ['Natural Raw Tan', 'Dark Mustard'],
    reviews: [
      { id: 'r73', authorName: 'Sanjay P.', city: 'Pune', rating: 4.5, comment: 'Broke in after two days, very comfortable footbed.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'kan-006',
    name: 'Full-Grain Leather Large Desk Writing Pad & Mouse Mat',
    slug: 'full-grain-leather-large-desk-writing-pad',
    makerId: 'ganges_leather',
    cityId: 'kanpur',
    cityName: 'Kanpur',
    category: 'leather',
    price: 999,
    mrp: 1899,
    rating: 4.8,
    reviewsCount: 37,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Smooth pull-up leather writing surface with non-slip suede bottom. Elevates home work desks with timeless leather warmth.',
    craftLineage:
      'Edge-stitched full hide desk accessory.',
    specifications: {
      Dimensions: '31.5 x 15.7 inches (80 x 40 cm)',
      Waterproof: 'Wax-treated surface protects from coffee spills',
      Origin: 'Kanpur, UP',
    },
    variants: [
      { id: 'v-kan-006-std', label: 'Extra Large Desk Mat (80x40 cm)', price: 999, mrp: 1899, inStock: true, sku: 'GNG-MAT-8040' },
    ],
    colors: ['Vintage Cognac', 'Midnight Black'],
    reviews: [
      { id: 'r74', authorName: 'Devrat B.', city: 'Bengaluru', rating: 5, comment: 'Mouse glides effortlessly on it, makes my Mac desk look executive.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'kan-007',
    name: 'Kanpur Full-Grain Leather Key Organiser Pouch with Brass Snap',
    slug: 'kanpur-leather-key-organiser-pouch',
    makerId: 'ganges_leather',
    cityId: 'kanpur',
    cityName: 'Kanpur',
    category: 'leather',
    price: 349,
    mrp: 650,
    rating: 4.8,
    reviewsCount: 46,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Wrap pouch with 6 internal brass key hooks. Prevents house and car keys from scratching phone screens in your pockets.',
    craftLineage:
      'Single fold leather with brass snap button.',
    specifications: {
      Material: '100% Buffalo Hide',
      Capacity: '6 Keys + Mini Card Slot',
      Origin: 'Kanpur, UP',
    },
    variants: [
      { id: 'v-kan-007-std', label: 'Standard 6-Key Pouch', price: 349, mrp: 650, inStock: true, sku: 'GNG-KEY-6PC' },
    ],
    colors: ['Tan', 'Dark Brown'],
    reviews: [
      { id: 'r75', authorName: 'Anil K.', city: 'Delhi', rating: 5, comment: 'Clever design, no more jingling keys.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'kan-008',
    name: 'Kanpur Vegetable-Tanned Leather Journal Cover with Refillable Pad',
    slug: 'kanpur-vegetable-tanned-leather-journal-cover',
    makerId: 'ganges_leather',
    cityId: 'kanpur',
    cityName: 'Kanpur',
    category: 'leather',
    price: 849,
    mrp: 1550,
    rating: 4.9,
    reviewsCount: 33,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'A5 size leather notebook cover with bookmark strap and pen loop. Includes unruled recycled handmade cotton paper insert.',
    craftLineage:
      'Hand-stitched leather stationery.',
    specifications: {
      Size: 'Fits A5 standard notebooks',
      Origin: 'Kanpur Leather Hub',
    },
    variants: [
      { id: 'v-kan-008-a5', label: 'A5 Journal with Insert', price: 849, mrp: 1550, inStock: true, sku: 'GNG-JRN-A5' },
    ],
    colors: ['Rustic Tan', 'Dark Walnut'],
    reviews: [
      { id: 'r76', authorName: 'Kriti N.', city: 'Jaipur', rating: 5, comment: 'High quality leather that smells authentic and feels pleasant to hold.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },

  // =========================================================================
  // SAHARANPUR (Carved Wooden Furniture & Decor) - 8 PRODUCTS
  // =========================================================================
  {
    id: 'sah-001',
    name: 'Hand-Carved Sheesham Wood 3-Panel Folding Room Divider Screen',
    slug: 'hand-carved-sheesham-wood-3-panel-room-divider-screen',
    makerId: 'sheesham_studio',
    cityId: 'saharanpur',
    cityName: 'Saharanpur',
    category: 'wooden_decor',
    price: 3899,
    mrp: 7500,
    rating: 4.9,
    reviewsCount: 71,
    isFeatured: true,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Intricately chiseled floral jali fretwork panels crafted from seasoned Indian Rosewood (Sheesham). Beautiful natural wood grain, folds flat for easy relocation.',
    craftLineage:
      'Master Irfan Malik pierced jali carving workshop in Saharanpur.',
    specifications: {
      Wood: '100% Seasoned Sheesham Wood (Indian Rosewood)',
      Dimensions: '72 in Height x 60 in Width open (3 panels)',
      Finish: 'Hand-waxed Walnut Polish',
      Origin: 'Saharanpur Woodcrafts Hub, UP',
    },
    variants: [
      { id: 'v-sah-001-3p', label: '3-Panel Screen (72 x 60 in)', price: 3899, mrp: 7500, inStock: true, sku: 'SHS-SCR-3PN' },
    ],
    colors: ['Natural Walnut Polish', 'Teak Honey Finish'],
    reviews: [
      { id: 'r77', authorName: 'Dr. Vivek Saxena', city: 'Delhi', rating: 5, comment: 'Solid seasoned hardwood, zero chemical odor. Jali fretwork is breathtaking.', date: '1 week ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'sah-002',
    name: 'Saharanpur Brass Wire Inlaid Sheesham Wood Spice Box (Masala Dani)',
    slug: 'saharanpur-brass-inlaid-sheesham-wood-spice-box',
    makerId: 'sheesham_studio',
    cityId: 'saharanpur',
    cityName: 'Saharanpur',
    category: 'wooden_decor',
    price: 899,
    mrp: 1699,
    rating: 4.9,
    reviewsCount: 162,
    isFeatured: true,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1590736969955-71cc94801759?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Traditional 9-compartment wooden masala box with a glass lid and hand-hammered fine brass wire inlay on the rim. Includes wooden mini spoon.',
    craftLineage:
      'Brass wire inlay (Tarkashi) technique into hardwood channels.',
    specifications: {
      Dimensions: '8 x 8 x 2.5 inches',
      Features: '9 Removable Wooden Cups + 1 Hand-Carved Spoon',
      Origin: 'Saharanpur, UP',
    },
    variants: [
      { id: 'v-sah-002-std', label: '9-Compartment Box + Spoon', price: 899, mrp: 1699, inStock: true, sku: 'SHS-MSL-9BX' },
    ],
    colors: ['Warm Sheesham Honey'],
    reviews: [
      { id: 'r78', authorName: 'Manjula Rao', city: 'Bengaluru', rating: 5, comment: 'Spices stay completely fresh and the brass inlay is seamless to touch.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'sah-003',
    name: 'Handcrafted Sheesham Wood Serving Tray with Brass Handles (Set of 2)',
    slug: 'handcrafted-sheesham-wood-serving-tray-brass-handles',
    makerId: 'sheesham_studio',
    cityId: 'saharanpur',
    cityName: 'Saharanpur',
    category: 'wooden_decor',
    price: 999,
    mrp: 1899,
    rating: 4.8,
    reviewsCount: 54,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Solid hardwood trays with carved raised rims and antiqued cast brass side handles. Water-resistant food-safe lacquer finish.',
    craftLineage:
      'Solid block joinery with sand-cast brass handles.',
    specifications: {
      Set: '1 Large (14x10 in) + 1 Medium (12x8 in)',
      Material: 'Solid Sheesham Wood',
      Origin: 'Saharanpur, UP',
    },
    variants: [
      { id: 'v-sah-003-set', label: 'Set of 2 Trays (Large + Medium)', price: 999, mrp: 1899, inStock: true, sku: 'SHS-TRY-2PC' },
    ],
    colors: ['Natural Sheesham Grain'],
    reviews: [
      { id: 'r79', authorName: 'Sunita Gill', city: 'Chandigarh', rating: 5, comment: 'Substantial wood weight, cleans easily with a damp cloth.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'sah-004',
    name: 'Carved Jali Wooden Table Lamp with Warm Ambient Glow',
    slug: 'carved-jali-wooden-table-lamp',
    makerId: 'sheesham_studio',
    cityId: 'saharanpur',
    cityName: 'Saharanpur',
    category: 'wooden_decor',
    price: 1199,
    mrp: 2200,
    rating: 4.7,
    reviewsCount: 46,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Porous geometric jali cutouts project mesmerizing shadows across walls. Fitted with standard E27 brass bulb holder and 2-meter cord.',
    craftLineage:
      'Four-sided open fretwork carving.',
    specifications: {
      Dimensions: '11 in Height x 5 in Square Base',
      Fitting: 'Standard E27 Bulb Holder & Inline Switch',
      Origin: 'Saharanpur, UP',
    },
    variants: [
      { id: 'v-sah-004-std', label: '11 in Table Lamp', price: 1199, mrp: 2200, inStock: true, sku: 'SHS-LMP-11IN' },
    ],
    colors: ['Antique Walnut Polish'],
    reviews: [
      { id: 'r80', authorName: 'Harsh Vardhan', city: 'Noida', rating: 5, comment: 'The shadow projections in a dark room create a temple sanctuary mood.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'sah-005',
    name: 'Antique Hand-Carved Sheesham Wood Book Stand (Rehal)',
    slug: 'antique-hand-carved-sheesham-wood-book-stand-rehal',
    makerId: 'sheesham_studio',
    cityId: 'saharanpur',
    cityName: 'Saharanpur',
    category: 'wooden_decor',
    price: 549,
    mrp: 999,
    rating: 4.9,
    reviewsCount: 88,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Carved from a single interlocking piece of Sheesham wood without any metal hinges. Designed for reading scripture or heavy hardcover books comfortably.',
    craftLineage:
      'Single-piece interlocking wood carving (Zero nails).',
    specifications: {
      Dimensions: '12 x 6 inches when folded',
      SingleCut: 'Single Wood Cut (No metal hinges)',
      Origin: 'Saharanpur, UP',
    },
    variants: [
      { id: 'v-sah-005-std', label: '12 in Interlocking Stand', price: 549, mrp: 999, inStock: true, sku: 'SHS-RHL-12IN' },
    ],
    colors: ['Natural Wood Polish'],
    reviews: [
      { id: 'r81', authorName: 'Usha Raman', city: 'Madurai', rating: 5, comment: 'Clever single-cut interlocking design. Sturdy for our Bhagavad Gita.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'sah-006',
    name: 'Hand-Carved Wooden Coaster Set with Miniature Bullock Cart',
    slug: 'hand-carved-wooden-coaster-set-bullock-cart',
    makerId: 'sheesham_studio',
    cityId: 'saharanpur',
    cityName: 'Saharanpur',
    category: 'wooden_decor',
    price: 449,
    mrp: 799,
    rating: 4.8,
    reviewsCount: 65,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1590736969955-71cc94801759?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Set of 6 carved wooden coasters seated in a charming miniature cart holder with rotating wooden wheels.',
    craftLineage:
      'Miniature wooden lathe work and floral carving.',
    specifications: {
      Set: '6 Coasters + 1 Bullock Cart Holder',
      CoasterSize: '3.5 in Diameter',
      Origin: 'Saharanpur, UP',
    },
    variants: [
      { id: 'v-sah-006-set', label: 'Set of 6 with Cart', price: 449, mrp: 799, inStock: true, sku: 'SHS-CRT-6PC' },
    ],
    colors: ['Warm Teak Polish'],
    reviews: [
      { id: 'r82', authorName: 'Anand T.', city: 'Chennai', rating: 5, comment: 'Charming conversation piece on our coffee table.', date: '2 weeks ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'sah-007',
    name: 'Saharanpur Brass Inlaid Sheesham Wood Keepsake Jewellery Box',
    slug: 'saharanpur-brass-inlaid-sheesham-keepsake-box',
    makerId: 'sheesham_studio',
    cityId: 'saharanpur',
    cityName: 'Saharanpur',
    category: 'wooden_decor',
    price: 749,
    mrp: 1399,
    rating: 4.9,
    reviewsCount: 38,
    isFeatured: false,
    isNewArrival: true,
    images: [
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Velvet lined heirloom trinket box with intricate brass floral wire Tarkashi inlay on the lid and antiqued brass latch.',
    craftLineage:
      'Tarkashi brass inlay on seasoned wood.',
    specifications: {
      Dimensions: '7 x 5 x 2.5 inches',
      Interior: 'Red Velvet Lined',
      Origin: 'Saharanpur, UP',
    },
    variants: [
      { id: 'v-sah-007-std', label: '7x5 in Box', price: 749, mrp: 1399, inStock: true, sku: 'SHS-BX-75' },
    ],
    colors: ['Rich Sheesham Brown'],
    reviews: [
      { id: 'r83', authorName: 'Nisha B.', city: 'Delhi', rating: 5, comment: 'Very fine brass inlay work, keeps silver rings safe.', date: '1 month ago', verifiedPurchase: true },
    ],
  },
  {
    id: 'sah-008',
    name: 'Hand-Carved Floral Sheesham Wood Wall Bracket Shelf (Pair)',
    slug: 'hand-carved-floral-sheesham-wood-wall-bracket-shelf',
    makerId: 'sheesham_studio',
    cityId: 'saharanpur',
    cityName: 'Saharanpur',
    category: 'wooden_decor',
    price: 899,
    mrp: 1650,
    rating: 4.8,
    reviewsCount: 29,
    isFeatured: false,
    isNewArrival: false,
    images: [
      'https://images.unsplash.com/photo-1590736969955-71cc94801759?auto=format&fit=crop&w=1000&q=80',
    ],
    description:
      'Pair of carved corbel wall shelves for displaying brass diyas, idols, or small indoor planters. Sturdy keyhole mounting slots on reverse.',
    craftLineage:
      'Relief floral carving on seasoned Sheesham block.',
    specifications: {
      Dimensions: '8 in Height x 6 in Width each (Pair of 2)',
      Mounting: 'Concealed keyhole slots',
      Origin: 'Saharanpur, UP',
    },
    variants: [
      { id: 'v-sah-008-pair', label: 'Pair of 2 Wall Brackets', price: 899, mrp: 1650, inStock: true, sku: 'SHS-BKT-2PC' },
    ],
    colors: ['Warm Walnut Polish'],
    reviews: [
      { id: 'r84', authorName: 'Ravi Pillai', city: 'Kochi', rating: 5, comment: 'Mounted in our puja room for brass lamps. Holds weight securely.', date: '3 weeks ago', verifiedPurchase: true },
    ],
  },
];
