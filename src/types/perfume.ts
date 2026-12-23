export type FragranceFamily =
  | 'Woody'
  | 'Floral'
  | 'Oud'
  | 'Citrus'
  | 'Fresh'
  | 'Oriental';

export type GenderCategory = 'Women' | 'Men' | 'Unisex';

export interface ScentNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface BottleVariant {
  sizeMl: number;
  price: number;
  inStock: boolean;
}

export interface Perfume {
  id: string;
  slug: string;
  name: string;
  brand: string;
  keyNote: string;
  concentration: 'Eau de Parfum' | 'Eau de Toilette' | 'Parfum' | 'Extrait de Parfum';
  family: FragranceFamily;
  gender: GenderCategory;
  description: string;
  notes: ScentNotes;
  intensity: number;
  longevity: string;
  variants: BottleVariant[];
  images: string[];
  featured?: boolean;
  isNew?: boolean;
}
