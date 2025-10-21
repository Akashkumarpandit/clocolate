export type Product = {
  id: string;
  name: string;
  type: 'Dark' | 'Milk' | 'White' | 'Sugar-Free' | 'Vegan';
  price: number;
  description: string;
  ingredients: string[];
  quantity: number;
  imageId: string;
  cocoaPercentage?: number;
  sellerId: string;
  rating: number;
  reviewCount: number;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'seller' | 'admin';
};

export type Order = {
  id: string;
  userId: string;
  sellerId: string;
  items: {
    productId: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered';
  createdAt: string;
  address: string;
  contact: string;
};
