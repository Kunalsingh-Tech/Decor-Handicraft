export type VerificationStatus = 'staging-demonstration' | 'verified';

export type StockStatus =
  | 'Available by Inquiry'
  | 'Made to Order'
  | 'Staging Preview';

export type RoomCategory =
  | 'Living Room'
  | 'Dining & Table'
  | 'Study & Atelier'
  | 'Foyer & Gallery';

export interface ProductGalleryImage {
  position: 'front' | 'side' | 'top' | 'texture' | 'lifestyle' | 'scale';
  label: string;
  src: string;
  alt: string;
  isConceptImagery: boolean;
}

export interface ProductVariant {
  id: string;
  name: string;
  finish: string;
  colourHex: string;
  priceDeltaUsd: number;
}

export interface ProductSize {
  label: string;
  dimensions: string;
  priceDeltaUsd: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  collection: string;
  collectionSlug: string;
  description: string;
  shortDescription: string;
  material: string;
  finish: string;
  colour: string;
  colourHex: string;
  dimensions: string;
  weight: string;
  availableSizes: ProductSize[];
  availableVariants: ProductVariant[];
  baseUsdPrice: number;
  convertedInrPrice: number;
  stockStatus: StockStatus;
  minimumOrderQuantity: number;
  careInstructions: string;
  countryOfOrigin: string;
  packagingInfo: string;
  shippingInfo: string;
  mainImage: string;
  galleryImages: ProductGalleryImage[];
  relatedProductIds: string[];
  videoUrl?: string;
  model3dUrl?: string;
  model3dPreset?: 'bowl' | 'vase' | 'tray' | 'candle' | 'sculpture' | 'box';
  seoTitle: string;
  seoDescription: string;
  imageAltText: string;
  verificationStatus: VerificationStatus;
  room: RoomCategory;
  isFeatured: boolean;
  isNewArrival: boolean;
  isLuxuryEdition: boolean;
  isHomeDecor: boolean;
  createdAtOrder: number;
}

export interface CollectionMeta {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  materialFocus: string;
  heroImage: string;
  verificationStatus: VerificationStatus;
}
