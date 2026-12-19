import { eq } from "drizzle-orm";
import { client, db } from "../lib/db";
import { ensureDatabaseTables } from "../lib/db/init";
import { collections, products, productVariants } from "../lib/db/schema";

interface SeedCollection {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  heroImage: string;
  sortOrder: number;
}

interface SeedVariant {
  label: string;
  sku: string | null;
  retailPrice: number | null;
  bulk20Price: number | null;
  bulk50Price: number | null;
  burnOrProdTime: string | null;
}

interface SeedProduct {
  slug: string;
  collectionSlug: string;
  cataloguePage: number;
  name: string;
  subtitle: string;
  description: string;
  specifications: { label: string; value: string }[];
  optionsNote: string | null;
  moqNote: string | null;
  footnote: string | null;
  priceOnEnquiry: boolean;
  region: string;
  scentFamily: string;
  scentNotes: string[];
  occasions: string[];
  idealSpace: string;
  intensity: "Subtle" | "Balanced" | "Rich";
  isFeatured: boolean;
  sortOrder: number;
  variants: SeedVariant[];
}

const SEED_COLLECTIONS: SeedCollection[] = [
  {
    slug: "heritage-botanical-soaps",
    name: "Heritage Botanical Soaps",
    tagline: "Small-batch cold-process & melt-and-pour botanical bars",
    description:
      "Handcrafted 100g botanical soap bars drawing from regional Indian ingredients including neem, sacred tulsi, Kannauj damask rose, Mysore sandalwood, wild turmeric, Coorg coffee grounds, Kashmiri saffron, and Nilgiri lemongrass.",
    heroImage: "/images/products/rishikesh-banner.webp",
    sortOrder: 1,
  },
  {
    slug: "architectural-sculptural-candles",
    name: "Architectural Sculptural Candles",
    tagline: "Carved pillars & celebration keepsake favours",
    description:
      "Sculpted botanical pillars and celebration keepsake moulds crafted for weddings, haldi and mehendi ceremonies, baby showers, and festive hampers, with custom tags and two-tone palettes at 20+ and 50+ MOQ.",
    heroImage: "/images/products/braj-banner.webp",
    sortOrder: 2,
  },
  {
    slug: "amber-apothecary-jars",
    name: "Amber Apothecary Jar Candles",
    tagline: "Indian botanical scent library in amber apothecary glass",
    description:
      "Small-batch hand-poured jar candles in warm amber apothecary glass, offered in 180g 1-Wick, 280g 2-Wick, and 420g 3-Wick formats across floral, woody, spiced, and roasted coffee traditions.",
    heroImage: "/images/products/kannauj-banner.webp",
    sortOrder: 3,
  },
  {
    slug: "clear-glass-jars",
    name: "Clear Glass Non-Layered Jar Candles",
    tagline: "Single-tone pours in minimalist clear flint tumblers",
    description:
      "Clean single-tone wax pours housed in clear flint tumblers, available in 180g 1-Wick, 280g 2-Wick, and 420g 3-Wick formats with burn times from 35h to 65h.",
    heroImage: "/images/products/udaipur-banner.webp",
    sortOrder: 4,
  },
  {
    slug: "clear-glass-layered-jars",
    name: "Clear Glass Layered Jar Candles",
    tagline: "Dual-tone layered wax strata in clear flint tumblers",
    description:
      "Two distinct hand-poured wax layers in clear flint tumblers inspired by Indian sunsets, spiced cafés, and festive celebrations, available in 180g, 280g, and 420g multi-wick sizes.",
    heroImage: "/images/products/jaipur-sunset-banner.webp",
    sortOrder: 5,
  },
];

