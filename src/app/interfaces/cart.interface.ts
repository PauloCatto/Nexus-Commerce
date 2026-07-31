import { Product } from './product.interface';

export interface CartState {
  items: Product[];
  total: number;
}
