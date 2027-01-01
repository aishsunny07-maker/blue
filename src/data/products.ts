/**
 * Product catalog for Blue Heaven.
 *
 * HOW TO EDIT PRODUCTS:
 * 1. Replace the placeholder studio images below by importing your own photos
 *    from `src/assets/images/` or placing direct image URLs in `images: [...]`.
 * 2. Edit names, prices (in INR), descriptions, colour swatches, and flags
 *    (`isBestseller`, `isNew`) directly in the `PRODUCTS` array.
 * 3. Keep `slug` unique and URL-friendly (lowercase words separated by hyphens).
 */

import clipsImg from '../assets/images/clips_barrettes_1798814384390.jpg';
import clawClipsImg from '../assets/images/claw_clips_1798814385231.jpg';
import scrunchiesImg from '../assets/images/silk_scrunchies_1798814385803.jpg';
import headbandsImg from '../assets/images/satin_headbands_1798814386050.jpg';
import hairTiesImg from '../assets/images/hair_ties_ribbons_1798814386833.jpg';
import bridalImg from '../assets/images/bridal_hair_vine_1798814387536.jpg';

export type CategoryName =
  | 'Clips'
  | 'Claw Clips'
  | 'Scrunchies'
  | 'Headbands'
  | 'Hair Ties'
  | 'Bridal Accessories';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryName;
  price: number;
  shortDescription: string;
  description: string;
  material: string;
  dimensions: string;
  care: string;
  images: string[];
  colors: ProductColor[];
  isBestseller?: boolean;
  isNew?: boolean;
  inStock: boolean;
}

export interface CategoryInfo {
  name: CategoryName;
  slug: string;
  description: string;
  image: string;
}

/** Shared placeholder photography exported for hero & editorial layouts */
export const STORE_IMAGES = {
  clips: clipsImg,
  clawClips: clawClipsImg,
  scrunchies: scrunchiesImg,
  headbands: headbandsImg,
  hairTies: hairTiesImg,
  bridal: bridalImg,
} as const;

export const CATEGORIES: CategoryInfo[] = [
  {
    name: 'Clips',
    slug: 'clips',
    description: 'Pearl barrettes and smooth enamel snap clips.',
    image: clipsImg,
  },
  {
    name: 'Claw Clips',
    slug: 'claw-clips',
    description: 'Sculptural acetate holds for effortless updos.',
    image: clawClipsImg,
  },
  {
    name: 'Scrunchies',
    slug: 'scrunchies',
    description: 'Soft silk-finish folds gentle on every strand.',
    image: scrunchiesImg,
  },
  {
    name: 'Headbands',
    slug: 'headbands',
    description: 'Padded satin and velvet bands with subtle sheen.',
    image: headbandsImg,
  },
  {
    name: 'Hair Ties',
    slug: 'hair-ties',
    description: 'Braided elastics, bows, and charm ponytail holders.',
    image: hairTiesImg,
  },
  {
    name: 'Bridal Accessories',
    slug: 'bridal-accessories',
    description: 'Pearl vines and leaf pins for celebratory styling.',
    image: bridalImg,
  },
];