const SEED_PRODUCTS: SeedProduct[] = [
  // Heritage Botanical Soaps (7)
  {
    slug: "rishikesh",
    collectionSlug: "heritage-botanical-soaps",
    cataloguePage: 3,
    name: "Rishikesh",
    subtitle: "Carved Tree of Life Herbal Soap",
    description:
      "Original rectangular green-and-yellow carved Tree of Life soap enriched with purifying neem, sacred tulsi, and mineral green clay swirl.",
    specifications: [
      { label: "Base", value: "Goat Milk / Glycerin M&P" },
      { label: "Format", value: "100g Carved Bar" },
      { label: "Production time", value: "24h M&P / 4-6wk CP" },
    ],
    optionsNote: null,
    moqNote: null,
    footnote: "M&P means melt and pour. CP means cold process.",
    priceOnEnquiry: true,
    region: "Rishikesh",
    scentFamily: "Fresh & Herbal",
    scentNotes: ["Purifying Neem", "Sacred Tulsi", "Mineral Green Clay"],
    occasions: ["Daily Ritual", "Housewarming", "Corporate Gifting"],
    idealSpace: "Spa & Bath",
    intensity: "Subtle",
    isFeatured: true,
    sortOrder: 1,
    variants: [
      {
        label: "100g Carved Bar",
        sku: null,
        retailPrice: null,
        bulk20Price: null,
        bulk50Price: null,
        burnOrProdTime: "24h M&P / 4-6wk CP",
      },
    ],
  },
  {
    slug: "pushkar",
    collectionSlug: "heritage-botanical-soaps",
    cataloguePage: 4,
    name: "Pushkar",
    subtitle: "Lotus Bloom Layered Soap",
    description:
      "Original coral-pink and mint carved round lotus bloom bar infused with Kannauj damask rose and gentle pink kaolin clay for soft skin.",
    specifications: [
      { label: "Base", value: "Aloe-Shea M&P" },
      { label: "Format", value: "100g Round Lotus Bar" },
      { label: "Production time", value: "24h M&P / 4-6wk CP" },
    ],
    optionsNote: "Options: M&P (Standard) or Cold-Process (Advance)",
    moqNote: null,
    footnote: "M&P means melt and pour. CP means cold process.",
    priceOnEnquiry: false,
    region: "Pushkar",
    scentFamily: "Floral & Sacred",
    scentNotes: ["Kannauj Damask Rose", "Pink Kaolin Clay"],
    occasions: ["Wedding Favours", "Festive & Diwali", "Daily Ritual"],
    idealSpace: "Spa & Bath",
    intensity: "Balanced",
    isFeatured: false,
    sortOrder: 2,
    variants: [
      {
        label: "Standard 100g",
        sku: "AC-SOP-02-100",
        retailPrice: 219,
        bulk20Price: null,
        bulk50Price: 135,
        burnOrProdTime: "24h M&P / 4-6wk CP",
      },
    ],
  },
  {
    slug: "munnar",
    collectionSlug: "heritage-botanical-soaps",
    cataloguePage: 5,
    name: "Munnar",
    subtitle: "Green Tea, Mint & Aloe Wave Soap",
    description:
      "Original jade-green and mint carved swirling botanical wave square bar infused with antioxidant green tea, cooling mint, and soothing aloe.",
    specifications: [
      { label: "Base", value: "Aloe-Shea / Glycerin M&P" },
      { label: "Format", value: "100g Square Wave Relief Bar" },
      { label: "Production time", value: "24h M&P / 4-6wk CP" },
    ],
    optionsNote: "Options: M&P or Cold-Process",
    moqNote: "20+ bulk / 50+ floor",
    footnote: "M&P means melt and pour. CP means cold process.",
    priceOnEnquiry: false,
    region: "Munnar",
    scentFamily: "Fresh & Herbal",
    scentNotes: ["Green Tea", "Cooling Mint", "Soothing Aloe"],
    occasions: ["Daily Ritual", "Corporate Gifting", "Housewarming"],
    idealSpace: "Spa & Bath",
    intensity: "Balanced",
    isFeatured: false,
    sortOrder: 3,
    variants: [
      {
        label: "Standard 100g",
        sku: "AC-SOP-08-100",
        retailPrice: 249,
        bulk20Price: 179,
        bulk50Price: 135,
        burnOrProdTime: "24h M&P / 4-6wk CP",
      },
    ],
  },
  {
    slug: "mysore-bath-bar",
    collectionSlug: "heritage-botanical-soaps",
    cataloguePage: 6,
    name: "Mysore Bath Bar",
    subtitle: "Sandalwood & Turmeric Milk",
    description:
      "A traditional Indian ubtan-inspired moisturizing bar combining creamy goat milk, Mysore sandalwood, and brightening wild turmeric.",
    specifications: [
      { label: "Base", value: "Goat Milk M&P" },
      { label: "Format", value: "100g Bar" },
      { label: "Production time", value: "24h M&P / 4-6wk CP" },
    ],
    optionsNote: "Options: M&P (Standard) or Cold-Process (Advance)",
    moqNote: null,
    footnote: "M&P means melt and pour. CP means cold process.",
    priceOnEnquiry: false,
    region: "Mysore",
    scentFamily: "Woody & Resinous",
    scentNotes: ["Mysore Sandalwood", "Wild Turmeric", "Creamy Goat Milk"],
    occasions: ["Haldi & Mehendi", "Wedding Favours", "Daily Ritual"],
    idealSpace: "Spa & Bath",
    intensity: "Balanced",
    isFeatured: false,
    sortOrder: 4,
    variants: [
      {
        label: "Standard 100g",
        sku: null,
        retailPrice: 219,
        bulk20Price: null,
        bulk50Price: 135,
        burnOrProdTime: "24h M&P / 4-6wk CP",
      },
    ],
  },
  {
    slug: "malabar-bath-bar",
    collectionSlug: "heritage-botanical-soaps",
    cataloguePage: 7,
    name: "Malabar Bath Bar",
    subtitle: "Coffee Grounds & Cocoa Butter",
    description:
      "Gentle daily exfoliating bar blended with real Coorg coffee grounds and unrefined cocoa butter to buff and nourish skin.",
    specifications: [
      { label: "Base", value: "Aloe-Shea M&P" },
      { label: "Format", value: "100g Bar" },
      { label: "Production time", value: "24h M&P / 4-6wk CP" },
    ],
    optionsNote: "Options: M&P (Standard) or Cold-Process (Advance)",
    moqNote: null,
    footnote: "M&P means melt and pour. CP means cold process.",
    priceOnEnquiry: false,
    region: "Malabar",
    scentFamily: "Spiced & Gourmand",
    scentNotes: ["Coorg Coffee Grounds", "Unrefined Cocoa Butter"],
    occasions: ["Daily Ritual", "Corporate Gifting"],
    idealSpace: "Spa & Bath",
    intensity: "Balanced",
    isFeatured: false,
    sortOrder: 5,
    variants: [
      {
        label: "Standard 100g",
        sku: null,
        retailPrice: 199,
        bulk20Price: null,
        bulk50Price: 125,
        burnOrProdTime: "24h M&P / 4-6wk CP",
      },
    ],
  },
  {
    slug: "kashmir-bath-bar",
    collectionSlug: "heritage-botanical-soaps",
    cataloguePage: 8,
    name: "Kashmir Bath Bar",
    subtitle: "Saffron, Honey & Almond",
    description:
      "A luminous luxury bath bar crafted with Kashmiri saffron strands, raw wild honey, and sweet almond oil for radiant hydration.",
    specifications: [
      { label: "Base", value: "Clear Glycerin / Goat Milk M&P" },
      { label: "Format", value: "100g Bar" },
      { label: "Production time", value: "24h M&P / 4-6wk CP" },
    ],
    optionsNote: "Options: Clear Glycerin or Goat Milk Base",
    moqNote: null,
    footnote: "M&P means melt and pour. CP means cold process.",
    priceOnEnquiry: false,
    region: "Kashmir",
    scentFamily: "Spiced & Gourmand",
    scentNotes: ["Kashmiri Saffron Strands", "Raw Wild Honey", "Sweet Almond Oil"],
    occasions: ["Festive & Diwali", "Wedding Favours", "Daily Ritual"],
    idealSpace: "Spa & Bath",
    intensity: "Balanced",
    isFeatured: false,
    sortOrder: 6,
    variants: [
      {
        label: "Standard 100g",
        sku: null,
        retailPrice: 229,
        bulk20Price: null,
        bulk50Price: 145,
        burnOrProdTime: "24h M&P / 4-6wk CP",
      },
    ],
  },
  {
    slug: "nilgiri-bath-bar",
    collectionSlug: "heritage-botanical-soaps",
    cataloguePage: 9,
    name: "Nilgiri Bath Bar",
    subtitle: "Lemongrass & Tea Tree Detox",
    description:
      "Clarifying herbal bar pairing antibacterial tea tree oil with zesty Nilgiri lemongrass for an energizing, oil-balancing cleanse.",
    specifications: [
      { label: "Base", value: "Aloe-Shea M&P" },
      { label: "Format", value: "100g Bar" },
      { label: "Production time", value: "24h M&P / 4-6wk CP" },
    ],
    optionsNote: "Options: M&P (Standard) or Cold-Process (Advance)",
    moqNote: null,
    footnote: "M&P means melt and pour. CP means cold process.",
    priceOnEnquiry: false,
    region: "Nilgiri",
    scentFamily: "Fresh & Herbal",
    scentNotes: ["Nilgiri Lemongrass", "Tea Tree Oil"],
    occasions: ["Daily Ritual", "Corporate Gifting"],
    idealSpace: "Spa & Bath",
    intensity: "Balanced",
    isFeatured: false,
    sortOrder: 7,
    variants: [
      {
        label: "Standard 100g",
        sku: null,
        retailPrice: 199,
        bulk20Price: null,
        bulk50Price: 125,
        burnOrProdTime: "24h M&P / 4-6wk CP",
      },
    ],
  },

  // Architectural Sculptural Candles (6)
  {
    slug: "braj",
    collectionSlug: "architectural-sculptural-candles",
    cataloguePage: 11,
    name: "Braj",
    subtitle: "Carved Floral Vine Pillar",
    description:
      "Our signature heritage cylindrical pillar wrapped in intricate 3D carved jasmine and floral vine relief, scented with temple jasmine and saffron.",
    specifications: [
      { label: "Material", value: "Paraffin-Soy Blend" },
      { label: "Format", value: "180g Carved Vine Pillar" },
      { label: "Wicks", value: "1 Wick" },
      { label: "Burn time", value: "28h Burn" },
    ],
    optionsNote: "Options: Festive Yellow-Rose (Original) or Warm Ivory Edition",
    moqNote: null,
    footnote: null,
    priceOnEnquiry: false,
    region: "Braj",
    scentFamily: "Floral & Sacred",
    scentNotes: ["Temple Jasmine", "Saffron"],
    occasions: ["Festive & Diwali", "Wedding Favours", "Housewarming"],
    idealSpace: "Puja & Meditation",
    intensity: "Balanced",
    isFeatured: true,
    sortOrder: 8,
    variants: [
      {
        label: "Standard (180g Carved Vine Pillar)",
        sku: null,
        retailPrice: 399,
        bulk20Price: null,
        bulk50Price: 269,
        burnOrProdTime: "28h Burn",
      },
    ],
  },
  {
    slug: "udaipur-dawn",
    collectionSlug: "architectural-sculptural-candles",
    cataloguePage: 12,
    name: "Udaipur Dawn",
    subtitle: "Ribbed Swirl Ball Candle",
    description:
      "Original two-tone mint-green and berry-pink sculpted ribbed swirl sphere candle designed as a vibrant pastel celebration keepsake.",
    specifications: [
      { label: "Material", value: "Paraffin-Soy Blend" },
      { label: "Format", value: "Ribbed Swirl Ball Pillar" },
      { label: "Wicks", value: "1 Wick" },
    ],
    optionsNote: "Ideal for bridal showers, haldi/mehendi, birthdays",
    moqNote: "20+ Organza/Boxed Favour / 50+ Custom Two-Tone Palette",
    footnote: null,
    priceOnEnquiry: true,
    region: "Udaipur",
    scentFamily: "Floral & Sacred",
    scentNotes: ["Pastel Celebration Keepsake"],
    occasions: ["Haldi & Mehendi", "Wedding Favours"],
    idealSpace: "Festive Hosting",
    intensity: "Subtle",
    isFeatured: false,
    sortOrder: 9,
    variants: [
      {
        label: "Ribbed Swirl Ball Pillar",
        sku: null,
        retailPrice: null,
        bulk20Price: null,
        bulk50Price: null,
        burnOrProdTime: null,
      },
    ],
  },
  {
    slug: "chandni",
    collectionSlug: "architectural-sculptural-candles",
    cataloguePage: 13,
    name: "Chandni",
    subtitle: "Floral Crescent Moon Candle",
    description:
      "Original mint-green and magenta-pink crescent moon candle adorned with 3D carved floral buds along the lower rim.",
    specifications: [
      { label: "Material", value: "Soy-Paraffin Blend" },
      { label: "Format", value: "Sculpted Crescent Moon" },
      { label: "Wicks", value: "1 Wick" },
    ],
    optionsNote: "Ideal for baby showers, naming ceremonies, festive gifting",
    moqNote: "20+ Custom Tag / 50+ Custom Colour & Scent",
    footnote: null,
    priceOnEnquiry: true,
    region: "North India",
    scentFamily: "Floral & Sacred",
    scentNotes: ["Floral Buds"],
    occasions: ["Festive & Diwali", "Wedding Favours"],
    idealSpace: "Festive Hosting",
    intensity: "Subtle",
    isFeatured: false,
    sortOrder: 10,
    variants: [
      {
        label: "Sculpted Crescent Moon",
        sku: null,
        retailPrice: null,
        bulk20Price: null,
        bulk50Price: null,
        burnOrProdTime: null,
      },
    ],
  },
  {
    slug: "panna",
    collectionSlug: "architectural-sculptural-candles",
    cataloguePage: 14,
    name: "Panna",
    subtitle: "Turquoise Heart Favour",
    description:
      "Original vibrant turquoise-blue smooth heart keepsake crafted in skin-safe botanical soap (or optional candle format for return hampers).",
    specifications: [
      {
        label: "Material",
        value: "M&P Botanical Soap (or Paraffin/Soy Candle on request)",
      },
      { label: "Format", value: "Smooth Heart Mould" },
    ],
    optionsNote: "Ideal for mehendi, engagements, wedding favours",
    moqNote: "20+ Custom Tag / 50+ Custom Colour, Base & Scent",
    footnote: null,
    priceOnEnquiry: true,
    region: "Panna",
    scentFamily: "Fresh & Herbal",
    scentNotes: ["Botanical Soap / Optional Candle"],
    occasions: ["Haldi & Mehendi", "Wedding Favours"],
    idealSpace: "Festive Hosting",
    intensity: "Subtle",
    isFeatured: false,
    sortOrder: 11,
    variants: [
      {
        label: "Smooth Heart Mould",
        sku: null,
        retailPrice: null,
        bulk20Price: null,
        bulk50Price: null,
        burnOrProdTime: null,
      },
    ],
  },
  {
    slug: "vrindavan-bloom",
    collectionSlug: "architectural-sculptural-candles",
    cataloguePage: 15,
    name: "Vrindavan Bloom",
    subtitle: "Carved Daisy Cube Candle",
    description:
      "Original mint-green and fuchsia two-tone square cube candle covered on all sides in detailed 3D carved daisy petals.",
    specifications: [
      { label: "Material", value: "Paraffin-Soy Blend" },
      { label: "Format", value: "3D Carved Floral Cube" },
      { label: "Wicks", value: "1 Wick" },
    ],
    optionsNote: "Ideal for bridal showers, haldi/mehendi, festive favours",
    moqNote: "20+ Custom Tag / 50+ Custom Two-Tone Palette & Scent",
    footnote: null,
    priceOnEnquiry: true,
    region: "Braj",
    scentFamily: "Floral & Sacred",
    scentNotes: ["Carved Daisy Petals"],
    occasions: ["Haldi & Mehendi", "Wedding Favours", "Festive & Diwali"],
    idealSpace: "Festive Hosting",
    intensity: "Subtle",
    isFeatured: false,
    sortOrder: 12,
    variants: [
      {
        label: "3D Carved Floral Cube",
        sku: null,
        retailPrice: null,
        bulk20Price: null,
        bulk50Price: null,
        burnOrProdTime: null,
      },
    ],
  },
  {
    slug: "hampi",
    collectionSlug: "architectural-sculptural-candles",
    cataloguePage: 16,
    name: "Hampi",
    subtitle: "Fluted Column Pillar",
    description:
      "Inspired by the carved stone pillars of Hampi, this fluted sculptural column carries a deep spicy-amber fragrance of amber resin and clove bud.",
    specifications: [
      { label: "Material", value: "Paraffin-Palm Hard Blend" },
      { label: "Format", value: "180g Fluted Column" },
      { label: "Wicks", value: "1 Wick" },
      { label: "Burn time", value: "28h Burn" },
    ],
    optionsNote: null,
    moqNote: "Custom colourways at 50+ MOQ",
    footnote: null,
    priceOnEnquiry: false,
    region: "Hampi",
    scentFamily: "Woody & Resinous",
    scentNotes: ["Amber Resin", "Clove Bud"],
    occasions: ["Housewarming", "Festive & Diwali", "Corporate Gifting"],
    idealSpace: "Evening Lounge",
    intensity: "Rich",
    isFeatured: true,
    sortOrder: 13,
    variants: [
      {
        label: "Standard (180g Fluted Column)",
        sku: null,
        retailPrice: 399,
        bulk20Price: null,
        bulk50Price: 269,
        burnOrProdTime: "28h Burn",
      },
    ],
  },

  // Amber Apothecary Jar Candles (6)
  {
    slug: "kannauj",
    collectionSlug: "amber-apothecary-jars",
    cataloguePage: 18,
    name: "Kannauj",
    subtitle: "Damask Rose & Vetiver",
    description:
      "An earthy floral candle pairing hand-distilled Kannauj damask rose petals with cooling khus vetiver roots and warm wild amber.",
    specifications: [
      { label: "Wax", value: "100% Soy Wax" },
      { label: "Vessel", value: "Amber Apothecary Glass" },
      { label: "Burn times", value: "35h / 50h / 65h" },
    ],
    optionsNote: null,
    moqNote: null,
    footnote: null,
    priceOnEnquiry: false,
    region: "Kannauj",
    scentFamily: "Floral & Sacred",
    scentNotes: ["Kannauj Damask Rose Petals", "Khus Vetiver Roots", "Wild Amber"],
    occasions: ["Wedding Favours", "Housewarming", "Festive & Diwali"],
    idealSpace: "Evening Lounge",
    intensity: "Balanced",
    isFeatured: true,
    sortOrder: 14,
    variants: [
      { label: "180g 1-Wick", sku: null, retailPrice: 499, bulk20Price: null, bulk50Price: 349, burnOrProdTime: "35h" },
      { label: "280g 2-Wick", sku: null, retailPrice: 799, bulk20Price: null, bulk50Price: 579, burnOrProdTime: "50h" },
      { label: "420g 3-Wick", sku: null, retailPrice: 1149, bulk20Price: null, bulk50Price: 849, burnOrProdTime: "65h" },
    ],
  },
  {
    slug: "mysore",
    collectionSlug: "amber-apothecary-jars",
    cataloguePage: 19,
    name: "Mysore",
    subtitle: "Royal Sandalwood & Cardamom",
    description:
      "A warm woody-spicy signature inspired by Mysore heritage, blending creamy chandan sandalwood with crushed green cardamom and warm cedar.",
    specifications: [
      { label: "Wax", value: "100% Soy Wax" },
      { label: "Vessel", value: "Amber Apothecary Glass" },
      { label: "Burn times", value: "35h / 50h / 65h" },
    ],
    optionsNote: null,
    moqNote: null,
    footnote: null,
    priceOnEnquiry: false,
    region: "Mysore",
    scentFamily: "Woody & Resinous",
    scentNotes: ["Chandan Sandalwood", "Crushed Green Cardamom", "Warm Cedar"],
    occasions: ["Corporate Gifting", "Housewarming", "Festive & Diwali"],
    idealSpace: "Evening Lounge",
    intensity: "Balanced",
    isFeatured: false,
    sortOrder: 15,
    variants: [
      { label: "180g 1-Wick", sku: null, retailPrice: 499, bulk20Price: null, bulk50Price: 349, burnOrProdTime: "35h" },
      { label: "280g 2-Wick", sku: null, retailPrice: 799, bulk20Price: null, bulk50Price: 579, burnOrProdTime: "50h" },
      { label: "420g 3-Wick", sku: null, retailPrice: 1149, bulk20Price: null, bulk50Price: 849, burnOrProdTime: "65h" },
    ],
  },
  {
    slug: "awadh",
    collectionSlug: "amber-apothecary-jars",
    cataloguePage: 20,
    name: "Awadh",
    subtitle: "Saffron & Oudh",
    description:
      "A regal evening fragrance combining Kashmiri kesar saffron threads, deep Assam agarwood oudh, and smoked benzoin resin for high scent throw.",
    specifications: [
      { label: "Wax", value: "Soy-Paraffin Blend" },
      { label: "Vessel", value: "Amber Apothecary Glass" },
      { label: "Burn times", value: "38h / 52h / 68h" },
    ],
    optionsNote: null,
    moqNote: null,
    footnote: null,
    priceOnEnquiry: false,
    region: "Awadh",
    scentFamily: "Woody & Resinous",
    scentNotes: ["Kashmiri Kesar Saffron", "Assam Agarwood Oudh", "Smoked Benzoin Resin"],
    occasions: ["Festive & Diwali", "Corporate Gifting", "Wedding Favours"],
    idealSpace: "Evening Lounge",
    intensity: "Rich",
    isFeatured: true,
    sortOrder: 16,
    variants: [
      { label: "180g 1-Wick", sku: null, retailPrice: 549, bulk20Price: null, bulk50Price: 379, burnOrProdTime: "38h" },
      { label: "280g 2-Wick", sku: null, retailPrice: 849, bulk20Price: null, bulk50Price: 619, burnOrProdTime: "52h" },
      { label: "420g 3-Wick", sku: null, retailPrice: 1199, bulk20Price: null, bulk50Price: 899, burnOrProdTime: "68h" },
    ],
  },
  {
    slug: "malabar",
    collectionSlug: "amber-apothecary-jars",
    cataloguePage: 21,
    name: "Malabar",
    subtitle: "Spiced Vanilla & Black Pepper",
    description:
      "A cozy gourmand blend balancing cracked Tellicherry black pepper and nutmeg with smooth vanilla pods for living rooms and lounges.",
    specifications: [
      { label: "Wax", value: "100% Soy Wax" },
      { label: "Vessel", value: "Amber Apothecary Glass" },
      { label: "Burn times", value: "35h / 50h / 65h" },
    ],
    optionsNote: null,
    moqNote: null,
    footnote: null,
    priceOnEnquiry: false,
    region: "Malabar",
    scentFamily: "Spiced & Gourmand",
    scentNotes: ["Tellicherry Black Pepper", "Nutmeg", "Smooth Vanilla Pods"],
    occasions: ["Housewarming", "Corporate Gifting"],
    idealSpace: "Evening Lounge",
    intensity: "Balanced",
    isFeatured: false,
    sortOrder: 17,
    variants: [
      { label: "180g 1-Wick", sku: null, retailPrice: 499, bulk20Price: null, bulk50Price: 349, burnOrProdTime: "35h" },
      { label: "280g 2-Wick", sku: null, retailPrice: 799, bulk20Price: null, bulk50Price: 579, burnOrProdTime: "50h" },
      { label: "420g 3-Wick", sku: null, retailPrice: 1149, bulk20Price: null, bulk50Price: 849, burnOrProdTime: "65h" },
    ],
  },
  {
    slug: "kashi",
    collectionSlug: "amber-apothecary-jars",
    cataloguePage: 22,
    name: "Kashi",
    subtitle: "Temple Jasmine & White Musk",
    description:
      "A serene sacred floral capturing dusk in Varanasi with Madurai mogra jasmine, champaca blossom, and soft white petal musk.",
    specifications: [
      { label: "Wax", value: "Paraffin-Soy Blend" },
      { label: "Vessel", value: "Amber Apothecary Glass" },
      { label: "Burn times", value: "35h / 48h / 62h" },
    ],
    optionsNote: null,
    moqNote: null,
    footnote: null,
    priceOnEnquiry: false,
    region: "Banaras",
    scentFamily: "Floral & Sacred",
    scentNotes: ["Madurai Mogra Jasmine", "Champaca Blossom", "White Petal Musk"],
    occasions: ["Festive & Diwali", "Wedding Favours", "Housewarming"],
    idealSpace: "Puja & Meditation",
    intensity: "Balanced",
    isFeatured: false,
    sortOrder: 18,
    variants: [
      { label: "180g 1-Wick", sku: null, retailPrice: 449, bulk20Price: null, bulk50Price: 319, burnOrProdTime: "35h" },
      { label: "280g 2-Wick", sku: null, retailPrice: 749, bulk20Price: null, bulk50Price: 549, burnOrProdTime: "48h" },
      { label: "420g 3-Wick", sku: null, retailPrice: 1099, bulk20Price: null, bulk50Price: 799, burnOrProdTime: "62h" },
    ],
  },
  {
    slug: "coorg-amber-jar",
    collectionSlug: "amber-apothecary-jars",
    cataloguePage: 23,
    name: "Coorg",
    subtitle: "Roasted Coffee & Cedarwood",
    description:
      "A bold dark gourmand crafted with freshly roasted Coorg Arabica coffee notes grounded by rich mocha and dry Atlas cedarwood.",
    specifications: [
      { label: "Wax", value: "100% Soy Wax" },
      { label: "Vessel", value: "Amber Apothecary Glass" },
      { label: "Burn times", value: "35h / 50h / 65h" },
    ],
    optionsNote: null,
    moqNote: null,
    footnote: null,
    priceOnEnquiry: false,
    region: "Coorg",
    scentFamily: "Spiced & Gourmand",
    scentNotes: ["Coorg Arabica Coffee", "Rich Mocha", "Atlas Cedarwood"],
    occasions: ["Corporate Gifting", "Housewarming"],
    idealSpace: "Evening Lounge",
    intensity: "Rich",
    isFeatured: false,
    sortOrder: 19,
    variants: [
      { label: "180g 1-Wick", sku: null, retailPrice: 499, bulk20Price: null, bulk50Price: 349, burnOrProdTime: "35h" },
      { label: "280g 2-Wick", sku: null, retailPrice: 799, bulk20Price: null, bulk50Price: 579, burnOrProdTime: "50h" },
      { label: "420g 3-Wick", sku: null, retailPrice: 1149, bulk20Price: null, bulk50Price: 849, burnOrProdTime: "65h" },
    ],
  },

  // Clear Glass Non-Layered Jar Candles (3)
  {
    slug: "udaipur",
    collectionSlug: "clear-glass-jars",
    cataloguePage: 25,
    name: "Udaipur",
    subtitle: "Damask Rose & White Tea",
    description:
      "Minimalist single-tone ivory wax in crystal- clear glass, diffusing crisp white tea leaves layered over delicate damask rose.",
    specifications: [
      { label: "Wax", value: "100% Soy Wax (Single-Tone Ivory)" },
      { label: "Vessel", value: "Clear Flint Tumbler" },
      { label: "Burn times", value: "35h / 50h / 65h" },
    ],
    optionsNote: null,
    moqNote: null,
    footnote: null,
    priceOnEnquiry: false,
    region: "Udaipur",
    scentFamily: "Floral & Sacred",
    scentNotes: ["White Tea Leaves", "Damask Rose"],
    occasions: ["Wedding Favours", "Housewarming", "Corporate Gifting"],
    idealSpace: "Festive Hosting",
    intensity: "Subtle",
    isFeatured: false,
    sortOrder: 20,
    variants: [
      { label: "180g 1-Wick", sku: null, retailPrice: 479, bulk20Price: null, bulk50Price: 329, burnOrProdTime: "35h" },
      { label: "280g 2-Wick", sku: null, retailPrice: 779, bulk20Price: null, bulk50Price: 559, burnOrProdTime: "50h" },
      { label: "420g 3-Wick", sku: null, retailPrice: 1129, bulk20Price: null, bulk50Price: 829, burnOrProdTime: "65h" },
    ],
  },
  {
    slug: "coorg-clear-jar",
    collectionSlug: "clear-glass-jars",
    cataloguePage: 26,
    name: "Coorg",
    subtitle: "Roasted Coffee & Vanilla Bean",
    description:
      "Creamy single-tone pour in contemporary clear glass, uniting aromatic roasted coffee with sweet, comforting vanilla bean.",
    specifications: [
      { label: "Wax", value: "100% Soy Wax (Single-Tone Cream)" },
      { label: "Vessel", value: "Clear Flint Tumbler" },
      { label: "Burn times", value: "35h / 50h / 65h" },
    ],
    optionsNote: null,
    moqNote: null,
    footnote: null,
    priceOnEnquiry: false,
    region: "Coorg",
    scentFamily: "Spiced & Gourmand",
    scentNotes: ["Roasted Coffee", "Vanilla Bean"],
    occasions: ["Housewarming", "Corporate Gifting"],
    idealSpace: "Evening Lounge",
    intensity: "Balanced",
    isFeatured: false,
    sortOrder: 21,
    variants: [
      { label: "180g 1-Wick", sku: null, retailPrice: 479, bulk20Price: null, bulk50Price: 329, burnOrProdTime: "35h" },
      { label: "280g 2-Wick", sku: null, retailPrice: 779, bulk20Price: null, bulk50Price: 559, burnOrProdTime: "50h" },
      { label: "420g 3-Wick", sku: null, retailPrice: 1129, bulk20Price: null, bulk50Price: 829, burnOrProdTime: "65h" },
    ],
  },
  {
    slug: "nilgiri",
    collectionSlug: "clear-glass-jars",
    cataloguePage: 27,
    name: "Nilgiri",
    subtitle: "Lemongrass & Eucalyptus",
    description:
      "A crisp, refreshing spa-inspired clear jar pairing wild lemongrass with cooling Nilgiri eucalyptus to invigorate workspaces and baths.",
    specifications: [
      { label: "Wax", value: "Soy-Paraffin Blend (Single-Tone Natural)" },
      { label: "Vessel", value: "Clear Flint Tumbler" },
      { label: "Burn times", value: "35h / 50h / 65h" },
    ],
    optionsNote: null,
    moqNote: null,
    footnote: null,
    priceOnEnquiry: false,
    region: "Nilgiri",
    scentFamily: "Fresh & Herbal",
    scentNotes: ["Wild Lemongrass", "Nilgiri Eucalyptus"],
    occasions: ["Corporate Gifting", "Daily Ritual", "Housewarming"],
    idealSpace: "Spa & Bath",
    intensity: "Balanced",
    isFeatured: false,
    sortOrder: 22,
    variants: [
      { label: "180g 1-Wick", sku: null, retailPrice: 479, bulk20Price: null, bulk50Price: 329, burnOrProdTime: "35h" },
      { label: "280g 2-Wick", sku: null, retailPrice: 779, bulk20Price: null, bulk50Price: 559, burnOrProdTime: "50h" },
      { label: "420g 3-Wick", sku: null, retailPrice: 1129, bulk20Price: null, bulk50Price: 829, burnOrProdTime: "65h" },
    ],
  },

  // Clear Glass Layered Jar Candles (3)
  {
    slug: "jaipur-sunset",
    collectionSlug: "clear-glass-layered-jars",
    cataloguePage: 29,
    name: "Jaipur Sunset",
    subtitle: "Saffron, Rose & Amber",
    description:
      "Hand-poured in two distinct ivory and terracotta-rose wax bands, releasing a warm royal blend of saffron, rose petals, and golden amber.",
    specifications: [
      { label: "Wax", value: "Soy-Paraffin Layered (Ivory & Terracotta Rose)" },
      { label: "Vessel", value: "Flint Tumbler" },
      { label: "Burn times", value: "36h / 52h / 66h" },
    ],
    optionsNote: null,
    moqNote: null,
    footnote: null,
    priceOnEnquiry: false,
    region: "Jaipur",
    scentFamily: "Floral & Sacred",
    scentNotes: ["Saffron", "Rose Petals", "Golden Amber"],
    occasions: ["Festive & Diwali", "Wedding Favours", "Housewarming"],
    idealSpace: "Festive Hosting",
    intensity: "Rich",
    isFeatured: true,
    sortOrder: 23,
    variants: [
      { label: "180g 1-Wick", sku: null, retailPrice: 529, bulk20Price: null, bulk50Price: 369, burnOrProdTime: "36h" },
      { label: "280g 2-Wick", sku: null, retailPrice: 829, bulk20Price: null, bulk50Price: 599, burnOrProdTime: "52h" },
      { label: "420g 3-Wick", sku: null, retailPrice: 1179, bulk20Price: null, bulk50Price: 869, burnOrProdTime: "66h" },
    ],
  },
  {
    slug: "malabar-spice",
    collectionSlug: "clear-glass-layered-jars",
    cataloguePage: 30,
    name: "Malabar Spice",
    subtitle: "Cinnamon, Coffee & Vanilla",
    description:
      "Visual espresso and cream wax layers that transition into a spiced café aroma of Ceylon cinnamon, dark coffee, and creamy vanilla.",
    specifications: [
      { label: "Wax", value: "Soy-Paraffin Layered (Espresso & Cream)" },
      { label: "Vessel", value: "Clear Flint Tumbler" },
      { label: "Burn times", value: "36h / 52h / 66h" },
    ],
    optionsNote: null,
    moqNote: null,
    footnote: null,
    priceOnEnquiry: false,
    region: "Malabar",
    scentFamily: "Spiced & Gourmand",
    scentNotes: ["Ceylon Cinnamon", "Dark Coffee", "Creamy Vanilla"],
    occasions: ["Corporate Gifting", "Housewarming", "Festive & Diwali"],
    idealSpace: "Evening Lounge",
    intensity: "Rich",
    isFeatured: false,
    sortOrder: 24,
    variants: [
      { label: "180g 1-Wick", sku: null, retailPrice: 529, bulk20Price: null, bulk50Price: 369, burnOrProdTime: "36h" },
      { label: "280g 2-Wick", sku: null, retailPrice: 829, bulk20Price: null, bulk50Price: 599, burnOrProdTime: "52h" },
      { label: "420g 3-Wick", sku: null, retailPrice: 1179, bulk20Price: null, bulk50Price: 869, burnOrProdTime: "66h" },
    ],
  },
  {
    slug: "banaras-festive",
    collectionSlug: "clear-glass-layered-jars",
    cataloguePage: 31,
    name: "Banaras Festive",
    subtitle: "Marigold, Sandalwood & Jasmine",
    description:
      "Celebratory saffron-gold and ivory wax strata infused with festive marigold, temple jasmine, and grounding sandalwood.",
    specifications: [
      { label: "Wax", value: "Soy-Paraffin Layered (Saffron Gold & Ivory)" },
      { label: "Vessel", value: "Clear Flint Tumbler" },
      { label: "Burn times", value: "36h / 52h / 66h" },
    ],
    optionsNote: null,
    moqNote: null,
    footnote: null,
    priceOnEnquiry: false,
    region: "Banaras",
    scentFamily: "Floral & Sacred",
    scentNotes: ["Festive Marigold", "Temple Jasmine", "Sandalwood"],
    occasions: ["Festive & Diwali", "Wedding Favours", "Haldi & Mehendi"],
    idealSpace: "Puja & Meditation",
    intensity: "Rich",
    isFeatured: true,
    sortOrder: 25,
    variants: [
      { label: "180g 1-Wick", sku: null, retailPrice: 529, bulk20Price: null, bulk50Price: 369, burnOrProdTime: "36h" },
      { label: "280g 2-Wick", sku: null, retailPrice: 829, bulk20Price: null, bulk50Price: 599, burnOrProdTime: "52h" },
      { label: "420g 3-Wick", sku: null, retailPrice: 1179, bulk20Price: null, bulk50Price: 869, burnOrProdTime: "66h" },
    ],
  },
];

