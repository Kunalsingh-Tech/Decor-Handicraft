import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.join(process.cwd(), 'src', 'data');
fs.mkdirSync(OUT_DIR, { recursive: true });

const USD_TO_INR = 84.5;

// Bright modern luxury studio photography pool per collection
const SHOWCASE_POOLS = {
  'brass-bowls': [
    '/images/showcase/prod-brass-bowl.webp',
    '/images/showcase/prod-antique-bowls.webp',
    '/images/editorial/hero-brass-vessel.webp',
    '/images/banners/banner-artisan-craft.webp',
    '/images/editorial/living-room-editorial.webp',
    '/images/showcase/prod-gift-set.webp',
  ],
  'brass-vases': [
    '/images/showcase/prod-brass-vase.webp',
    '/images/editorial/living-room-editorial.webp',
    '/images/banners/banner-artisan-craft.webp',
    '/images/showcase/prod-brass-bowl.webp',
    '/images/showcase/prod-candle-holder.webp',
    '/images/banners/banner-gifting-poster.webp',
  ],
  'decorative-trays': [
    '/images/showcase/prod-decorative-tray.webp',
    '/images/banners/banner-dining-poster.webp',
    '/images/showcase/prod-gift-set.webp',
    '/images/banners/banner-artisan-craft.webp',
    '/images/showcase/prod-wall-decor.webp',
    '/images/editorial/dining-table-editorial.webp',
  ],
  'resin-bowls': [
    '/images/showcase/prod-resin-bowl.webp',
    '/images/showcase/prod-brass-bowl.webp',
    '/images/banners/banner-gifting-poster.webp',
    '/images/editorial/living-room-editorial.webp',
    '/images/showcase/prod-gift-set.webp',
    '/images/showcase/prod-antique-bowls.webp',
  ],
  'horn-mugs': [
    '/images/showcase/prod-kitchen-dining.webp',
    '/images/editorial/dining-table-editorial.webp',
    '/images/showcase/prod-copper-pitcher.webp',
    '/images/banners/banner-dining-poster.webp',
    '/images/showcase/prod-decorative-box.webp',
    '/images/showcase/prod-gift-set.webp',
  ],
  'decorative-spoons': [
    '/images/showcase/prod-decorative-spoons.webp',
    '/images/banners/banner-dining-poster.webp',
    '/images/showcase/prod-decorative-tray.webp',
    '/images/editorial/dining-table-editorial.webp',
    '/images/showcase/prod-kitchen-dining.webp',
    '/images/showcase/prod-gift-set.webp',
  ],
  'candle-holders': [
    '/images/showcase/prod-candle-holder.webp',
    '/images/banners/banner-gifting-poster.webp',
    '/images/editorial/living-room-editorial.webp',
    '/images/showcase/prod-gift-set.webp',
    '/images/showcase/prod-brass-vase.webp',
    '/images/banners/banner-dining-poster.webp',
  ],
  'metal-sculptures': [
    '/images/showcase/prod-artisan-objects.webp',
    '/images/editorial/hero-brass-vessel.webp',
    '/images/showcase/prod-brass-vase.webp',
    '/images/editorial/living-room-editorial.webp',
    '/images/showcase/prod-candle-holder.webp',
    '/images/banners/banner-artisan-craft.webp',
  ],
  'luxury-home-decor': [
    '/images/showcase/prod-gift-set.webp',
    '/images/editorial/living-room-editorial.webp',
    '/images/showcase/prod-brass-bowl.webp',
    '/images/showcase/prod-candle-holder.webp',
    '/images/banners/banner-gifting-poster.webp',
    '/images/showcase/prod-brass-vase.webp',
  ],
  'table-accessories': [
    '/images/showcase/prod-decorative-tray.webp',
    '/images/showcase/prod-decorative-spoons.webp',
    '/images/banners/banner-dining-poster.webp',
    '/images/showcase/prod-copper-pitcher.webp',
    '/images/showcase/prod-candle-holder.webp',
    '/images/editorial/dining-table-editorial.webp',
  ],
  'wall-decor': [
    '/images/showcase/prod-wall-decor.webp',
    '/images/banners/banner-artisan-craft.webp',
    '/images/showcase/prod-decorative-tray.webp',
    '/images/showcase/prod-brass-bowl.webp',
    '/images/editorial/living-room-editorial.webp',
    '/images/banners/banner-gifting-poster.webp',
  ],
  'decorative-boxes': [
    '/images/showcase/prod-decorative-box.webp',
    '/images/banners/banner-gifting-poster.webp',
    '/images/showcase/prod-gift-set.webp',
    '/images/showcase/prod-decorative-tray.webp',
    '/images/editorial/living-room-editorial.webp',
    '/images/showcase/prod-artisan-objects.webp',
  ],
  'copper-handicrafts': [
    '/images/showcase/prod-copper-pitcher.webp',
    '/images/showcase/prod-kitchen-dining.webp',
    '/images/banners/banner-dining-poster.webp',
    '/images/editorial/dining-table-editorial.webp',
    '/images/showcase/prod-brass-bowl.webp',
    '/images/banners/banner-artisan-craft.webp',
  ],
  'antique-handicrafts': [
    '/images/showcase/prod-antique-bowls.webp',
    '/images/editorial/craftsmanship-atelier.webp',
    '/images/showcase/prod-brass-bowl.webp',
    '/images/showcase/prod-decorative-box.webp',
    '/images/banners/banner-artisan-craft.webp',
    '/images/editorial/hero-brass-vessel.webp',
  ],
  'kitchen-dining': [
    '/images/showcase/prod-kitchen-dining.webp',
    '/images/showcase/prod-copper-pitcher.webp',
    '/images/showcase/prod-decorative-spoons.webp',
    '/images/showcase/prod-decorative-tray.webp',
    '/images/banners/banner-dining-poster.webp',
    '/images/editorial/dining-table-editorial.webp',
  ],
  'gift-collections': [
    '/images/showcase/prod-gift-set.webp',
    '/images/banners/banner-gifting-poster.webp',
    '/images/showcase/prod-decorative-box.webp',
    '/images/showcase/prod-candle-holder.webp',
    '/images/showcase/prod-brass-bowl.webp',
    '/images/showcase/prod-decorative-tray.webp',
  ],
  'artisan-objects': [
    '/images/showcase/prod-artisan-objects.webp',
    '/images/showcase/prod-resin-bowl.webp',
    '/images/showcase/prod-brass-vase.webp',
    '/images/banners/banner-artisan-craft.webp',
    '/images/showcase/prod-candle-holder.webp',
    '/images/editorial/living-room-editorial.webp',
  ],
  'interior-accessories': [
    '/images/showcase/prod-candle-holder.webp',
    '/images/showcase/prod-resin-bowl.webp',
    '/images/showcase/prod-decorative-box.webp',
    '/images/editorial/living-room-editorial.webp',
    '/images/banners/banner-gifting-poster.webp',
    '/images/showcase/prod-brass-vase.webp',
  ],
};