export const PRODUCTS: Product[] = [
  // ── Clips ──────────────────────────────────────────────────────────────────
  {
    id: 'bh-clip-01',
    slug: 'celeste-pearl-barrette-trio',
    name: 'Celeste Pearl Barrette Trio',
    category: 'Clips',
    price: 549,
    shortDescription: 'Three slim gold-tone hair slides lined with faux pearls.',
    description:
      'Designed for neat side sweeps and delicate half-up styles, the Celeste Trio pairs smooth gold-tone alloy bases with lustrous pearl accents that lie flat without pulling.',
    material: 'Gold-tone zinc alloy, glass faux pearls',
    dimensions: 'Length 6 cm – 7.5 cm (set of 3)',
    care: 'Keep away from perfume and moisture. Wipe gently with a dry soft cloth.',
    images: [clipsImg, bridalImg],
    colors: [
      { name: 'Ivory Pearl & Gold', hex: '#EDE7DC' },
      { name: 'Powder Blue & Gold', hex: '#9BBCD8' },
    ],
    isBestseller: true,
    inStock: true,
  },
  {
    id: 'bh-clip-02',
    slug: 'sky-enamel-snap-clip-set',
    name: 'Sky Enamel Snap Clip Set',
    category: 'Clips',
    price: 399,
    shortDescription: 'Matte enamel tear-drop clips with polished gold centres.',
    description:
      'Everyday hair clips reimagined in calm coastal hues. The rounded clasp edge glides effortlessly over bangs and flyaways for a tidy, crease-free hold from morning to evening.',
    material: 'Enamel-coated metal with spring snap clasp',
    dimensions: 'Length 6.5 cm (set of 3)',
    care: 'Store flat inside the pouch provided to prevent surface scratches.',
    images: [clipsImg, clawClipsImg],
    colors: [
      { name: 'Powder Blue', hex: '#94B4D1' },
      { name: 'Ivory Cream', hex: '#EFEBE2' },
      { name: 'Deep Navy', hex: '#1B2F4D' },
    ],
    isNew: true,
    inStock: true,
  },

  // ── Claw Clips ─────────────────────────────────────────────────────────────
  {
    id: 'bh-claw-01',
    slug: 'nube-sculpted-acetate-claw',
    name: 'Nube Sculpted Acetate Claw',
    category: 'Claw Clips',
    price: 499,
    shortDescription: 'Medium-large curved claw clip with a balanced metal spring.',
    description:
      'Cut from smooth marbled cellulose acetate with rounded teeth that grip comfortably against the scalp. Sized for French twists, full buns, and easy everyday updos.',
    material: 'Cellulose acetate, rust-resistant brass spring',
    dimensions: '10.5 cm × 4.8 cm',
    care: 'Avoid dropping on hard tiled surfaces. Rinse occasionally with mild water and dry.',
    images: [clawClipsImg, clipsImg],
    colors: [
      { name: 'Powder Blue', hex: '#88A9C8' },
      { name: 'Pearl Ivory', hex: '#EAE3D6' },
      { name: 'Amber Gold Tortoise', hex: '#7A5430' },
    ],
    isBestseller: true,
    inStock: true,
  },
  {
    id: 'bh-claw-02',
    slug: 'aurelia-tortoise-foil-claw',
    name: 'Aurelia Tortoise Foil Claw',
    category: 'Claw Clips',
    price: 649,
    shortDescription: 'Wide-jaw tortoiseshell clip suspended with delicate gold flecks.',
    description:
      'A slightly deeper arch accommodates thick and long hair cleanly. Subtle gold foil suspended inside warm acetate catches natural light without overpowering your outfit.',
    material: 'Hand-finished acetate with gold foil inlay',
    dimensions: '11.5 cm × 5.2 cm',
    care: 'Keep away from direct heat styling tools and hairsprays.',
    images: [clawClipsImg, hairTiesImg],
    colors: [
      { name: 'Tortoise & Gold', hex: '#6B4728' },
      { name: 'Pearl Ivory', hex: '#E9E2D4' },
    ],
    isNew: true,
    inStock: true,
  },

  // ── Scrunchies ─────────────────────────────────────────────────────────────
  {
    id: 'bh-scrunchie-01',
    slug: 'serene-silk-scrunchie-pack',
    name: 'Serene Silk Scrunchie Pack',
    category: 'Scrunchies',
    price: 699,
    shortDescription: 'Set of three plush satin-silk scrunchies in signature shades.',
    description:
      'Tailored with generous fabric gathers and a supple inner elastic to help reduce tension and hair creases. Includes one Powder Blue, one Champagne Ivory, and one Deep Navy scrunchie.',
    material: '100% smooth mulberry silk-satin shell, soft woven elastic',
    dimensions: 'Outer diameter 11 cm (set of 3)',
    care: 'Hand wash cold with mild soap and air dry flat in shade.',
    images: [scrunchiesImg, hairTiesImg],
    colors: [
      { name: 'Signature Trio', hex: '#9BBBD6' },
      { name: 'Champagne Ivory', hex: '#E8DAC6' },
      { name: 'Deep Navy', hex: '#14233C' },
    ],
    isBestseller: true,
    inStock: true,
  },
  {
    id: 'bh-scrunchie-02',
    slug: 'cloud-oversized-satin-scrunchie',
    name: 'Cloud Oversized Satin Scrunchie',
    category: 'Scrunchies',
    price: 349,
    shortDescription: 'Voluminous single scrunchie crafted for low buns and ponytails.',
    description:
      'Lightweight yet full-bodied, the Cloud Scrunchie lends soft drape and quiet sheen to relaxed buns. Gentle enough to wear overnight or slipped comfortably around the wrist.',
    material: 'Lustrous satin blend with covered inner band',
    dimensions: 'Outer diameter 14 cm (single piece)',
    care: 'Gentle hand wash in cool water; do not wring.',
    images: [scrunchiesImg, headbandsImg],
    colors: [
      { name: 'Powder Blue', hex: '#9FBED9' },
      { name: 'Ivory Silk', hex: '#EFE9DE' },
      { name: 'Midnight Navy', hex: '#162742' },
    ],
    inStock: true,
  },

  // ── Headbands ──────────────────────────────────────────────────────────────
  {
    id: 'bh-band-01',
    slug: 'pearl-scatter-padded-headband',
    name: 'Pearl Scatter Padded Headband',
    category: 'Headbands',
    price: 899,
    shortDescription: 'Cushioned satin band dotted by hand with delicate pearls.',
    description:
      'Wrapped over a flexible arch with soft fabric-covered tips so it sits comfortably behind the ears all day. Scattered pearls add understated elegance for brunches, dinners, and festive gatherings.',
    material: 'Padded satin or velvet over flexible band, faux pearls',
    dimensions: 'Band width 3.8 cm · Height 1.6 cm',
    care: 'Spot clean lightly with a damp cloth and store upright.',
    images: [headbandsImg, clipsImg],
    colors: [
      { name: 'Ivory Satin', hex: '#EDE7DB' },
      { name: 'Powder Blue Velvet', hex: '#7FA1C1' },
    ],
    isBestseller: true,
    inStock: true,
  },
  {
    id: 'bh-band-02',
    slug: 'velour-mist-comfort-headband',
    name: 'Velour Mist Comfort Headband',
    category: 'Headbands',
    price: 749,
    shortDescription: 'Plush velvet headband with subtle sheen and gentle grip.',
    description:
      'Finished in soft matte-pile velvet that adds subtle texture to straight, wavy, or coiled hair. Balanced padding creates a gentle lift at the crown without pinching at the temples.',
    material: 'Cotton-blend velvet exterior, cushioned inner core',
    dimensions: 'Band width 3.2 cm · Flexible one size',
    care: 'Brush lightly with a soft lint brush and avoid soaking.',
    images: [headbandsImg, scrunchiesImg],
    colors: [
      { name: 'Powder Blue', hex: '#7CA0C0' },
      { name: 'Deep Navy', hex: '#192C4A' },
      { name: 'Ivory', hex: '#EAE3D5' },
    ],
    isNew: true,
    inStock: true,
  },

  // ── Hair Ties ──────────────────────────────────────────────────────────────
  {
    id: 'bh-tie-01',
    slug: 'satin-ribbon-bow-hair-tie',
    name: 'Satin Ribbon Bow Hair Tie',
    category: 'Hair Ties',
    price: 299,
    shortDescription: 'Structured long-tail satin bow tied to a snag-free elastic.',
    description:
      'A classic finishing touch for low ponytails and braided half-ups. Softly tapered tails hang gracefully down the hair while the double-layered bow holds its crisp silhouette.',
    material: 'Double-faced satin ribbon, seamless elastic loop',
    dimensions: 'Bow width 12 cm · Tail drop 15 cm',
    care: 'Lightly steam on low if tails crease; keep elastic dry.',
    images: [hairTiesImg, scrunchiesImg],
    colors: [
      { name: 'Powder Blue', hex: '#94B8D4' },
      { name: 'Deep Navy', hex: '#14233C' },
      { name: 'Ivory', hex: '#EDE7DC' },
    ],
    isNew: true,
    inStock: true,
  },
  {
    id: 'bh-tie-02',
    slug: 'braided-silk-charm-ties',
    name: 'Braided Silk Charm Ties',
    category: 'Hair Ties',
    price: 449,
    shortDescription: 'Curated set of braided elastics and gold-charm hair bands.',
    description:
      'Combine understated everyday practicality with delicate jewellery details. This five-piece mix includes two thick braided silk-finish bands and three slim elastics accented with tiny crescent, star, and ring charms.',
    material: 'Braided satin cord, elastic band, gold-tone alloy charms',
    dimensions: 'Standard elastic diameter 5.5 cm (set of 5)',
    care: 'Keep metal charms dry to preserve their warm gold lustre.',
    images: [hairTiesImg, clipsImg],
    colors: [
      { name: 'Coastal Mix', hex: '#88ACC9' },
      { name: 'Ivory & Gold', hex: '#E4D8C1' },
    ],
    inStock: true,
  },

  // ── Bridal Accessories ─────────────────────────────────────────────────────
  {
    id: 'bh-bridal-01',
    slug: 'aurora-leaf-pearl-hair-vine',
    name: 'Aurora Leaf & Pearl Hair Vine',
    category: 'Bridal Accessories',
    price: 1899,
    shortDescription: 'Flexible gold-leaf vine woven with pearls and clear crystals.',
    description:
      'Delicately hand-twisted on malleable gold-tone wire so your stylist can shape it effortlessly around a low chignon, loose braid, or open romantic waves. Loops at both ends hold securely with standard bobby pins.',
    material: 'Gold-plated brass leaves, faux pearls, faceted glass beads',
    dimensions: 'Length 32 cm · Max width 4 cm',
    care: 'Store flat in the keepsake box after wear. Avoid hairspray contact.',
    images: [bridalImg, headbandsImg],
    colors: [
      { name: 'Soft Gold & Ivory', hex: '#C6A66D' },
      { name: 'Champagne Pearl', hex: '#ECE5D8' },
    ],
    isBestseller: true,
    inStock: true,
  },
  {
    id: 'bh-bridal-02',
    slug: 'solstice-bridal-hair-pin-duo',
    name: 'Solstice Bridal Hair Pin Duo',
    category: 'Bridal Accessories',
    price: 1199,
    shortDescription: 'Pair of sculptural botanical pins for buns and half-up styles.',
    description:
      'Crafted as a matching companion to our Aurora Hair Vine or worn solo as a subtle accent. Each U-shaped pin combines textured matte-gold leaves, clustered pearls, and tiny opal-toned beads for soft shimmer.',
    material: 'Gold-tone wire & leaf filigree, pearls, glass accents',
    dimensions: 'Pin length 7.5 cm · Motif width 3.5 cm (pair of 2)',
    care: 'Insert gently into styled hair rather than pulling by the leaves.',
    images: [bridalImg, clipsImg],
    colors: [
      { name: 'Soft Gold & Pearl', hex: '#C8A870' },
      { name: 'Pale Ivory', hex: '#EEE8DC' },
    ],
    isNew: true,
    inStock: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const others = PRODUCTS.filter(
    (p) => p.category !== product.category && p.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, limit);
}