async function seed() {
  await ensureDatabaseTables();
  const now = new Date().toISOString();

  const collectionIdBySlug = new Map<string, number>();

  for (const col of SEED_COLLECTIONS) {
    await db
      .insert(collections)
      .values({
        slug: col.slug,
        name: col.name,
        tagline: col.tagline,
        description: col.description,
        heroImage: col.heroImage,
        sortOrder: col.sortOrder,
        createdAt: now,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: collections.slug,
        set: {
          name: col.name,
          tagline: col.tagline,
          description: col.description,
          heroImage: col.heroImage,
          sortOrder: col.sortOrder,
          updatedAt: now,
        },
      });

    const [row] = await db
      .select({ id: collections.id })
      .from(collections)
      .where(eq(collections.slug, col.slug))
      .limit(1);

    if (!row) {
      throw new Error(`Failed to resolve collection id for ${col.slug}`);
    }
    collectionIdBySlug.set(col.slug, row.id);
  }

  let variantTotal = 0;

  for (const prod of SEED_PRODUCTS) {
    const collectionId = collectionIdBySlug.get(prod.collectionSlug);
    if (!collectionId) {
      throw new Error(`Unknown collection slug: ${prod.collectionSlug}`);
    }

    const bannerImage = `/images/products/${prod.slug}-banner.webp`;
    const cardImage = `/images/products/${prod.slug}-card.webp`;
    const altImage = `/images/products/${prod.slug}-alt.webp`;

    await db
      .insert(products)
      .values({
        slug: prod.slug,
        collectionId,
        cataloguePage: prod.cataloguePage,
        name: prod.name,
        subtitle: prod.subtitle,
        description: prod.description,
        specificationsJson: JSON.stringify(prod.specifications),
        optionsNote: prod.optionsNote,
        moqNote: prod.moqNote,
        footnote: prod.footnote,
        priceOnEnquiry: prod.priceOnEnquiry,
        region: prod.region,
        scentFamily: prod.scentFamily,
        scentNotesJson: JSON.stringify(prod.scentNotes),
        occasionsJson: JSON.stringify(prod.occasions),
        idealSpace: prod.idealSpace,
        intensity: prod.intensity,
        bannerImage,
        cardImage,
        altImage,
        isFeatured: prod.isFeatured,
        isActive: true,
        sortOrder: prod.sortOrder,
        createdAt: now,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: products.slug,
        set: {
          collectionId,
          cataloguePage: prod.cataloguePage,
          name: prod.name,
          subtitle: prod.subtitle,
          description: prod.description,
          specificationsJson: JSON.stringify(prod.specifications),
          optionsNote: prod.optionsNote,
          moqNote: prod.moqNote,
          footnote: prod.footnote,
          priceOnEnquiry: prod.priceOnEnquiry,
          region: prod.region,
          scentFamily: prod.scentFamily,
          scentNotesJson: JSON.stringify(prod.scentNotes),
          occasionsJson: JSON.stringify(prod.occasions),
          idealSpace: prod.idealSpace,
          intensity: prod.intensity,
          bannerImage,
          cardImage,
          altImage,
          isFeatured: prod.isFeatured,
          isActive: true,
          sortOrder: prod.sortOrder,
          updatedAt: now,
        },
      });

    const [productRow] = await db
      .select({ id: products.id })
      .from(products)
      .where(eq(products.slug, prod.slug))
      .limit(1);

    if (!productRow) {
      throw new Error(`Failed to resolve product id for ${prod.slug}`);
    }

    await db
      .delete(productVariants)
      .where(eq(productVariants.productId, productRow.id));

    for (let i = 0; i < prod.variants.length; i += 1) {
      const v = prod.variants[i];
      await db.insert(productVariants).values({
        productId: productRow.id,
        label: v.label,
        sku: v.sku,
        retailPrice: v.retailPrice,
        bulk20Price: v.bulk20Price,
        bulk50Price: v.bulk50Price,
        burnOrProdTime: v.burnOrProdTime,
        sortOrder: i + 1,
      });
      variantTotal += 1;
    }
  }

  console.log(
    `Seeded ${SEED_COLLECTIONS.length} collections, ${SEED_PRODUCTS.length} products, and ${variantTotal} variants.`
  );
  client.close();
}

seed().catch((err) => {
  console.error("Database seed failed:", err);
  client.close();
  process.exit(1);
});