const COLLECTIONS = [
  {
    slug: 'brass-bowls',
    name: 'Brass Bowls',
    skuPrefix: 'BRB',
    tagline: 'Hand-forged vessels of burnished resonance.',
    description: 'Sculptural solid brass bowls shaped by hand-hammering, fluted turning, and warm champagne patination for tables and consoles.',
    materialFocus: 'Solid Sand-Cast & Hammered Brass',
    material: 'Solid Brass',
    room: 'Living Room',
    model3dPreset: 'bowl',
    count: 28,
    baseMin: 68,
    baseMax: 340,
    nouns: ['Pedestal Bowl', 'Hammered Urli', 'Fluted Vessel', 'Lotus Bowl', 'Concave Basin', 'Footed Centerpiece', 'Rimmed Fruit Bowl'],
    dims: ['24 × 24 × 11 cm', '30 × 30 × 13 cm', '36 × 36 × 15 cm', '20 × 20 × 9 cm'],
    weights: ['1.15 kg', '1.65 kg', '2.30 kg', '0.92 kg'],
    care: 'Wipe gently with a dry microfibre cloth. Avoid abrasive cleaners or prolonged moisture to preserve the burnished brass patina.',
  },
  {
    slug: 'brass-vases',
    name: 'Brass Vases & Planters',
    skuPrefix: 'BRV',
    tagline: 'Architectural silhouettes cast in luminous metal.',
    description: 'Elongated amphoras, ribbed cylinders, and low planters crafted in solid brass to anchor minimalist interiors.',
    materialFocus: 'Spun & Sand-Cast Solid Brass',
    material: 'Solid Brass',
    room: 'Foyer & Gallery',
    model3dPreset: 'vase',
    count: 28,
    baseMin: 85,
    baseMax: 420,
    nouns: ['Amphora Vase', 'Ribbed Cylinder', 'Tapered Vessel', 'Architectural Planter', 'Necked Flagon', 'Urn Silhouette', 'Pedestal Planter'],
    dims: ['16 × 16 × 34 cm', '22 × 22 × 42 cm', '18 × 18 × 28 cm', '26 × 26 × 38 cm'],
    weights: ['1.40 kg', '2.10 kg', '1.85 kg', '2.75 kg'],
    care: 'Dust with a soft lint-free cloth. Use an inner glass liner when displaying fresh botanical stems in water.',
  },
  {
    slug: 'decorative-trays',
    name: 'Decorative Trays',
    skuPrefix: 'DTR',
    tagline: 'Horizon planes of hammered and brushed lustre.',
    description: 'Architectural serving platters, vanity trays, and console plateaus finished with raised gallery rims and forged handles.',
    materialFocus: 'Hammered Brass & Brushed Metal',
    material: 'Solid Brass & Steel Inlay',
    room: 'Dining & Table',
    model3dPreset: 'tray',
    count: 28,
    baseMin: 74,
    baseMax: 310,
    nouns: ['Gallery Tray', 'Oval Platter', 'Octagonal Plateau', 'Handled Vanity Tray', 'Console Mirror Tray', 'Linear Valet Tray', 'Pebble-Hammered Platter'],
    dims: ['42 × 28 × 3.5 cm', '36 × 36 × 4 cm', '50 × 24 × 3 cm', '32 × 22 × 3 cm'],
    weights: ['1.25 kg', '1.50 kg', '1.80 kg', '0.95 kg'],
    care: 'Clean with a dry or slightly damp soft cloth and buff dry immediately. Not intended for dishwasher or acidic food soaking.',
  },
  {
    slug: 'resin-bowls',
    name: 'Resin Décor & Bowls',
    skuPrefix: 'RSB',
    tagline: 'Pearl translucence veined with metallic shimmer.',
    description: 'Hand-poured artisan resin bowls and sculptural dishes infused with gold-leaf suspension and warm mineral depth.',
    materialFocus: 'Cast Mineral Resin & Gold Leaf',
    material: 'Artisan Cast Resin',
    room: 'Living Room',
    model3dPreset: 'bowl',
    count: 28,
    baseMin: 52,
    baseMax: 215,
    nouns: ['Pearl Resin Bowl', 'Gold-Veined Dish', 'Organic Resin Basin', 'Smoked Amber Bowl', 'Sculptural Catchall', 'Marbled Centerpiece', 'Translucent Chalice'],
    dims: ['26 × 26 × 10 cm', '32 × 28 × 9 cm', '22 × 22 × 8 cm', '35 × 35 × 11 cm'],
    weights: ['0.85 kg', '1.10 kg', '0.72 kg', '1.35 kg'],
    care: 'Wipe with cool water and mild soap if needed, then dry with microfibre. Keep away from direct open flame or high heat.',
  },
  {
    slug: 'horn-mugs',
    name: 'Horn Mugs & Accessories',
    skuPrefix: 'HRM',
    tagline: 'Naturally striated organic craft polished to satin.',
    description: 'Responsibly sourced artisan horn mugs, tankards, and desk vessels finished with brass collar accents and smooth satin interiors.',
    materialFocus: 'Polished Natural Horn & Brass Trim',
    material: 'Natural Horn & Brass',
    room: 'Dining & Table',
    model3dPreset: 'vase',
    count: 28,
    baseMin: 48,
    baseMax: 185,
    nouns: ['Tankard Mug', 'Striated Tumbler', 'Brass-Rimmed Mug', 'Carved Vessel', 'Horn Coaster Set', 'Atelier Cup', 'Flared Chalice'],
    dims: ['11 × 9 × 14 cm', '10 × 10 × 13 cm', '12 × 9.5 × 15 cm', '9 × 9 × 11 cm'],
    weights: ['0.38 kg', '0.45 kg', '0.52 kg', '0.32 kg'],
    care: 'Rinse gently with cool or lukewarm water only. Never use hot liquids, microwaves, or dishwashers.',
  },
  {
    slug: 'decorative-spoons',
    name: 'Decorative Spoons & Cutlery',
    skuPrefix: 'DSP',
    tagline: 'Balanced ceremonial tableware forged by hand.',
    description: 'Sculpted salad servers, tasting spoons, and gilded serving cutlery with hammered bowls and tapered ergonomic stems.',
    materialFocus: 'Forged Brass & Stainless Steel Core',
    material: 'Forged Brass & Steel',
    room: 'Dining & Table',
    model3dPreset: 'tray',
    count: 28,
    baseMin: 42,
    baseMax: 165,
    nouns: ['Serving Spoon Pair', 'Tapered Ladle', 'Hammered Salad Servers', 'Ceremonial Scoop', 'Carved Handle Spoon', 'Brushed Sugar Spoon', 'Hostess Cutlery Set'],
    dims: ['28 × 6.5 × 2 cm', '30 × 7 × 2.5 cm', '24 × 5.5 × 2 cm', '18 × 4 × 1.5 cm'],
    weights: ['0.28 kg', '0.35 kg', '0.22 kg', '0.42 kg'],
    care: 'Hand wash softly with mild soap and dry immediately with a soft cotton towel to retain metallic lustre.',
  },
  {
    slug: 'candle-holders',
    name: 'Candle Holders',
    skuPrefix: 'CND',
    tagline: 'Architectural vessels engineered for warm glow.',
    description: 'Tiered pillar tapers, fluted brass hurricanes, and sculptural votive holders casting warm amber light across modern rooms.',
    materialFocus: 'Cast Brass & Brushed Metal',
    material: 'Solid Brass',
    room: 'Living Room',
    model3dPreset: 'candle',
    count: 28,
    baseMin: 56,
    baseMax: 260,
    nouns: ['Pillar Taper Holder', 'Fluted Hurricane', 'Chamber Candlestick', 'Triad Votive Stand', 'Filigree Lantern', 'Monolith Candle Stand', 'Pedestal Sconce'],
    dims: ['12 × 12 × 28 cm', '14 × 14 × 34 cm', '10 × 10 × 20 cm', '18 × 18 × 24 cm'],
    weights: ['0.90 kg', '1.35 kg', '0.78 kg', '1.55 kg'],
    care: 'Allow wax to cool completely before lifting gently with a wooden tool. Buff metal with a dry soft cloth.',
  },
  {
    slug: 'metal-sculptures',
    name: 'Metal Sculptures & Figurines',
    skuPrefix: 'MSC',
    tagline: 'Kinetic stillness cast in bronze, iron, and brass.',
    description: 'Abstract orbital sculptures, monolithic forms, and artisan figurines mounted on dark stone and brushed brass plinths.',
    materialFocus: 'Lost-Wax Cast Bronze & Brass',
    material: 'Cast Bronze & Brass',
    room: 'Foyer & Gallery',
    model3dPreset: 'sculpture',
    count: 28,
    baseMin: 110,
    baseMax: 540,
    nouns: ['Orbital Sculpture', 'Monolith Figure', 'Arc Equilibrium Piece', 'Abstract Crest', 'Totem Form', 'Knotted Ring Sculpture', 'Atelier Bust'],
    dims: ['22 × 14 × 36 cm', '28 × 16 × 42 cm', '18 × 12 × 30 cm', '32 × 18 × 46 cm'],
    weights: ['2.40 kg', '3.60 kg', '1.95 kg', '4.20 kg'],
    care: 'Dust weekly with a soft dry brush or cloth. Avoid chemical polishes to preserve intentional recessed patina.',
  },
  {
    slug: 'luxury-home-decor',
    name: 'Luxury Home Décor',
    skuPrefix: 'LHD',
    tagline: 'Statement accents calibrated for gallery-grade living.',
    description: 'Curated tabletop centerpieces, architectural bookends, and sculptural objects uniting warm metallurgy with serene restraint.',
    materialFocus: 'Mixed Brass, Stone & Copper',
    material: 'Brass & Natural Stone',
    room: 'Living Room',
    model3dPreset: 'sculpture',
    count: 28,
    baseMin: 95,
    baseMax: 460,
    nouns: ['Console Centerpiece', 'Architectural Bookends', 'Finial Object', 'Travertine Plinth Bowl', 'Geometric Sphere', 'Gallery Pedestal', 'Accent Totem'],
    dims: ['25 × 25 × 26 cm', '20 × 15 × 24 cm', '34 × 18 × 14 cm', '28 × 28 × 32 cm'],
    weights: ['1.90 kg', '2.45 kg', '2.10 kg', '3.15 kg'],
    care: 'Wipe metal surfaces with a dry microfibre cloth; dust stone bases gently without acidic liquids.',
  },
  {
    slug: 'table-accessories',
    name: 'Table Décor & Accessories',
    skuPrefix: 'TBA',
    tagline: 'Tactile refinement for dining tables and private studies.',
    description: 'Coaster sets, napkin rings, weighted paperweights, and sculptural salt cellars crafted to elevate everyday rituals.',
    materialFocus: 'Brushed Copper & Champagne Brass',
    material: 'Brushed Copper & Brass',
    room: 'Dining & Table',
    model3dPreset: 'tray',
    count: 28,
    baseMin: 44,
    baseMax: 190,
    nouns: ['Coaster Quartet', 'Napkin Ring Set', 'Weighted Table Bell', 'Cellar Duo', 'Carafe Collar', 'Menu Stand', 'Tabletop Catchall'],
    dims: ['11 × 11 × 4 cm', '14 × 14 × 6 cm', '22 × 12 × 3 cm', '16 × 10 × 5 cm'],
    weights: ['0.48 kg', '0.62 kg', '0.55 kg', '0.75 kg'],
    care: 'Wipe clean after service with a dry cloth. Keep coasters free of standing condensation.',
  },
  {
    slug: 'wall-decor',
    name: 'Wall Décor',
    skuPrefix: 'WLD',
    tagline: 'Bas-relief metal geometry engineered to command walls.',
    description: 'Concentric solar medallions, hand-chased metal wall reliefs, and modular brass wall plates with concealed architectural mounts.',
    materialFocus: 'Repoussé Brass & Brushed Copper',
    material: 'Hand-Chased Brass',
    room: 'Foyer & Gallery',
    model3dPreset: 'sculpture',
    count: 28,
    baseMin: 120,
    baseMax: 580,
    nouns: ['Solar Wall Medallion', 'Concentric Relief', 'Hammered Wall Disc', 'Linear Wall Sculpture', 'Crescent Wall Plate', 'Orbit Wall Triptych', 'Chased Mandala Panel'],
    dims: ['55 × 55 × 5 cm', '70 × 70 × 6 cm', '45 × 45 × 4 cm', '80 × 40 × 5 cm'],
    weights: ['2.60 kg', '3.80 kg', '1.90 kg', '3.20 kg'],
    care: 'Dust gently with a feather duster or dry microfibre. Mount securely using masonry or stud-rated anchors.',
  },
  {
    slug: 'decorative-boxes',
    name: 'Decorative Boxes & Organizers',
    skuPrefix: 'DBX',
    tagline: 'Precision-fitted keepsake chests and architectural caddies.',
    description: 'Lidded brass treasure boxes, velvet-lined desk organizers, and walnut inlaid valet chests built with satisfying weight and proportion.',
    materialFocus: 'Brass Inlay & Walnut Hardwood',
    material: 'Brass & Hardwood',
    room: 'Study & Atelier',
    model3dPreset: 'box',
    count: 28,
    baseMin: 64,
    baseMax: 295,
    nouns: ['Keepsake Chest', 'Stepped Lid Box', 'Valet Organizer', 'Inlaid Jewelry Casket', 'Desk Caddy', 'Hexagonal Box', 'Archival Tray Box'],
    dims: ['24 × 16 × 9 cm', '28 × 20 × 11 cm', '18 × 18 × 8 cm', '32 × 22 × 10 cm'],
    weights: ['1.15 kg', '1.60 kg', '0.95 kg', '1.85 kg'],
    care: 'Brush interior lining softly; wipe exterior brass lid with a dry lint-free cloth.',
  },
  {
    slug: 'copper-handicrafts',
    name: 'Copper Handicrafts',
    skuPrefix: 'CPH',
    tagline: 'Warm rose-amber metallurgy shaped by master hammers.',
    description: 'Hand-raised pure copper pitchers, hammered vessels, and sculptural canisters glowing with brushed copper warmth.',
    materialFocus: 'Hand-Raised Solid Copper',
    material: 'Solid Copper',
    room: 'Dining & Table',
    model3dPreset: 'vase',
    count: 28,
    baseMin: 72,
    baseMax: 330,
    nouns: ['Hammered Pitcher', 'Copper Carafe', 'Planished Bowl', 'Bellied Vessel', 'Atelier Canister', 'Fluted Tumbler Set', 'Raised Ewer'],
    dims: ['15 × 15 × 26 cm', '22 × 22 × 18 cm', '18 × 18 × 30 cm', '14 × 14 × 22 cm'],
    weights: ['1.05 kg', '1.45 kg', '1.60 kg', '0.88 kg'],
    care: 'Wipe dry after handling. Copper naturally deepens in patina over time; polish gently only if bright lustre is desired.',
  },
  {
    slug: 'antique-handicrafts',
    name: 'Antique-Style Handicrafts',
    skuPrefix: 'ATH',
    tagline: 'Heirloom finishes carrying centuries of tactile character.',
    description: 'Patina-aged vessels, heritage-inspired incense burners, and weathered bronze accents crafted in the spirit of royal Indian ateliers.',
    materialFocus: 'Antiqued Bronze & Patinated Brass',
    material: 'Patinated Brass',
    room: 'Foyer & Gallery',
    model3dPreset: 'bowl',
    count: 28,
    baseMin: 82,
    baseMax: 390,
    nouns: ['Heritage Urn', 'Chased Incense Vessel', 'Aged Pedestal Dish', 'Relic Casket', 'Temple Bell Stand', 'Patina Ewer', 'Archival Lamp Base'],
    dims: ['20 × 20 × 28 cm', '26 × 26 × 16 cm', '18 × 18 × 32 cm', '24 × 18 × 22 cm'],
    weights: ['1.75 kg', '2.20 kg', '2.50 kg', '1.40 kg'],
    care: 'Never apply chemical metal polish; preserve the antique oxidized patina with a soft dry cloth only.',
  },
  {
    slug: 'kitchen-dining',
    name: 'Kitchen & Dining Accessories',
    skuPrefix: 'KDA',
    tagline: 'Elevated culinary presentation in solid metal and horn.',
    description: 'Hammered serving bowls, brass-accented condiment sets, wine chillers, and artisan barware designed for discerning hosts.',
    materialFocus: 'Food-Safe Lined Brass & Copper',
    material: 'Brass, Copper & Steel',
    room: 'Dining & Table',
    model3dPreset: 'tray',
    count: 27,
    baseMin: 58,
    baseMax: 275,
    nouns: ['Beverage Chiller', 'Tasting Bowl Duo', 'Hammered Napkin Caddy', 'Carafe & Tray Set', 'Condiment Trio', 'Barware Jigger & Scoop', 'Tiered Dessert Stand'],
    dims: ['22 × 22 × 23 cm', '30 × 14 × 8 cm', '26 × 26 × 14 cm', '18 × 18 × 12 cm'],
    weights: ['1.30 kg', '0.95 kg', '1.65 kg', '0.78 kg'],
    care: 'Hand wash gently with mild detergent and dry immediately. Do not place in dishwasher.',
  },
  {
    slug: 'gift-collections',
    name: 'Premium Gift Collections',
    skuPrefix: 'GFT',
    tagline: 'Curated presentation editions for milestone occasions.',
    description: 'Matched artisan ensembles presented in structured gift boxes — ideal for weddings, architectural housewarmings, and corporate gifting.',
    materialFocus: 'Curated Brass, Copper & Horn Sets',
    material: 'Brass & Gift Presentation',
    room: 'Living Room',
    model3dPreset: 'box',
    count: 27,
    baseMin: 98,
    baseMax: 480,
    nouns: ['Collector Gift Ensemble', 'Hostess Tray & Bowl Set', 'Candle & Votive Duo', 'Atelier Desk Gift Set', 'Festive Urli Edition', 'Sommelier Accessory Box', 'Milestone Vessel Pair'],
    dims: ['38 × 30 × 14 cm', '34 × 26 × 12 cm', '42 × 32 × 15 cm', '30 × 24 × 11 cm'],
    weights: ['2.40 kg', '1.95 kg', '2.90 kg', '1.70 kg'],
    care: 'Store inside the supplied cushioned presentation box when not on display. Wipe pieces with a dry soft cloth.',
  },
  {
    slug: 'artisan-objects',
    name: 'Artisan Decorative Objects',
    skuPrefix: 'AOB',
    tagline: 'Singular sculptural curiosities for shelves and vitrines.',
    description: 'Tactile spheres, stepped brass totems, and architectural desk artifacts designed to spark curiosity from every angle.',
    materialFocus: 'Cast Brass, Bronze & Travertine',
    material: 'Cast Brass & Bronze',
    room: 'Study & Atelier',
    model3dPreset: 'sculpture',
    count: 27,
    baseMin: 62,
    baseMax: 320,
    nouns: ['Armillary Sphere', 'Stepped Brass Prism', 'Sculpted Magnifier', 'Kinetic Balance Object', 'Faceted Obelisk', 'Disc Totem', 'Curio Finial'],
    dims: ['15 × 15 × 22 cm', '12 × 12 × 28 cm', '18 × 14 × 18 cm', '14 × 14 × 25 cm'],
    weights: ['1.20 kg', '1.55 kg', '1.10 kg', '1.80 kg'],
    care: 'Dust gently with a clean dry cloth. Handle kinetic pivots carefully.',
  },
  {
    slug: 'interior-accessories',
    name: 'Luxury Interior Accessories',
    skuPrefix: 'LIA',
    tagline: 'Quiet architectural hardware for extraordinary spaces.',
    description: 'Minimalist incense trays, sculptural door stops, console bowls, and ambient candle pedestals tailored for refined interiors.',
    materialFocus: 'Brushed Brass, Resin & Steel',
    material: 'Matte Brass & Steel',
    room: 'Study & Atelier',
    model3dPreset: 'candle',
    count: 27,
    baseMin: 65,
    baseMax: 310,
    nouns: ['Incense Channel', 'Architectural Doorstop', 'Console Catchall', 'Diffuser Vessel', 'Valet Pedestal', 'Lantern Stand', 'Key & Object Dish'],
    dims: ['28 × 8 × 4 cm', '14 × 14 × 16 cm', '24 × 18 × 6 cm', '16 × 16 × 22 cm'],
    weights: ['0.95 kg', '2.10 kg', '1.15 kg', '1.45 kg'],
    care: 'Wipe with a soft dry cloth after clearing ash or dust.',
  },
];

