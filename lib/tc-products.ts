export interface TCVariant {
  sku: string
  label: string
}

export interface TCColorVariant {
  key: string
  label: string
  imageUrl: string
  swatch: string
}

export interface TCCustomization {
  enabled: boolean
  feeMinor: number
  namePlaceholder: string
  rankOptions: string[]
}

export interface TCSleeveVariant {
  key: 'short' | 'long'
  label: string
  colorVariants: TCColorVariant[]
  imageUrl: string
}

export interface TCProduct {
  slug: string
  name: string
  tagline: string
  description: string[]
  priceMinor: number
  regularPriceMinor?: number
  shippingMinor: number
  imageUrl: string | null
  variants: TCVariant[]
  colorVariants?: TCColorVariant[]
  sleeveVariants?: TCSleeveVariant[]
  customization?: TCCustomization
  note?: string
  hidden?: boolean
  category: 'training' | 'apparel'
  subcategory: 'adult' | 'youth'
}

function sizes(labels: string[]): TCVariant[] {
  return labels.map((label) => ({ sku: label, label }))
}

const ADULT_SIZES = sizes(['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'])
const KIDS_SIZES = sizes(['XS', 'S', 'M', 'L', 'XL'])
const APPAREL_SIZES = sizes(['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'])
const YOUTH_APPAREL_SIZES = sizes(['XS', 'S', 'M', 'L', 'XL'])

const ONE_SIZE = sizes(['One size'])

const TEE_COLORS: TCColorVariant[] = [
  { key: 'black', label: 'Black', imageUrl: '/tshirt-black.png', swatch: '#1a1a1a' },
  { key: 'dark-heather-grey', label: 'Dark Heather Grey', imageUrl: '/tshirt-grey.png', swatch: '#4a4a4a' },
  { key: 'heather-columbia-blue', label: 'Heather Columbia Blue', imageUrl: '/tshirt-blue.png', swatch: '#6fa8dc' },
]

// Gi sizes — Standard, Husky, Tall, Female (no Fitted), Kids
const GI_ADULT_SIZES = sizes([
  'A00','A0','A1','A2','A3','A4','A5',
  'A0H','A1H','A2H','A3H','A4H',
  'A1T','A2T','A3T',
  'F1','F2','F3',
])
const GI_KIDS_SIZES = sizes(['M000','M00','M0','M1','M2','M3','M4'])

const GI_COLORS: TCColorVariant[] = [
  { key: 'white', label: 'White', imageUrl: '/gi-white.jpg', swatch: '#f5f5f0' },
  { key: 'blue',  label: 'Royal Blue', imageUrl: '/gi-blue.jpg',  swatch: '#1f3a93' },
  { key: 'black', label: 'Black', imageUrl: '/gi-black.jpg', swatch: '#1a1a1a' },
]

