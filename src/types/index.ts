export interface Category {
  id: number;
  name: string;
  image: string;
}

export interface Shop {
  id: number;
  name: string;
  category: string;
  description: string;
  logo: string;
  banner: string;
  rating: number;
  location: string;
  deliveryTime: string;
  featured: boolean;
  instagram?: string;
  youtube?: string;
}

export interface Product {
  id: number;
  shopId: number;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  stock: number;
  featured: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Address {
  id: number;
  name: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  isDefault: boolean;
}

export interface ShopVideo {
  id: number;
  shopId: number;
  title: string;
  url: string;
  type: "reel" | "youtube";
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: "Placed" | "Accepted" | "Packed" | "Out for delivery" | "Delivered";
  date: string;
  sellerIds: number[];
  address: Address;
}