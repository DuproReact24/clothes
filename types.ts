
export interface Product {
  id: number;
  name: string;
  price: string;
  imageUrl: string;
  isNew?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  name: string;
  email: string;
}
