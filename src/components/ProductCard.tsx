import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import { useShop } from "../context/ShopContext";
import type { Product } from "../types";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} />
        </Link>
        {product.featured && <span className="product-tag">Popular</span>}
        <button
          className={`wishlist-button ${isWishlisted(product.id) ? "active" : ""}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
        >
          <Heart size={18} fill={isWishlisted(product.id) ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="product-info">
        <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
        <div className="product-price">
          ₹{product.price.toLocaleString("en-IN")}
          <del>₹{product.originalPrice.toLocaleString("en-IN")}</del>
        </div>
        <button className="add-cart-button" onClick={() => addToCart(product)}>
          <ShoppingCart size={16} /> Add to cart
        </button>
      </div>
    </article>
  );
}