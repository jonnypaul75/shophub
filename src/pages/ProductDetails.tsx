import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { Heart, ShoppingCart, Store } from "lucide-react";
import { products, shops } from "../data/sampleData";
import { useShop } from "../context/ShopContext";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [added, setAdded] = useState(false);

  if (!product) return <div className="empty-state">Product not found.</div>;

  const shop = shops.find((item) => item.id === product.shopId);

  return (
    <section className="page-section product-detail">
      <div className="product-detail-image"><img src={product.image} alt={product.name} /></div>
      <div className="product-detail-info">
        <span className="eyebrow">{product.category}</span>
        <h1>{product.name}</h1>
        <div className="product-price large">₹{product.price.toLocaleString("en-IN")} <del>₹{product.originalPrice.toLocaleString("en-IN")}</del></div>
        <p>{product.description}</p>
        <p className="stock-text">{product.stock > 0 ? "In stock" : "Currently unavailable"}</p>
        <div className="product-detail-actions">
          <button className="primary-button" disabled={product.stock <= 0} onClick={() => { addToCart(product); setAdded(true); }}>
            <ShoppingCart size={18} /> {added ? "Added to cart" : "Add to cart"}
          </button>
          <button className="icon-button" onClick={() => toggleWishlist(product.id)} aria-label="Wishlist">
            <Heart fill={isWishlisted(product.id) ? "currentColor" : "none"} />
          </button>
        </div>
        {shop && (
          <Link to={`/shop/${shop.id}`} className="seller-panel">
            <Store size={20} /><div><strong>Sold by {shop.name}</strong><span>Seller-managed delivery and branded packaging</span></div>
          </Link>
        )}
      </div>
    </section>
  );
}