export const TC_PRODUCTS: TCProduct[] = [
  {
    slug: 'adult-rashguard',
    name: 'Square C Rashguard',
    tagline: 'Competition-cut compression rashguard. Choose your sleeve length and rank color.',
    description: [
      'Competition-cut compression rashguard in the 2026 Team Curran design.',
      'Available in short sleeve and long sleeve. Select the color that matches your belt rank.',
    ],
    priceMinor: 4995,
    shippingMinor: 1000,
    imageUrl: '/rashguards/rashguard-nonranked-black.png',
    sleeveVariants: [
      {
        key: 'short',
        label: 'Short Sleeve',
        imageUrl: '/rashguards/rashguard-nonranked-black.png',
        colorVariants: [
          { key: 'nonranked-black', label: 'Non-Ranked Black', imageUrl: '/rashguards/rashguard-nonranked-black.png', swatch: '#374151' },
          { key: 'nonranked-white', label: 'Non-Ranked White', imageUrl: '/rashguards/rashguard-nonranked-white.png', swatch: '#e5e7eb' },
          { key: 'white-belt',      label: 'White Belt',       imageUrl: '/rashguards/rashguard-white-belt.png',     swatch: '#f3f4f6' },
          { key: 'blue-belt',       label: 'Blue Belt',        imageUrl: '/rashguards/rashguard-blue.png',           swatch: '#2563eb' },
          { key: 'purple-belt',     label: 'Purple Belt',      imageUrl: '/rashguards/rashguard-purple.png',         swatch: '#7c3aed' },
          { key: 'brown-belt',      label: 'Brown Belt',       imageUrl: '/rashguards/rashguard-brown.png',          swatch: '#78350f' },
          { key: 'black-belt',      label: 'Black Belt',       imageUrl: '/rashguards/rashguard-black-belt.png',     swatch: '#dc2626' },
        ],
      },
      {
        key: 'long',
        label: 'Long Sleeve',
        imageUrl: '/rashguards/rashguard-ls-nonranked-black.png',
        colorVariants: [
          { key: 'nonranked-black', label: 'Non-Ranked Black', imageUrl: '/rashguards/rashguard-ls-nonranked-black.png', swatch: '#374151' },
          { key: 'nonranked-white', label: 'Non-Ranked White', imageUrl: '/rashguards/rashguard-ls-nonranked-white.png', swatch: '#f3f4f6' },
          { key: 'white-belt',      label: 'White Belt',       imageUrl: '/rashguards/rashguard-ls-white-belt.png',     swatch: '#e5e7eb' },
          { key: 'blue-belt',       label: 'Blue Belt',        imageUrl: '/rashguards/rashguard-ls-blue-belt.png',      swatch: '#2563eb' },
          { key: 'purple-belt',     label: 'Purple Belt',      imageUrl: '/rashguards/rashguard-ls-purple-belt.png',    swatch: '#7c3aed' },
          { key: 'brown-belt',      label: 'Brown Belt',       imageUrl: '/rashguards/rashguard-ls-brown-belt.png',     swatch: '#78350f' },
          { key: 'black-belt',      label: 'Black Belt',       imageUrl: '/rashguards/rashguard-ls-black-belt.png',     swatch: '#dc2626' },
        ],
      },
    ],
    variants: ADULT_SIZES,
    category: 'training',
    subcategory: 'adult',
  },
  {
    slug: 'kids-rashguard',
    name: 'Square C Kids Rashguard',
    tagline: 'Youth compression rashguard. Choose your rank color.',
    description: ['Youth compression rashguard in the 2026 Team Curran design.'],
    priceMinor: 4495,
    shippingMinor: 1000,
    imageUrl: '/rashguards/rashguard-nonranked-black.png',
    colorVariants: [
      { key: 'black', label: 'Black', imageUrl: '/rashguards/rashguard-nonranked-black.png', swatch: '#374151' },
      { key: 'white', label: 'White', imageUrl: '/rashguards/rashguard-nonranked-white.png', swatch: '#e5e7eb' },
    ],
    variants: KIDS_SIZES,
    category: 'training',
    subcategory: 'youth',
  },
  {
    slug: 'adult-shorts',
    name: 'Adult Grappling Shorts',
    tagline: 'No-gi grappling shorts with a flexible 4-way stretch panel.',
    description: ['No-gi grappling shorts with a flexible 4-way stretch panel.'],
    priceMinor: 4995,
    shippingMinor: 1000,
    imageUrl: '/shorts.png',
    variants: ADULT_SIZES,
    category: 'training',
    subcategory: 'adult',
  },
  {
    slug: 'kids-shorts',
    name: 'Kids Grappling Shorts',
    tagline: 'Youth no-gi grappling shorts built to move.',
    description: ['Youth no-gi grappling shorts built to move.'],
    priceMinor: 4495,
    shippingMinor: 1000,
    imageUrl: '/shorts.png',
    variants: KIDS_SIZES,
    category: 'training',
    subcategory: 'youth',
  },
  {
    slug: 'tc-gi-adult',
    note: "Don't see your size in stock? Email Chuck@teamcurran.com to order.",
    name: 'Competition Gi — Adult',
    tagline: 'Pearl-weave jacket, ripstop pant. IBJJF competition-legal cut.',
    description: [
      '450gsm pearl-weave jacket with reinforced seams and a ripstop pant.',
      'IBJJF competition-legal cut, pre-shrunk, with embroidered Team Curran detailing.',
      'Available in Standard, Husky, Tall, and Female fits.',
    ],
    priceMinor: 16900,
    shippingMinor: 1500,
    imageUrl: '/gi-white.jpg',
    colorVariants: GI_COLORS,
    variants: GI_ADULT_SIZES,
    category: 'training',
    subcategory: 'adult',
  },
  {
    slug: 'tc-gi-kids',
    note: "Don't see your size in stock? Email Chuck@teamcurran.com to order.",
    name: 'Competition Gi — Kids',
    tagline: 'Pearl-weave jacket, ripstop pant. Built for young competitors.',
    description: [
      '450gsm pearl-weave jacket with reinforced seams and a ripstop pant.',
      'IBJJF competition-legal cut with embroidered Team Curran detailing.',
    ],
    priceMinor: 12900,
    shippingMinor: 1500,
    imageUrl: '/gi-white.jpg',
    colorVariants: GI_COLORS,
    variants: GI_KIDS_SIZES,
    category: 'training',
    subcategory: 'youth',
  },
  // ── Apparel ────────────────────────────────────────────────
  {
    slug: 'tc-tee',
    name: 'Adult T-Shirt',
    tagline: 'Official Team Curran gear. Soft CVC tee in three colorways.',
    description: ['Rep the team in official Team Curran gear. Next Level Unisex CVC Tee featuring the Team Curran logo. Available in Black, Dark Heather Grey, and Heather Columbia Blue.'],
    priceMinor: 2995,
    shippingMinor: 1000,
    imageUrl: '/tshirt-black.png',
    colorVariants: TEE_COLORS,
    variants: APPAREL_SIZES,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'tc-kids-tee',
    name: 'Youth T-Shirt',
    tagline: 'Official Team Curran gear for young athletes.',
    description: ['Get your kid repping the team. Hanes Youth Essential-T featuring the Team Curran logo. Black only.'],
    priceMinor: 2495,
    shippingMinor: 1000,
    imageUrl: '/tshirt-black.png',
    variants: YOUTH_APPAREL_SIZES,
    category: 'apparel',
    subcategory: 'youth',
  },
  {
    slug: 'tc-crewneck',
    name: 'Adult Crew Neck',
    tagline: 'Official Team Curran gear. Classic fleece crew neck.',
    description: ['Rep the team year-round. Fleece crew neck sweatshirt featuring the Team Curran logo. Black only.'],
    priceMinor: 4995,
    shippingMinor: 1000,
    imageUrl: '/crewneck.png',
    variants: APPAREL_SIZES,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'tc-hoodie',
    name: 'Adult Hoodie',
    tagline: 'Official Team Curran gear. Fleece pullover hoodie.',
    description: ['Stay warm repping the team. Tultex Unisex Fleece Hooded Sweatshirt featuring the Team Curran logo. Black only.'],
    priceMinor: 5495,
    shippingMinor: 1000,
    imageUrl: '/hoodie.png',
    variants: APPAREL_SIZES,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'tc-zip-hoodie',
    name: 'Adult Zip Hoodie',
    tagline: 'Official Team Curran gear. Full-zip fleece hoodie.',
    description: ['The go-to after training. Full-zip fleece hoodie featuring the Team Curran logo. Black only.'],
    priceMinor: 5495,
    shippingMinor: 1000,
    imageUrl: '/zip-hoodie.png',
    variants: APPAREL_SIZES,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'tc-kids-hoodie',
    name: 'Youth Hoodie',
    tagline: 'Official Team Curran gear for young athletes.',
    description: ['Keep young athletes repping the team. Gildan Youth Softstyle® Midweight Hooded Sweatshirt featuring the Team Curran logo. Black only.'],
    priceMinor: 4495,
    shippingMinor: 1000,
    imageUrl: '/hoodie.png',
    variants: YOUTH_APPAREL_SIZES,
    category: 'apparel',
    subcategory: 'youth',
  },
  {
    slug: 'tc-joggers',
    name: 'Adult Joggers',
    tagline: 'Official Team Curran gear. Comfortable urban joggers.',
    description: ['Train in style or wear them anywhere. Lane Seven Unisex Urban Joggers featuring the Team Curran logo.'],
    priceMinor: 4995,
    shippingMinor: 1000,
    imageUrl: '/sweatpants.png',
    variants: APPAREL_SIZES,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'tc-kids-joggers',
    name: 'Youth Joggers',
    tagline: 'Official Team Curran gear for young athletes.',
    description: ['Keep young athletes comfortable and repping the team. Gildan Youth Heavy Blend™ Sweatpants featuring the Team Curran logo.'],
    priceMinor: 4495,
    shippingMinor: 1000,
    imageUrl: '/sweatpants.png',
    variants: YOUTH_APPAREL_SIZES,
    category: 'apparel',
    subcategory: 'youth',
  },
  {
    slug: 'tc-jacket',
    name: 'Adult Jacket',
    tagline: 'Official Team Curran gear. Fleece-lined nylon jacket.',
    description: ['The premium piece of the collection. Harriton Unisex Fleece Lined Nylon Jacket featuring the Team Curran logo. Black only.'],
    priceMinor: 9495,
    shippingMinor: 1000,
    imageUrl: '/jacket.png',
    variants: APPAREL_SIZES,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'classic-rashguard',
    name: 'Classic Long Sleeve Rashguard',
    tagline: 'Earlier Team Curran long sleeve in belt colors.',
    description: ['Earlier Team Curran long sleeve rashguard in belt colors. Limited to what is on hand.'],
    priceMinor: 5495,
    shippingMinor: 1000,
    imageUrl: null,
    colorVariants: [{ key: 'blue-belt', label: 'Blue Belt', imageUrl: '', swatch: '#2563eb' }, { key: 'purple-belt', label: 'Purple Belt', imageUrl: '', swatch: '#7c3aed' }, { key: 'black-belt', label: 'Black Belt', imageUrl: '', swatch: '#dc2626' }],
    variants: ADULT_SIZES,
    category: 'training',
    subcategory: 'adult',
  },
  {
    slug: 'box-rashguard',
    name: 'Box Logo Rashguard',
    tagline: 'Passion, Persistence, Perfection.',
    description: ['Box logo compression rashguard with Pedro Sauer Association sleeves.'],
    priceMinor: 5495,
    shippingMinor: 1000,
    imageUrl: '/shop/rashguard-box-logo-black.jpg',
    sleeveVariants: [{ key: 'short', label: 'Short Sleeve', imageUrl: '/shop/rashguard-box-logo-black.jpg', colorVariants: [{ key: 'black', label: 'Black', imageUrl: '/shop/rashguard-box-logo-black.jpg', swatch: '#111111' }, { key: 'grey', label: 'Grey', imageUrl: '/shop/rashguard-box-logo-grey.jpg', swatch: '#4b5563' }] }],
    variants: ADULT_SIZES,
    category: 'training',
    subcategory: 'adult',
  },
  {
    slug: 'circle-shorts',
    name: 'Circle Logo Grappling Shorts',
    tagline: 'Official Team Curran gear.',
    description: ['Official Team Curran gear.'],
    priceMinor: 4995,
    shippingMinor: 1000,
    imageUrl: '/shop/circle-shorts.jpg',
    variants: ADULT_SIZES,
    category: 'training',
    subcategory: 'adult',
  },
  {
    slug: 'box-hoodie',
    name: 'Box Logo Hoodie',
    tagline: 'Official Team Curran gear.',
    description: ['Official Team Curran gear.'],
    priceMinor: 4995,
    shippingMinor: 1000,
    imageUrl: '/shop/box-hoodie-grey.jpg',
    colorVariants: [{ key: 'grey', label: 'Grey', imageUrl: '/shop/box-hoodie-grey.jpg', swatch: '#3f3f46' }],
    variants: APPAREL_SIZES,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'globe-hoodie',
    name: 'Competition Team Hoodie',
    tagline: 'Official Team Curran gear.',
    description: ['Official Team Curran gear.'],
    priceMinor: 4995,
    shippingMinor: 1000,
    imageUrl: '/shop/globe-hoodie.jpg',
    variants: APPAREL_SIZES,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'sauer-crew',
    name: 'Pedro Sauer Team Crew Neck',
    tagline: 'Official Team Curran gear.',
    description: ['Official Team Curran gear.'],
    priceMinor: 4495,
    shippingMinor: 1000,
    imageUrl: '/shop/sauer-crew-tan.jpg',
    colorVariants: [{ key: 'tan', label: 'Tan', imageUrl: '/shop/sauer-crew-tan.jpg', swatch: '#c4a873' }, { key: 'black', label: 'Black', imageUrl: '/shop/sauer-crew-black.jpg', swatch: '#111111' }],
    variants: APPAREL_SIZES,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'sauer-longsleeve',
    name: 'Pedro Sauer Team Long Sleeve Tee',
    tagline: 'Official Team Curran gear.',
    description: ['Official Team Curran gear.'],
    priceMinor: 3495,
    shippingMinor: 1000,
    imageUrl: '/shop/sauer-longsleeve.jpg',
    colorVariants: [{ key: 'light-blue', label: 'Light Blue', imageUrl: '/shop/sauer-longsleeve.jpg', swatch: '#7aa7e0' }],
    variants: APPAREL_SIZES,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'hat-legacy',
    name: 'Box Logo Legacy Tact Hat',
    tagline: 'Official Team Curran gear.',
    description: ['Official Team Curran gear.'],
    priceMinor: 2500,
    shippingMinor: 1000,
    imageUrl: '/shop/hat-legacy.jpg',
    variants: ONE_SIZE,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'hat-crown',
    name: 'JCI Crown Logo Trucker Hat',
    tagline: 'Official Team Curran gear.',
    description: ['Official Team Curran gear.'],
    priceMinor: 3000,
    shippingMinor: 1000,
    imageUrl: '/shop/hat-crown.jpg',
    variants: ONE_SIZE,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'hat-floatable',
    name: 'Box Logo Floatable Hat',
    tagline: 'Official Team Curran gear.',
    description: ['Official Team Curran gear.'],
    priceMinor: 3500,
    shippingMinor: 1000,
    imageUrl: '/shop/hat-floatable.jpg',
    variants: ONE_SIZE,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'hat-imperial',
    name: 'Box Logo Imperial Trucker Hat',
    tagline: 'Official Team Curran gear.',
    description: ['Official Team Curran gear.'],
    priceMinor: 2500,
    shippingMinor: 1000,
    imageUrl: '/shop/hat-imperial.jpg',
    variants: ONE_SIZE,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'patch-small',
    name: 'Team Curran Patch, Small',
    tagline: 'Official Team Curran gear.',
    description: ['Official Team Curran gear.'],
    priceMinor: 699,
    shippingMinor: 1000,
    imageUrl: '/shop/patch-team-curran-small.jpg',
    variants: ONE_SIZE,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'patch-back',
    name: 'Team Curran Back Patch',
    tagline: 'Official Team Curran gear.',
    description: ['Official Team Curran gear.'],
    priceMinor: 1299,
    shippingMinor: 1000,
    imageUrl: '/shop/patch-team-curran-large.jpg',
    variants: ONE_SIZE,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'patch-sauer',
    name: 'Pedro Sauer Association Patch',
    tagline: 'Official Team Curran gear.',
    description: ['Official Team Curran gear.'],
    priceMinor: 699,
    shippingMinor: 1000,
    imageUrl: '/shop/patch-pedro-sauer.jpg',
    variants: ONE_SIZE,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'hex-hoodie',
    name: 'Hexagon Curran Hoodie',
    tagline: 'Official Team Curran gear.',
    description: ['Official Team Curran gear.'],
    priceMinor: 4995,
    shippingMinor: 1000,
    imageUrl: '/shop/box-hoodie-grey.jpg',
    hidden: true,
    variants: APPAREL_SIZES,
    category: 'apparel',
    subcategory: 'adult',
  },
  {
    slug: 'hex-tee',
    name: 'Hexagon Curran T-Shirt',
    tagline: 'Official Team Curran gear.',
    description: ['Official Team Curran gear.'],
    priceMinor: 2995,
    shippingMinor: 1000,
    imageUrl: '/shop/box-hoodie-grey.jpg',
    hidden: true,
    variants: APPAREL_SIZES,
    category: 'apparel',
    subcategory: 'adult',
  },
]

export function money(minor: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(minor / 100)
}

export function discounted(minor: number, pct: number): number {
  if (pct <= 0) return minor
  return Math.round(minor * (100 - pct) / 100)
}