const SERIES_PREFIXES = [
  'Aurelia', 'Sovereign', 'Solstice', 'Vesper', 'Kashi', 'Zenith', 'Saffron', 'Veridian',
  'Caelum', 'Nizam', 'Elysian', 'Tactile', 'Mirage', 'Monolith', 'Aether', 'Lumen',
  'Bespoke', 'Surya', 'Chandra', 'Meridian', 'Travertine', 'Imperial', 'Atelier', 'Crescent',
  'Horizon', 'Valence', 'Nocturne', 'Ornate', 'Celeste', 'Kinetix',
];

const FINISHES = [
  { name: 'Burnished Champagne', colour: 'Champagne Gold', hex: '#C9A96E' },
  { name: 'Hand-Hammered Satin', colour: 'Warm Brass', hex: '#D4B475' },
  { name: 'Brushed Rose Copper', colour: 'Brushed Copper', hex: '#B87333' },
  { name: 'Walnut & Brass Patina', colour: 'Warm Bronze', hex: '#6E5034' },
  { name: 'Antiqued Heirloom', colour: 'Antique Gold', hex: '#A9874B' },
];

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const products = [];
const usedNames = new Set();
const usedSlugs = new Set();
let globalIndex = 1;

for (const col of COLLECTIONS) {
  const pool = SHOWCASE_POOLS[col.slug];
  for (let i = 0; i < col.count; i++) {
    const numStr = String(globalIndex).padStart(3, '0');
    const colNumStr = String(i + 1).padStart(2, '0');
    const sku = `DH-${col.skuPrefix}-${numStr}`;
    const id = `dh-${numStr}`;

    const prefix = SERIES_PREFIXES[(i + globalIndex) % SERIES_PREFIXES.length];
    const noun = col.nouns[i % col.nouns.length];
    const editionSuffix = i >= col.nouns.length ? ` Edition ${Math.floor(i / col.nouns.length) + 1}` : '';
    let name = `${prefix} ${noun}${editionSuffix}`;
    if (usedNames.has(name)) {
      name = `${prefix} ${col.name.split(' ')[0]} ${noun} No. ${colNumStr}`;
    }
    usedNames.add(name);

    let slug = slugify(`${name}-${sku}`);
    if (usedSlugs.has(slug)) {
      slug = `${slug}-${globalIndex}`;
    }
    usedSlugs.add(slug);

    const finishObj = FINISHES[(i + globalIndex) % FINISHES.length];
    const dims = col.dims[i % col.dims.length];
    const weight = col.weights[i % col.weights.length];

    const ratio = ((i * 7 + globalIndex * 3) % 100) / 100;
    const baseUsdPrice = Math.round(col.baseMin + ratio * (col.baseMax - col.baseMin));
    const convertedInrPrice = Math.round(baseUsdPrice * USD_TO_INR);

    const angles = [
      { position: 'front', label: 'Front Studio' },
      { position: 'side', label: 'Side Profile' },
      { position: 'top', label: 'Top Perspective' },
      { position: 'texture', label: 'Material Texture' },
      { position: 'lifestyle', label: 'Editorial Setting' },
      { position: 'scale', label: 'Scale Reference' },
    ];

    const galleryImages = angles.map((a, aIdx) => ({
      position: a.position,
      label: a.label,
      src: pool[(i + aIdx) % pool.length],
      alt: `${name} — ${a.label} in ${finishObj.name} ${col.material} (Studio Concept Preview)`,
      isConceptImagery: true,
    }));

    const stockStatuses = ['Staging Preview', 'Available by Inquiry', 'Made to Order'];
    const stockStatus = stockStatuses[i % stockStatuses.length];
    const moq = col.slug === 'decorative-spoons' || col.slug === 'table-accessories' ? (i % 3 === 0 ? 4 : 2) : 1;

    const shortDescription = `Handcrafted ${col.material.toLowerCase()} ${noun.toLowerCase()} finished in ${finishObj.name.toLowerCase()} for ${col.room.toLowerCase()} sanctuaries.`;
    const description =
      `${name} pairs traditional Indian metalworking precision with timeless architectural form. ` +
      `Shaped in ${col.material.toLowerCase()} and finished in ${finishObj.name.toLowerCase()}, its balanced ${dims} silhouette ` +
      `elevates ${col.room.toLowerCase()} consoles, dining tables, and private galleries. ` +
      `Note: This entry is part of DECOR HANDICRAFT's development staging catalog; contact owner Abdullah on +91-73106-46809 to confirm availability, custom finishes, and dispatch.`;

    const availableSizes = [
      { label: 'Compact', dimensions: col.dims[(i + 3) % col.dims.length], priceDeltaUsd: -Math.round(baseUsdPrice * 0.15) },
      { label: 'Atelier Standard', dimensions: dims, priceDeltaUsd: 0 },
      { label: 'Gallery Grand', dimensions: col.dims[(i + 1) % col.dims.length], priceDeltaUsd: Math.round(baseUsdPrice * 0.25) },
    ];

    const availableVariants = [
      { id: `${sku}-v1`, name: finishObj.name, finish: finishObj.name, colourHex: finishObj.hex, priceDeltaUsd: 0 },
      {
        id: `${sku}-v2`,
        name: FINISHES[(i + 1) % FINISHES.length].name,
        finish: FINISHES[(i + 1) % FINISHES.length].name,
        colourHex: FINISHES[(i + 1) % FINISHES.length].hex,
        priceDeltaUsd: 18,
      },
      {
        id: `${sku}-v3`,
        name: FINISHES[(i + 2) % FINISHES.length].name,
        finish: FINISHES[(i + 2) % FINISHES.length].name,
        colourHex: FINISHES[(i + 2) % FINISHES.length].hex,
        priceDeltaUsd: 26,
      },
    ];

    products.push({
      id,
      sku,
      name,
      slug,
      category: col.name,
      categorySlug: col.slug,
      collection: col.name,
      collectionSlug: col.slug,
      description,
      shortDescription,
      material: col.material,
      finish: finishObj.name,
      colour: finishObj.colour,
      colourHex: finishObj.hex,
      dimensions: dims,
      weight,
      availableSizes,
      availableVariants,
      baseUsdPrice,
      convertedInrPrice,
      stockStatus,
      minimumOrderQuantity: moq,
      careInstructions: col.care,
      countryOfOrigin: 'India',
      packagingInfo: 'Double-walled protective export crate with soft dust sleeve (confirmed per order).',
      shippingInfo: 'Dispatched from India. Final freight options and timelines confirmed directly via WhatsApp with Abdullah.',
      mainImage: galleryImages[0].src,
      galleryImages,
      relatedProductIds: [],
      model3dPreset: col.model3dPreset,
      seoTitle: `${name} | ${col.name} — DECOR HANDICRAFT`,
      seoDescription: `${shortDescription} SKU ${sku}. Crafted in India — inquire directly with DECOR HANDICRAFT.`,
      imageAltText: `${name} crafted in ${col.material} (${finishObj.name})`,
      verificationStatus: 'staging-demonstration',
      room: col.room,
      isFeatured: i < 2,
      isNewArrival: i >= 2 && i < 5,
      isLuxuryEdition: baseUsdPrice >= 240,
      isHomeDecor: ['Living Room', 'Foyer & Gallery', 'Study & Atelier'].includes(col.room),
      createdAtOrder: globalIndex,
    });

    globalIndex++;
  }
}

