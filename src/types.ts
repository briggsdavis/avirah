export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  mainImage: string;
  textureImage: string;
  description: string;
  material: string;
  details?: string[];
  sizes?: string[];
  colors?: string[];
}

export type Page = 'home' | 'collection' | 'about' | 'contact' | 'product-detail';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}
