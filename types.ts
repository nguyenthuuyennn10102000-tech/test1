
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  brand: string;
  description: string;
  specs?: Record<string, string>;
}

export interface CartItem extends Product {
  quantity: number;
}
