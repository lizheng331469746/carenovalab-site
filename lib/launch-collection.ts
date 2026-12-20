import { mbL01 } from "./mb-l01";
import { mbCollection } from "./mb-collection";
import type { Product as CatalogProduct } from "./products";
import type { Product } from "./product-detail/types";

export interface CollectionItem { category: string; group: string; product: CatalogProduct; detail: Partial<Product>; keywords: string[]; source: string }

/** Supplier-image concepts; confirmed specifications are agreed during sampling. */
export const launchCollection: CollectionItem[] = [
  mbL01,
  ...mbCollection,
  {
    "category": "skincare",
    "group": "Moisturizers & Face Creams",
    "product": {
      "name": "PDRN & Ceramide Face Cream",
      "description": "A PDRN and ceramide face-cream development direction in a blue-and-white tube, with a creamy texture concept for a coordinated daily skincare range.",
      "image": "/images/products/launch-01/pdrn-ceramide-face-cream-1.webp",
      "tags": [
        "Cream texture",
        "Tube packaging",
        "Daily skincare"
      ],
      "moq": "MOQ confirmed by project",
      "details": {
        "overview": "A PDRN and ceramide face-cream development direction in a blue-and-white tube, with a creamy texture concept for a coordinated daily skincare range. Images illustrate a development and packaging direction; final formula, artwork and specifications are agreed during sampling.",
        "highlights": [
          {
            "title": "Product format",
            "description": "Creamy emulsion; richness, spread and finish are refined through sample evaluation."
          },
          {
            "title": "Packaging direction",
            "description": "Blue-and-white squeeze tube with a matching cap. Tube size, artwork and carton are selected for the approved formula."
          },
          {
            "title": "Your brand brief",
            "description": "Share your target market, order quantity and desired formula profile to scope the project and quotation."
          }
        ],
        "texture": "Creamy emulsion; richness, spread and finish are refined through sample evaluation.",
        "packaging": "Blue-and-white squeeze tube with a matching cap. Tube size, artwork and carton are selected for the approved formula.",
        "ingredientDirection": "PDRN and ceramides are proposed formulation directions. Their source, specification, inclusion level and compatibility require review.",
        "customization": [
          "Formula and sensory profile subject to feasibility review",
          "Packaging size, artwork and carton options",
          "Fragrance direction and sample evaluation"
        ]
      }
    },
    "detail": {
      "gallery": [
        {
          "src": "/images/products/launch-01/pdrn-ceramide-face-cream-1.webp",
          "alt": "PDRN & Ceramide Face Cream packaging concept",
          "type": "hero"
        },
        {
          "src": "/images/products/launch-01/pdrn-ceramide-face-cream-2.webp",
          "alt": "PDRN and Ceramides key ingredients infographic",
          "type": "ingredient"
        },
        {
          "src": "/images/products/launch-01/pdrn-ceramide-face-cream-3.webp",
          "alt": "PDRN & Ceramide Face Cream — texture infographic",
          "type": "texture"
        }
      ],
      "overviewImage": {
        "src": "/images/products/launch-01/pdrn-ceramide-face-cream-1.webp",
        "alt": "PDRN & Ceramide Face Cream packaging concept"
      },
      "textureImage": {
        "src": "/images/products/launch-01/pdrn-ceramide-face-cream-3.webp",
        "alt": "PDRN & Ceramide Face Cream — texture infographic"
      },
      "seo": {
        "title": "Private Label PDRN & Ceramide Face Cream | CareNova Lab",
        "description": "Explore pdrn & ceramide face cream OEM/ODM development with CareNova Lab. Discuss formula, packaging, samples and project-specific MOQ.",
        "canonicalPath": "/products/skincare/moisturizers-face-creams/pdrn-ceramide-face-cream",
        "image": {
          "src": "/images/products/launch-01/pdrn-ceramide-face-cream-1.webp",
          "alt": "PDRN & Ceramide Face Cream packaging concept"
        }
      }
    },
    "keywords": [
      "private label PDRN ceramide cream manufacturer",
      "OEM PDRN face cream supplier",
      "custom ceramide face cream packaging"
    ],
    "source": "https://www.harrodshealth.com/products/pdrn-silky-revival-cream"
  },
  {
    "category": "hair-care",
    "group": "Conditioners & Hair Masks",
    "product": {
      "name": "2-in-1 Hair Mask & Conditioner",
      "description": "A two-in-one hair mask and conditioner concept with a pink jar and matching carton, developed around your preferred conditioning routine and salon or retail positioning.",
      "image": "/images/products/launch-01/2-in-1-hair-mask-conditioner-4.webp",
      "tags": [
        "Jar format",
        "Conditioning concept",
        "Salon or retail"
      ],
      "moq": "MOQ confirmed by project",
      "details": {
        "overview": "A two-in-one hair mask and conditioner concept with a pink jar and matching carton, developed around your preferred conditioning routine and salon or retail positioning. Images illustrate a development and packaging direction; final formula, artwork and specifications are agreed during sampling.",
        "highlights": [
          {
            "title": "Product format",
            "description": "Cream-mask direction; slip, richness and rinse feel are assessed on samples."
          },
          {
            "title": "Packaging direction",
            "description": "Wide-mouth pink jar with a screw lid and matching carton; fill weight and component compatibility are confirmed during development."
          },
          {
            "title": "Your brand brief",
            "description": "Share your target market, order quantity and desired formula profile to scope the project and quotation."
          }
        ],
        "texture": "Cream-mask direction; slip, richness and rinse feel are assessed on samples.",
        "packaging": "Wide-mouth pink jar with a screw lid and matching carton; fill weight and component compatibility are confirmed during development.",
        "ingredientDirection": "Select the conditioning base and optional botanical oils around the brief; the source artwork is not a confirmed ingredient list.",
        "customization": [
          "Formula and sensory profile subject to feasibility review",
          "Packaging size, artwork and carton options",
          "Fragrance direction and sample evaluation"
        ]
      }
    },
    "detail": {
      "gallery": [
        {
          "src": "/images/products/launch-01/2-in-1-hair-mask-conditioner-4.webp",
          "alt": "2-in-1 Hair Mask & Conditioner packaging concept",
          "type": "hero"
        }
      ],
      "overviewImage": {
        "src": "/images/products/launch-01/2-in-1-hair-mask-conditioner-4.webp",
        "alt": "2-in-1 Hair Mask & Conditioner packaging concept"
      },
      "textureImage": {
        "src": "/images/products/launch-01/2-in-1-hair-mask-conditioner-4.webp",
        "alt": "2-in-1 Hair Mask & Conditioner packaging concept"
      },
      "seo": {
        "title": "Private Label 2-in-1 Hair Mask & Conditioner | CareNova Lab",
        "description": "Explore 2-in-1 hair mask & conditioner OEM/ODM development with CareNova Lab. Discuss formula, packaging, samples and project-specific MOQ.",
        "canonicalPath": "/products/hair-care/conditioners-hair-masks/2-in-1-hair-mask-conditioner",
        "image": {
          "src": "/images/products/launch-01/2-in-1-hair-mask-conditioner-4.webp",
          "alt": "2-in-1 Hair Mask & Conditioner packaging concept"
        }
      }
    },
    "keywords": [
      "private label hair mask manufacturer",
      "OEM hair mask and conditioner",
      "custom hair mask packaging supplier"
    ],
    "source": "https://www.moesgroup.com/private-label-haircare-manufacturing/private-label-hair-mask-manufacturer/"
  },
  {
    "category": "skincare",
    "group": "Makeup Removers",
    "product": {
      "name": "Pomegranate Cleansing Balm",
      "description": "A pink pomegranate-inspired cleansing balm concept with a jar, spatula and carton presentation for private label makeup-removal ranges.",
      "image": "/images/products/launch-01/pomegranate-cleansing-balm-9.webp",
      "tags": [
        "Balm texture",
        "Jar and spatula",
        "Makeup removal"
      ],
      "moq": "MOQ confirmed by project",
      "details": {
        "overview": "A pink pomegranate-inspired cleansing balm concept with a jar, spatula and carton presentation for private label makeup-removal ranges. Images illustrate a development and packaging direction; final formula, artwork and specifications are agreed during sampling.",
        "highlights": [
          {
            "title": "Product format",
            "description": "Balm direction; melting feel, water-emulsification and residue are development targets for sample testing."
          },
          {
            "title": "Packaging direction",
            "description": "Pink jar with a screw lid, optional spatula and carton. Sizes and material compatibility are reviewed against the selected balm."
          },
          {
            "title": "Your brand brief",
            "description": "Share your target market, order quantity and desired formula profile to scope the project and quotation."
          }
        ],
        "texture": "Balm direction; melting feel, water-emulsification and residue are development targets for sample testing.",
        "packaging": "Pink jar with a screw lid, optional spatula and carton. Sizes and material compatibility are reviewed against the selected balm.",
        "ingredientDirection": "Pomegranate is a proposed botanical direction. Oil blend, emulsifier system and fragrance are selected during formulation.",
        "customization": [
          "Formula and sensory profile subject to feasibility review",
          "Packaging size, artwork and carton options",
          "Fragrance direction and sample evaluation"
        ]
      }
    },
    "detail": {
      "gallery": [
        {
          "src": "/images/products/launch-01/pomegranate-cleansing-balm-9.webp",
          "alt": "Pomegranate Cleansing Balm packaging concept",
          "type": "hero"
        },
        {
          "src": "/images/products/launch-01/pomegranate-cleansing-balm-10.webp",
          "alt": "Pink Pomegranate Cleansing Balm cleansing and makeup removal infographic",
          "type": "ingredient"
        },
        {
          "src": "/images/products/launch-01/pomegranate-cleansing-balm-8.webp",
          "alt": "Pomegranate Cleansing Balm — wholesale display",
          "type": "detail"
        }
      ],
      "overviewImage": {
        "src": "/images/products/launch-01/pomegranate-cleansing-balm-9.webp",
        "alt": "Pomegranate Cleansing Balm packaging concept"
      },
      "textureImage": {
        "src": "/images/products/launch-01/pomegranate-cleansing-balm-8.webp",
        "alt": "Pomegranate Cleansing Balm — wholesale display"
      },
      "seo": {
        "title": "Private Label Pomegranate Cleansing Balm | CareNova Lab",
        "description": "Explore pomegranate cleansing balm OEM/ODM development with CareNova Lab. Discuss formula, packaging, samples and project-specific MOQ.",
        "canonicalPath": "/products/skincare/makeup-removers/pomegranate-cleansing-balm",
        "image": {
          "src": "/images/products/launch-01/pomegranate-cleansing-balm-9.webp",
          "alt": "Pomegranate Cleansing Balm packaging concept"
        }
      }
    },
    "keywords": [
      "private label cleansing balm manufacturer",
      "OEM pomegranate cleansing balm",
      "custom makeup remover balm supplier"
    ],
    "source": "https://koreanoem.com/formulas"
  },
  {
    "category": "hair-care",
    "group": "Styling & Heat Protection",
    "product": {
      "name": "Air-Dry Hair Styling Cream",
      "description": "An air-dry styling cream concept in a soft-green tube for brands exploring leave-in hair routines and a distinctive styling-care range.",
      "image": "/images/products/launch-01/air-dry-hair-styling-cream-11.webp",
      "tags": [
        "Styling cream",
        "Leave-in direction",
        "Tube format"
      ],
      "moq": "MOQ confirmed by project",
      "details": {
        "overview": "An air-dry styling cream concept in a soft-green tube for brands exploring leave-in hair routines and a distinctive styling-care range. Images illustrate a development and packaging direction; final formula, artwork and specifications are agreed during sampling.",
        "highlights": [
          {
            "title": "Product format",
            "description": "Leave-in cream direction; spread, hold and finish are assessed on the approved sample."
          },
          {
            "title": "Packaging direction",
            "description": "Soft-green squeeze tube; artwork, cap and fill size can be discussed. Reference artwork does not establish country of manufacture."
          },
          {
            "title": "Your brand brief",
            "description": "Share your target market, order quantity and desired formula profile to scope the project and quotation."
          }
        ],
        "texture": "Leave-in cream direction; spread, hold and finish are assessed on the approved sample.",
        "packaging": "Soft-green squeeze tube; artwork, cap and fill size can be discussed. Reference artwork does not establish country of manufacture.",
        "ingredientDirection": "Choose a compatible styling and conditioning base. Optional oils and fragrance depend on the agreed brief.",
        "customization": [
          "Formula and sensory profile subject to feasibility review",
          "Packaging size, artwork and carton options",
          "Fragrance direction and sample evaluation"
        ]
      }
    },
    "detail": {
      "gallery": [
        {
          "src": "/images/products/launch-01/air-dry-hair-styling-cream-11.webp",
          "alt": "Air-Dry Hair Styling Cream packaging concept",
          "type": "hero"
        }
      ],
      "overviewImage": {
        "src": "/images/products/launch-01/air-dry-hair-styling-cream-11.webp",
        "alt": "Air-Dry Hair Styling Cream packaging concept"
      },
      "textureImage": {
        "src": "/images/products/launch-01/air-dry-hair-styling-cream-11.webp",
        "alt": "Air-Dry Hair Styling Cream packaging concept"
      },
      "seo": {
        "title": "Private Label Air-Dry Hair Styling Cream | CareNova Lab",
        "description": "Explore air-dry hair styling cream OEM/ODM development with CareNova Lab. Discuss formula, packaging, samples and project-specific MOQ.",
        "canonicalPath": "/products/hair-care/styling-heat-protection/air-dry-hair-styling-cream",
        "image": {
          "src": "/images/products/launch-01/air-dry-hair-styling-cream-11.webp",
          "alt": "Air-Dry Hair Styling Cream packaging concept"
        }
      }
    },
    "keywords": [
      "private label hair styling cream manufacturer",
      "OEM air dry hair cream",
      "custom leave in styling cream supplier"
    ],
    "source": "https://www.moesgroup.com/private-label-haircare-manufacturing/private-label-hair-mask-manufacturer/"
  },
  {
    "category": "skincare",
    "group": "Active Serums",
    "product": {
      "name": "Bubble Facial Serum",
      "description": "A bubble facial serum development concept with coordinated green-and-white pump packaging for brands exploring a foam-dispensed skincare format.",
      "image": "/images/products/launch-01/bubble-facial-serum-15.webp",
      "tags": [
        "Foam-dispensed concept",
        "Pump packaging",
        "Variant development"
      ],
      "moq": "MOQ confirmed by project",
      "details": {
        "overview": "A bubble facial serum development concept with coordinated green-and-white pump packaging for brands exploring a foam-dispensed skincare format. Images illustrate a development and packaging direction; final formula, artwork and specifications are agreed during sampling.",
        "highlights": [
          {
            "title": "Product format",
            "description": "Foam-dispensed serum direction; bubble density, collapse time and after-feel depend on formula and dispenser compatibility."
          },
          {
            "title": "Packaging direction",
            "description": "Green and white pump bottles with cartons represent variant options, not a confirmed two-product formula set."
          },
          {
            "title": "Your brand brief",
            "description": "Share your target market, order quantity and desired formula profile to scope the project and quotation."
          }
        ],
        "texture": "Foam-dispensed serum direction; bubble density, collapse time and after-feel depend on formula and dispenser compatibility.",
        "packaging": "Green and white pump bottles with cartons represent variant options, not a confirmed two-product formula set.",
        "ingredientDirection": "Actives and serum base are selected by project. Liposome technology and specific ingredient combinations are not confirmed by the packaging image.",
        "customization": [
          "Formula and sensory profile subject to feasibility review",
          "Packaging size, artwork and carton options",
          "Fragrance direction and sample evaluation"
        ]
      }
    },
    "detail": {
      "gallery": [
        {
          "src": "/images/products/launch-01/bubble-facial-serum-15.webp",
          "alt": "Bubble Facial Serum packaging concept",
          "type": "hero"
        }
      ],
      "overviewImage": {
        "src": "/images/products/launch-01/bubble-facial-serum-15.webp",
        "alt": "Bubble Facial Serum packaging concept"
      },
      "textureImage": {
        "src": "/images/products/launch-01/bubble-facial-serum-15.webp",
        "alt": "Bubble Facial Serum packaging concept"
      },
      "seo": {
        "title": "Private Label Bubble Facial Serum | CareNova Lab",
        "description": "Explore bubble facial serum OEM/ODM development with CareNova Lab. Discuss formula, packaging, samples and project-specific MOQ.",
        "canonicalPath": "/products/skincare/active-serums/bubble-facial-serum",
        "image": {
          "src": "/images/products/launch-01/bubble-facial-serum-15.webp",
          "alt": "Bubble Facial Serum packaging concept"
        }
      }
    },
    "keywords": [
      "private label bubble serum manufacturer",
      "OEM foaming facial serum",
      "custom bubble serum packaging"
    ],
    "source": "https://www.healthandbeyond.com/Face-Serum/bubble-serum.html"
  },
  {
    "category": "body-care",
    "group": "Body Lotions & Butters",
    "product": {
      "name": "Coconut Body Lotion",
      "description": "A coconut-inspired body lotion concept with white pump packaging and a creamy texture direction for private label body-care collections.",
      "image": "/images/products/launch-01/coconut-body-lotion-17.webp",
      "tags": [
        "Body lotion",
        "Pump bottle",
        "Coconut-inspired"
      ],
      "moq": "MOQ confirmed by project",
      "details": {
        "overview": "A coconut-inspired body lotion concept with white pump packaging and a creamy texture direction for private label body-care collections. Images illustrate a development and packaging direction; final formula, artwork and specifications are agreed during sampling.",
        "highlights": [
          {
            "title": "Product format",
            "description": "Lotion-emulsion direction; viscosity, spreading and after-feel are refined against the sample brief."
          },
          {
            "title": "Packaging direction",
            "description": "White pump bottle with adjustable artwork and carton options. Printed reference capacity is confirmed against the final component and fill specification."
          },
          {
            "title": "Your brand brief",
            "description": "Share your target market, order quantity and desired formula profile to scope the project and quotation."
          }
        ],
        "texture": "Lotion-emulsion direction; viscosity, spreading and after-feel are refined against the sample brief.",
        "packaging": "White pump bottle with adjustable artwork and carton options. Printed reference capacity is confirmed against the final component and fill specification.",
        "ingredientDirection": "Confirm whether the coconut direction refers to an ingredient, fragrance or both before selecting the final formula and INCI.",
        "customization": [
          "Formula and sensory profile subject to feasibility review",
          "Packaging size, artwork and carton options",
          "Fragrance direction and sample evaluation"
        ]
      }
    },
    "detail": {
      "gallery": [
        {
          "src": "/images/products/launch-01/coconut-body-lotion-17.webp",
          "alt": "Coconut Body Lotion packaging concept",
          "type": "hero"
        },
        {
          "src": "/images/products/launch-01/coconut-body-lotion-18.webp",
          "alt": "Coconut Body Lotion — coconut display",
          "type": "detail"
        },
        {
          "src": "/images/products/launch-01/coconut-body-lotion-16.webp",
          "alt": "Coconut Body Lotion — texture on hand",
          "type": "texture"
        }
      ],
      "overviewImage": {
        "src": "/images/products/launch-01/coconut-body-lotion-17.webp",
        "alt": "Coconut Body Lotion packaging concept"
      },
      "textureImage": {
        "src": "/images/products/launch-01/coconut-body-lotion-16.webp",
        "alt": "Coconut Body Lotion — texture on hand"
      },
      "seo": {
        "title": "Private Label Coconut Body Lotion | CareNova Lab",
        "description": "Explore coconut body lotion OEM/ODM development with CareNova Lab. Discuss formula, packaging, samples and project-specific MOQ.",
        "canonicalPath": "/products/body-care/body-lotions-butters/coconut-body-lotion",
        "image": {
          "src": "/images/products/launch-01/coconut-body-lotion-17.webp",
          "alt": "Coconut Body Lotion packaging concept"
        }
      }
    },
    "keywords": [
      "private label coconut body lotion manufacturer",
      "OEM coconut body lotion supplier",
      "custom coconut lotion packaging"
    ],
    "source": "https://rivamora.com/products/coconut-body-lotion.html"
  },
  {
    "category": "body-care",
    "group": "Body Mists & Moisturizing Sprays",
    "product": {
      "name": "Pocket Body Mist",
      "description": "A pocket body mist concept in pink and blue portable packaging, designed as a starting point for travel, gifting and coordinated fragrance collections.",
      "image": "/images/products/launch-01/pocket-body-mist-19.webp",
      "tags": [
        "Portable packaging",
        "Fragrance concept",
        "Pink and blue"
      ],
      "moq": "MOQ confirmed by project",
      "details": {
        "overview": "A pocket body mist concept in pink and blue portable packaging, designed as a starting point for travel, gifting and coordinated fragrance collections. Images illustrate a development and packaging direction; final formula, artwork and specifications are agreed during sampling.",
        "highlights": [
          {
            "title": "Product format",
            "description": "Fine-mist direction; spray output, fragrance character and formula base are evaluated together."
          },
          {
            "title": "Packaging direction",
            "description": "Compact pink and blue spray packs with decorative attachments. Capacity, closure and transport compatibility are confirmed during sampling."
          },
          {
            "title": "Your brand brief",
            "description": "Share your target market, order quantity and desired formula profile to scope the project and quotation."
          }
        ],
        "texture": "Fine-mist direction; spray output, fragrance character and formula base are evaluated together.",
        "packaging": "Compact pink and blue spray packs with decorative attachments. Capacity, closure and transport compatibility are confirmed during sampling.",
        "ingredientDirection": "Fragrance composition, solvent system and skin-use suitability are confirmed for each variant. No alcohol-free or lasting-time claim is assumed.",
        "customization": [
          "Formula and sensory profile subject to feasibility review",
          "Packaging size, artwork and carton options",
          "Fragrance direction and sample evaluation"
        ]
      }
    },
    "detail": {
      "gallery": [
        {
          "src": "/images/products/launch-01/pocket-body-mist-19.webp",
          "alt": "Pocket Body Mist packaging concept",
          "type": "hero"
        }
      ],
      "overviewImage": {
        "src": "/images/products/launch-01/pocket-body-mist-19.webp",
        "alt": "Pocket Body Mist packaging concept"
      },
      "textureImage": {
        "src": "/images/products/launch-01/pocket-body-mist-19.webp",
        "alt": "Pocket Body Mist packaging concept"
      },
      "seo": {
        "title": "Private Label Pocket Body Mist | CareNova Lab",
        "description": "Explore pocket body mist OEM/ODM development with CareNova Lab. Discuss formula, packaging, samples and project-specific MOQ.",
        "canonicalPath": "/products/body-care/body-mists-moisturizing-sprays/pocket-body-mist",
        "image": {
          "src": "/images/products/launch-01/pocket-body-mist-19.webp",
          "alt": "Pocket Body Mist packaging concept"
        }
      }
    },
    "keywords": [
      "private label body mist manufacturer",
      "custom pocket body mist packaging",
      "OEM travel size body spray supplier"
    ],
    "source": "https://www.orizigroup.com/ready-formulas/tropical-coconut-body-mist/"
  },
  {
    "category": "hair-care",
    "group": "Hair Oils & Leave-In Care",
    "product": {
      "name": "Rosemary Hair & Scalp Oil",
      "description": "A rosemary-inspired hair and scalp oil concept in amber dropper packaging for private label hair-care ranges, with the oil blend and usage agreed during development.",
      "image": "/images/products/launch-01/rosemary-hair-scalp-oil-21.webp",
      "tags": [
        "Oil blend concept",
        "Dropper format",
        "Hair and scalp"
      ],
      "moq": "MOQ confirmed by project",
      "details": {
        "overview": "A rosemary-inspired hair and scalp oil concept in amber dropper packaging for private label hair-care ranges, with the oil blend and usage agreed during development. Images illustrate a development and packaging direction; final formula, artwork and specifications are agreed during sampling.",
        "highlights": [
          {
            "title": "Product format",
            "description": "Liquid oil direction; viscosity, spread and residual feel are assessed against the chosen hair-care routine."
          },
          {
            "title": "Packaging direction",
            "description": "Amber bottle and glass-style dropper presentation. Material, fill size and dispensing output are selected for the final blend."
          },
          {
            "title": "Your brand brief",
            "description": "Share your target market, order quantity and desired formula profile to scope the project and quotation."
          }
        ],
        "texture": "Liquid oil direction; viscosity, spread and residual feel are assessed against the chosen hair-care routine.",
        "packaging": "Amber bottle and glass-style dropper presentation. Material, fill size and dispensing output are selected for the final blend.",
        "ingredientDirection": "Rosemary oil or extract is a proposed direction within a formulated blend. This is not offered as a pure essential oil or a proven hair-growth treatment.",
        "customization": [
          "Formula and sensory profile subject to feasibility review",
          "Packaging size, artwork and carton options",
          "Fragrance direction and sample evaluation"
        ]
      }
    },
    "detail": {
      "gallery": [
        {
          "src": "/images/products/launch-01/rosemary-hair-scalp-oil-21.webp",
          "alt": "Rosemary Hair & Scalp Oil packaging concept",
          "type": "hero"
        },
        {
          "src": "/images/products/launch-01/rosemary-hair-scalp-oil-23.webp",
          "alt": "Rosemary Hair & Scalp Oil botanical ingredients infographic",
          "type": "ingredient"
        },
        {
          "src": "/images/products/launch-01/rosemary-hair-scalp-oil-22.webp",
          "alt": "Rosemary Hair & Scalp Oil — oil dropper texture",
          "type": "texture"
        }
      ],
      "overviewImage": {
        "src": "/images/products/launch-01/rosemary-hair-scalp-oil-21.webp",
        "alt": "Rosemary Hair & Scalp Oil packaging concept"
      },
      "textureImage": {
        "src": "/images/products/launch-01/rosemary-hair-scalp-oil-22.webp",
        "alt": "Rosemary Hair & Scalp Oil — oil dropper texture"
      },
      "seo": {
        "title": "Private Label Rosemary Hair & Scalp Oil | CareNova Lab",
        "description": "Explore rosemary hair & scalp oil OEM/ODM development with CareNova Lab. Discuss formula, packaging, samples and project-specific MOQ.",
        "canonicalPath": "/products/hair-care/hair-oils-leave-in-care/rosemary-hair-scalp-oil",
        "image": {
          "src": "/images/products/launch-01/rosemary-hair-scalp-oil-21.webp",
          "alt": "Rosemary Hair & Scalp Oil packaging concept"
        }
      }
    },
    "keywords": [
      "private label rosemary hair oil manufacturer",
      "OEM rosemary scalp oil supplier",
      "custom rosemary hair oil packaging"
    ],
    "source": "https://www.moesgroup.com/private-label-haircare-manufacturing/private-label-rosemary-hair-oil-manufacturer/"
  },
  {
    "category": "skincare",
    "group": "Eye & Lip Treatments",
    "product": {
      "name": "Pink Hydrogel Under-Eye Patches",
      "description": "Pink hydrogel under-eye patch concepts with a coordinated jar and carton, offering a visual starting point for a private label eye-care range.",
      "image": "/images/products/launch-01/pink-hydrogel-under-eye-patches-24.webp",
      "tags": [
        "Hydrogel concept",
        "Under-eye format",
        "Pink jar"
      ],
      "moq": "MOQ confirmed by project",
      "details": {
        "overview": "Pink hydrogel under-eye patch concepts with a coordinated jar and carton, offering a visual starting point for a private label eye-care range. Images illustrate a development and packaging direction; final formula, artwork and specifications are agreed during sampling.",
        "highlights": [
          {
            "title": "Product format",
            "description": "Hydrogel patch direction; thickness, fit, adhesion and essence loading are reviewed on samples."
          },
          {
            "title": "Packaging direction",
            "description": "Pink jar with inner closure and carton options. Patch count, fill specification and packing method are confirmed during development."
          },
          {
            "title": "Your brand brief",
            "description": "Share your target market, order quantity and desired formula profile to scope the project and quotation."
          }
        ],
        "texture": "Hydrogel patch direction; thickness, fit, adhesion and essence loading are reviewed on samples.",
        "packaging": "Pink jar with inner closure and carton options. Patch count, fill specification and packing method are confirmed during development.",
        "ingredientDirection": "Hydrogel and essence composition require confirmation. Collagen, PDRN, caffeine and retinoids shown in reference artwork are not verified formula inclusions.",
        "customization": [
          "Formula and sensory profile subject to feasibility review",
          "Packaging size, artwork and carton options",
          "Fragrance direction and sample evaluation"
        ]
      }
    },
    "detail": {
      "gallery": [
        {
          "src": "/images/products/launch-01/pink-hydrogel-under-eye-patches-24.webp",
          "alt": "Pink Hydrogel Under-Eye Patches packaging concept",
          "type": "hero"
        },
        {
          "src": "/images/products/launch-01/pink-hydrogel-under-eye-patches-25.webp",
          "alt": "Pink Hydrogel Under-Eye Patches — patch texture",
          "type": "texture"
        }
      ],
      "overviewImage": {
        "src": "/images/products/launch-01/pink-hydrogel-under-eye-patches-24.webp",
        "alt": "Pink Hydrogel Under-Eye Patches packaging concept"
      },
      "textureImage": {
        "src": "/images/products/launch-01/pink-hydrogel-under-eye-patches-25.webp",
        "alt": "Pink Hydrogel Under-Eye Patches — patch texture"
      },
      "seo": {
        "title": "Private Label Pink Hydrogel Under-Eye Patches | CareNova Lab",
        "description": "Explore pink hydrogel under-eye patches OEM/ODM development with CareNova Lab. Discuss formula, packaging, samples and project-specific MOQ.",
        "canonicalPath": "/products/skincare/eye-lip-treatments/pink-hydrogel-under-eye-patches",
        "image": {
          "src": "/images/products/launch-01/pink-hydrogel-under-eye-patches-24.webp",
          "alt": "Pink Hydrogel Under-Eye Patches packaging concept"
        }
      }
    },
    "keywords": [
      "private label hydrogel eye patches manufacturer",
      "OEM pink under eye patches",
      "custom eye patch jar packaging"
    ],
    "source": "https://baiyurbeauty.com/collections/private-label-under-eye-patches"
  }
];

