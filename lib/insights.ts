export const insightCategories = [
  { slug: 'ingredients-formulation', label: 'Ingredients & Formulation', description: 'Formula design, active ingredients, textures, stability and product performance.', heroImage: '/images/insights/heroes/ingredients-formulation.webp' },
  { slug: 'oem-odm-knowledge', label: 'OEM/ODM Knowledge', description: 'Sampling, MOQ, production planning, quality control and supply chain execution.', heroImage: '/images/insights/heroes/oem-odm-knowledge.webp' },
  { slug: 'packaging-customization', label: 'Packaging & Customization', description: 'Packaging formats, materials, decoration, labels and practical customization routes.', heroImage: '/images/insights/heroes/packaging-customization.webp' },
  { slug: 'regulatory-compliance', label: 'Regulatory & Compliance', description: 'Target-market requirements, claims, testing, certification and product documentation.', heroImage: '/images/insights/heroes/regulatory-compliance.webp' },
  { slug: 'market-insights', label: 'Market Insights', description: 'Consumer needs, category trends and commercial opportunities for beauty brands.', heroImage: '/images/insights/heroes/market-insights.webp' }
] as const;

export type InsightCategory = (typeof insightCategories)[number];

export const insights = [
  {
    slug: 'custom-kids-sheet-mask-manufacturer',
    category: 'OEM/ODM Knowledge',
    categorySlug: 'oem-odm-knowledge',
    title: 'How to Create a Kids’ Sheet Mask Brand: From Gentle Formulation to Custom Cartoon Designs',
    excerpt: 'Develop private label kids sheet masks with custom cartoon prints, shaped sheets, ingredient stories and OEM/ODM packaging. Reference MOQ: 20,000 sheets; RMB 5–8 per five-sheet box.',
    readTime: '6 min read',
    published: 'December 10, 2026',
    image: '/images/insights/custom-kids-sheet-mask/custom-kids-sheet-mask-collection.webp'
  },
  {
    slug: '577-vs-niacinamide-skin-brightening',
    category: 'Ingredients & Formulation',
    categorySlug: 'ingredients-formulation',
    title: '577 vs Niacinamide: How to Develop Effective Skin Brightening and Dark Spot Correcting Products',
    excerpt: 'Compare 577 (4-Butylresorcinol) and niacinamide for dark spot correction, skin brightening, formula stability and private label skincare development.',
    readTime: '8 min read',
    published: 'December 8, 2026',
    image: '/images/insights/future-of-beauty-innovation/science-driven-cosmetic-product-innovation.webp'
  },
  {
    slug: 'future-of-beauty-innovation',
    category: 'Market Insights',
    categorySlug: 'market-insights',
    title: 'The Next Decade of Beauty: From Ingredient Marketing to Science-Driven Product Innovation',
    excerpt: 'Explore five emerging beauty development opportunities and how OEM/ODM brands can turn active ingredients, formulation science and measurable performance into differentiated products.',
    readTime: '7 min read',
    published: 'December 7, 2026',
    image: '/images/insights/future-of-beauty-innovation/science-driven-cosmetic-product-innovation.webp'
  },
  {
    slug: 'innovative-serum-textures-private-label-skincare',
    category: 'Ingredients & Formulation',
    categorySlug: 'ingredients-formulation',
    title: 'Beyond Active Ingredients: Four Innovative Serum Textures for Skincare Brands',
    excerpt: 'Explore pearl-bead serums, PDRN-inspired ampoules, bi-phase oil serums and dual-layer cream serums, with practical OEM/ODM development and sampling advice.',
    readTime: '6 min read',
    published: 'December 7, 2026',
    image: '/images/insights/serum-texture-innovation/serum-innovation-collection.png'
  },
  {
    slug: 'facial-cleansing-bars-soap-syndet-five-day-sample-test',
    category: 'Ingredients & Formulation',
    categorySlug: 'ingredients-formulation',
    title: 'How to Choose a Facial Cleansing Bar and Test the First Samples',
    excerpt: 'Compare traditional soap, syndet and combination facial cleansing bars, then follow a five-day sample test for lather, after-feel and wear.',
    readTime: '4 min read',
    published: 'November 30, 2026',
    image: '/images/insights/facial-cleansing-bars/01-facial-cleansing-bars.webp'
  },
  {
    slug: 'private-label-body-mist-cost-saudi-arabia',
    category: 'OEM/ODM Knowledge',
    categorySlug: 'oem-odm-knowledge',
    title: 'How Much Does It Cost to Launch a Private Label Body Mist in Saudi Arabia?',
    excerpt: 'A first-order budget for 500 bottles, how to choose a scent and spray pump, and who handles Saudi cosmetic notification.',
    readTime: '2 min read',
    published: 'November 30, 2026',
    image: '/images/insights/saudi-body-mist/amber-spray-card.webp'
  },
  {
    slug: 'private-label-lip-balm-for-sensitive-lips',
    category: 'Ingredients & Formulation',
    categorySlug: 'ingredients-formulation',
    title: 'How to Develop a Private Label Lip Balm for Sensitive Lips',
    excerpt: 'Develop a private label lip balm for sensitive lips. Explore fragrance-free formula options, packaging, sample evaluation and a 5,000-unit MOQ.',
    readTime: '3 min read',
    published: 'November 30, 2026',
    image: '/images/insights/heroes/ingredients-formulation.webp'
  },
  {
    "slug": "global-anti-aging-skincare-market-2026",
    "category": "Market Insights",
    "categorySlug": "market-insights",
    "title": "The Global Anti-Aging Skincare Market in 2026: From Anti-Wrinkle Products to Skin Longevity",
    "excerpt": "Explore the 2026 global anti-aging market, regional opportunities, emerging actives and a practical OEM/ODM strategy for building a skin-longevity product line.",
    "readTime": "10 min read",
    "published": "November 27, 2026",
    "image": "/images/insights/heroes/market-insights.webp"
  },
  {
    slug: 'beauty-device-companion-skincare',
    category: 'Ingredients & Formulation',
    categorySlug: 'ingredients-formulation',
    title: 'Why Beauty Devices Need Companion Skincare, Not Just a Single Gel',
    excerpt: 'A device brand can build a clearer routine, stronger repeat purchase and more complete aftercare by designing products around the full usage journey.',
    readTime: '7 min read',
    published: 'October 19, 2026',
    image: '/images/site/insight-featured-1.webp'
  },
  {
    slug: 'fragrance-body-care-collection',
    category: 'Packaging & Customization',
    categorySlug: 'packaging-customization',
    title: 'How to Build a Fragrance Body Care Collection Around Scent Scenarios',
    excerpt: 'Instead of launching unrelated body products, connect body mist, lotion, scrub and hair mist through one scent story and one consumer occasion.',
    readTime: '6 min read',
    published: 'October 13, 2026',
    image: '/images/site/insight-featured-2.webp'
  },
  {
    slug: 'scenario-based-personal-care',
    category: 'Market Insights',
    categorySlug: 'market-insights',
    title: 'From Generic Benefits to Scenario-Based Personal Care',
    excerpt: 'Products become easier to sell when the brand can explain who they are for, when they are used and how the routine fits daily life.',
    readTime: '8 min read',
    published: 'October 8, 2026',
    image: '/images/site/insight-featured-3.webp'
  },
  {
    slug: 'evaluate-cosmetic-oem-odm-partner',
    category: 'OEM/ODM Knowledge',
    categorySlug: 'oem-odm-knowledge',
    title: 'How to Evaluate an OEM/ODM Manufacturing Partner for Your Beauty Brand',
    excerpt: 'A practical framework for comparing development capability, MOQ, sampling, quality control, communication and production readiness.',
    readTime: '7 min read',
    published: 'October 3, 2026',
    image: '/images/site/insight-step-5.webp'
  },
  {
    slug: 'beauty-market-entry-compliance-checklist',
    category: 'Regulatory & Compliance',
    categorySlug: 'regulatory-compliance',
    title: 'What Beauty Brands Should Confirm Before Entering a New Market',
    excerpt: 'Define the target market early so formula, claims, labels, testing and available documents can be reviewed before production decisions are locked.',
    readTime: '6 min read',
    published: 'September 28, 2026',
    image: '/images/site/solution-scenario.webp'
  },
  {
    slug: 'active-skincare-formula-brief',
    category: 'Ingredients & Formulation',
    categorySlug: 'ingredients-formulation',
    title: 'How to Build a Clear Brief for an Active Skincare Formula',
    excerpt: 'Define the consumer, product role, texture, priority ingredients and claims direction before the first laboratory sample is prepared.',
    readTime: '6 min read',
    published: 'September 22, 2026',
    image: '/images/site/insight-step-3.webp'
  },
  {
    slug: 'choose-product-development-model',
    category: 'OEM/ODM Knowledge',
    categorySlug: 'oem-odm-knowledge',
    title: 'Private Label, Semi-Custom or Full Custom: Which Route Fits Your Launch?',
    excerpt: 'Compare speed, differentiation, MOQ and development input before choosing the right manufacturing route for a new beauty product.',
    readTime: '6 min read',
    published: 'September 18, 2026',
    image: '/images/site/product-library-flatlay.webp'
  },
  {
    slug: 'stock-packaging-vs-custom-molds',
    category: 'Packaging & Customization',
    categorySlug: 'packaging-customization',
    title: 'Stock Packaging vs Custom Molds: What Beauty Brands Should Compare',
    excerpt: 'Evaluate tooling cost, MOQ, decoration, lead time and formula compatibility before committing to a custom packaging route.',
    readTime: '5 min read',
    published: 'September 14, 2026',
    image: '/images/site/insight-step-4.webp'
  },
  {
    slug: 'cosmetic-claims-labels-documents-review',
    category: 'Regulatory & Compliance',
    categorySlug: 'regulatory-compliance',
    title: 'Cosmetic Claims, Labels and Documents: A Pre-Production Review',
    excerpt: 'Review claims, ingredient naming, warnings, label information and document availability before approving final packaging artwork.',
    readTime: '7 min read',
    published: 'September 9, 2026',
    image: '/images/site/solution-scenario.webp'
  },
  {
    slug: 'turn-beauty-trend-into-product-direction',
    category: 'Market Insights',
    categorySlug: 'market-insights',
    title: 'How to Turn a Beauty Trend Into a Scalable Product Direction',
    excerpt: 'Translate a broad trend into a defined consumer, hero SKU and range architecture that can support sampling, launch and later expansion.',
    readTime: '6 min read',
    published: 'September 4, 2026',
    image: '/images/site/insight-step-1.webp'
  }
] as const;

