import type { Category, Shop, Product, ShopVideo } from "../types";

export const categories: Category[] = [
  { id: 1, name: "Fashion", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500" },
  { id: 2, name: "Electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500" },
  { id: 3, name: "Home & Living", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500" },
  { id: 4, name: "Beauty", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500" },
  { id: 5, name: "Footwear", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
  { id: 6, name: "Food", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500" },
];

export const shops: Shop[] = [
  {
    id: 1,
    name: "Urban Style",
    category: "Fashion",
    description: "Premium fashion and everyday essentials.",
    logo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300",
    banner: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200",
    rating: 4.8,
    location: "Kolkata",
    deliveryTime: "1-2 days",
    featured: true,
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
  {
    id: 2,
    name: "Tech World",
    category: "Electronics",
    description: "Handpicked electronics and accessories.",
    logo: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300",
    banner: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200",
    rating: 4.7,
    location: "Kolkata",
    deliveryTime: "2-3 days",
    featured: true,
  },
  {
    id: 3,
    name: "Home Craft",
    category: "Home & Living",
    description: "Beautiful products for modern homes.",
    logo: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=300",
    banner: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
    rating: 4.9,
    location: "Kolkata",
    deliveryTime: "2-4 days",
    featured: true,
  },
  {
    id: 4,
    name: "Beauty House",
    category: "Beauty",
    description: "Curated beauty and personal-care products.",
    logo: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300",
    banner: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200",
    rating: 4.6,
    location: "Kolkata",
    deliveryTime: "1-3 days",
    featured: false,
  },
];

export const products: Product[] = [
  {
    id: 1, shopId: 1, name: "Premium Casual Shirt",
    description: "Comfortable premium cotton casual shirt.",
    price: 1299, originalPrice: 1799,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700",
    category: "Fashion", stock: 25, featured: true,
  },
  {
    id: 2, shopId: 1, name: "Classic Denim Jacket",
    description: "Stylish denim jacket for everyday wear.",
    price: 1999, originalPrice: 2499,
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=700",
    category: "Fashion", stock: 15, featured: true,
  },
  {
    id: 3, shopId: 2, name: "Wireless Headphones",
    description: "Wireless headphones with comfortable ear cushions.",
    price: 2499, originalPrice: 3299,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    category: "Electronics", stock: 20, featured: true,
  },
  {
    id: 4, shopId: 2, name: "Smart Watch",
    description: "Modern smartwatch for everyday activity tracking.",
    price: 2999, originalPrice: 3999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    category: "Electronics", stock: 12, featured: true,
  },
  {
    id: 5, shopId: 3, name: "Modern Table Lamp",
    description: "Elegant lamp for your bedroom or living room.",
    price: 1499, originalPrice: 1999,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
    category: "Home & Living", stock: 30, featured: true,
  },
  {
    id: 6, shopId: 4, name: "Beauty Essentials Kit",
    description: "A curated everyday beauty essentials collection.",
    price: 999, originalPrice: 1399,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",
    category: "Beauty", stock: 18, featured: false,
  },
];

export const shopVideos: ShopVideo[] = [
  {
    id: 1,
    shopId: 1,
    title: "New Collection",
    url: "https://www.instagram.com/",
    type: "reel",
  },
  {
    id: 2,
    shopId: 1,
    title: "Shop Introduction",
    url: "https://www.youtube.com/",
    type: "youtube",
  },
];