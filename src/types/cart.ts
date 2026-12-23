import type { Perfume } from './perfume';

export interface CartItem {
  perfume: Perfume;
  sizeMl: number;
  unitPrice: number;
  quantity: number;
}