for (let idx = 0; idx < products.length; idx++) {
  const current = products[idx];
  const sameCol = products.filter((p) => p.collectionSlug === current.collectionSlug && p.id !== current.id);
  const crossCol = products.filter((p) => p.room === current.room && p.collectionSlug !== current.collectionSlug);
  const picks = [
    sameCol[(idx + 1) % sameCol.length]?.id,
    sameCol[(idx + 2) % sameCol.length]?.id,
    crossCol[(idx + 3) % crossCol.length]?.id,
    crossCol[(idx + 5) % crossCol.length]?.id,
  ].filter(Boolean);
  current.relatedProductIds = Array.from(new Set(picks)).slice(0, 4);
}

const collectionsMeta = COLLECTIONS.map((c) => ({
  slug: c.slug,
  name: c.name,
  tagline: c.tagline,
  description: c.description,
  materialFocus: c.materialFocus,
  heroImage: SHOWCASE_POOLS[c.slug][0],
  verificationStatus: 'staging-demonstration',
}));

fs.writeFileSync(path.join(OUT_DIR, 'products.json'), JSON.stringify(products, null, 0));
fs.writeFileSync(path.join(OUT_DIR, 'collections.json'), JSON.stringify(collectionsMeta, null, 2));

console.log(`Generated ${products.length} unique products across ${collectionsMeta.length} collections.`);
